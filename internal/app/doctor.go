package app

import (
	"bufio"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"net"
	"os"
	"path/filepath"
	"syscall"
	"time"

	"github.com/renjiegod/godbot/internal/doctor"
	"github.com/renjiegod/godbot/internal/httpapi"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
)

// Only these reads can pass the local owner socket. In particular the CLI
// cannot issue logins, grant sharing or name a team endpoint via this path.
type doctorArgs struct {
	Target    string `json:"target,omitempty"`
	Session   string `json:"sessionId,omitempty"`
	Workspace string `json:"workspace,omitempty"`
	Limit     int    `json:"limit"`
	Before    string `json:"before,omitempty"`
}

func serveDoctor(ctx context.Context, conn net.Conn, backend httpapi.Backend) {
	var req doctorArgs
	dec := json.NewDecoder(io.LimitReader(conn, 1024))
	dec.DisallowUnknownFields()
	if backend == nil || dec.Decode(&req) != nil {
		return
	}
	_ = conn.SetDeadline(time.Now().Add(22 * time.Second))
	data, _ := json.Marshal(req)
	resp := backend.Call(ctx, team.BrowserOwner, team.Request{Endpoint: "godbot-doctor", Payload: data})
	if !resp.OK || resp.Value == nil {
		_ = json.NewEncoder(conn).Encode(map[string]string{"error": "REQUEST_FAILED"})
		return
	}
	_ = json.NewEncoder(conn).Encode(*resp.Value)
}

func queryDoctor(ctx context.Context, home string, req doctorArgs) (map[string]any, error) {
	conn, err := dialOwnerControl(ctx, home)
	if err != nil {
		return nil, err
	}
	defer conn.Close()
	_ = conn.SetDeadline(time.Now().Add(23 * time.Second))
	data, _ := json.Marshal(req)
	if _, err = conn.Write(append([]byte{ownerDoctor}, data...)); err != nil {
		return nil, err
	}
	var value map[string]any
	err = json.NewDecoder(io.LimitReader(conn, 1<<20)).Decode(&value)
	return value, err
}

// A stalled or stopped worker still has useful evidence. Never initialize
// a home, migrate it, or read the raw service log, which may contain a login.
func offlineDoctor(ctx context.Context, dir, version string, limit int) map[string]any {
	home := &store.Home{Dir: dir}
	for file, dest := range map[string]**sql.DB{store.MainDB: &home.Main, store.HistoryDB: &home.History} {
		path := filepath.Join(dir, file)
		if info, err := os.Lstat(path); err == nil && info.Mode().IsRegular() {
			if db, err := store.OpenReadOnly(path); err == nil {
				*dest = db
				defer db.Close()
			}
		}
	}
	report := doctor.Host(ctx, home, version, buildID(version))
	status := "stopped"
	if f, err := os.Open(filepath.Join(dir, "godbot.lock")); err == nil {
		defer f.Close()
		if err = syscall.Flock(int(f.Fd()), syscall.LOCK_SH|syscall.LOCK_NB); err != nil {
			status = "unmanaged"
		}
	}
	if status == "stopped" {
		report.Add("service", "error", status)
	} else {
		report.Add("service", "warn", status)
	}
	var entries []team.DiagnosticEntry
	if root, err := os.OpenRoot(dir); err == nil {
		defer root.Close()
		if info, err := root.Lstat("logs/diagnostics.jsonl"); err == nil && info.Mode().IsRegular() {
			if file, err := root.Open("logs/diagnostics.jsonl"); err == nil {
				defer file.Close()
				_, _ = file.Seek(max(0, info.Size()-1<<20), io.SeekStart)
				lines := bufio.NewScanner(io.LimitReader(file, 1<<20))
				lines.Buffer(make([]byte, 64<<10), 1<<20)
				for lines.Scan() {
					var entry team.DiagnosticEntry
					if json.Unmarshal(lines.Bytes(), &entry) == nil && entry != nil {
						entries = append(entries, entry)
					}
				}
			}
		}
	}
	report.Timeline(entries[max(0, len(entries)-200):], nil, limit)
	return map[string]any{"source": "offline", "target": "local", "report": report, "state": report.State(), "advice": report.Advice()}
}

func doctorMain(command string, args []string, version string, out, stderr io.Writer) int {
	flags := flag.NewFlagSet(command, flag.ContinueOnError)
	flags.SetOutput(stderr)
	var req doctorArgs
	list := flags.Bool("list", false, "list paired workbenches and currently shared Android devices")
	compact := flags.Bool("json", false, "print compact JSON")
	flags.StringVar(&req.Session, "session-id", "", "look up a copied Godbot session ID on authorized devices")
	flags.StringVar(&req.Target, "target", "", "local or a device ID from --list")
	flags.StringVar(&req.Workspace, "workspace", "", "workspace from an ambiguous session match")
	if command == "debug" {
		flags.IntVar(&req.Limit, "limit", 20, "rows of read-only debug history (1 to 30)")
		flags.StringVar(&req.Before, "before", "", "cursor from the previous session page")
	}
	if err := flags.Parse(args); err != nil {
		if errors.Is(err, flag.ErrHelp) {
			return 0
		}
		return 2
	}
	if flags.NArg() != 0 || *list && (req.Target != "" || req.Session != "") || (req.Workspace != "" || req.Before != "") && req.Session == "" ||
		command == "debug" && (req.Limit < 1 || req.Limit > doctor.MaxEvents) {
		flags.Usage()
		return 2
	}
	if !*list && req.Target == "" && req.Session == "" {
		req.Target = "local"
	}
	home, err := hostHome()
	if err != nil {
		fmt.Fprintln(stderr, err)
		return 1
	}
	ctx, cancel := context.WithTimeout(context.Background(), 24*time.Second)
	defer cancel()
	result, err := queryDoctor(ctx, home, req)
	if err != nil || result == nil {
		if req.Target != "local" || req.Session != "" {
			fmt.Fprintln(stderr, "Session and device lookup needs a running, updated managed Godbot host. Run godbot debug on the affected computer for offline health checks.")
			return 1
		}
		result = offlineDoctor(ctx, home, version, req.Limit)
	}
	enc := json.NewEncoder(out)
	if !*compact {
		enc.SetIndent("", "  ")
	}
	if err = enc.Encode(result); err != nil {
		return 1
	}
	if result["error"] != nil || result["state"] == "error" || req.Session != "" && result["status"] != "found" {
		return 1
	}
	return 0
}
