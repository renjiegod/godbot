package app

import (
	"context"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"net"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"syscall"
	"time"

	"github.com/renjiegod/godbot/internal/httpapi"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/workgc"
)

type workGCSocketRequest struct {
	Op             string   `json:"op,omitempty"`
	Apply          bool     `json:"apply,omitempty"`
	MatchLegacy    bool     `json:"matchLegacy,omitempty"`
	Immediate      bool     `json:"immediate,omitempty"`
	RetentionHours *float64 `json:"retentionHours,omitempty"`
	Workspace      string   `json:"workspace,omitempty"`
	IDs            []string `json:"ids,omitempty"`
	ID             string   `json:"id,omitempty"`
	Cwd            string   `json:"cwd,omitempty"`
	Paths          []string `json:"paths,omitempty"`
}

func serveWorkGC(ctx context.Context, conn net.Conn, backend httpapi.Backend) {
	var req workGCSocketRequest
	dec := json.NewDecoder(io.LimitReader(conn, 16<<10))
	dec.DisallowUnknownFields()
	if backend == nil || dec.Decode(&req) != nil {
		return
	}
	_ = conn.SetDeadline(time.Now().Add(55 * time.Second))
	data, _ := json.Marshal(req)
	resp := backend.Call(ctx, team.BrowserOwner, team.Request{Endpoint: "work-gc", Payload: data})
	if !resp.OK || resp.Value == nil {
		msg := "REQUEST_FAILED"
		if resp.Error != nil && resp.Error.Message != "" {
			msg = resp.Error.Message
		}
		_ = json.NewEncoder(conn).Encode(map[string]string{"error": msg})
		return
	}
	_ = json.NewEncoder(conn).Encode(*resp.Value)
}

func queryWorkGC(ctx context.Context, home string, req workGCSocketRequest) (json.RawMessage, error) {
	conn, err := dialOwnerControl(ctx, home)
	if err != nil {
		return nil, err
	}
	defer conn.Close()
	_ = conn.SetDeadline(time.Now().Add(58 * time.Second))
	data, _ := json.Marshal(req)
	if _, err = conn.Write(append([]byte{ownerWorkGC}, data...)); err != nil {
		return nil, err
	}
	var raw json.RawMessage
	if err := json.NewDecoder(io.LimitReader(conn, 8<<20)).Decode(&raw); err != nil {
		return nil, err
	}
	var errObj struct {
		Error string `json:"error"`
	}
	if json.Unmarshal(raw, &errObj) == nil && errObj.Error != "" {
		return nil, errors.New(errObj.Error)
	}
	return raw, nil
}

func resolveCLIHome(override string) (string, error) {
	if strings.TrimSpace(override) != "" {
		abs, err := filepath.Abs(strings.TrimSpace(override))
		if err != nil {
			return "", err
		}
		return abs, nil
	}
	return hostHome()
}

func parseCardIDList(raw string) ([]string, error) {
	if strings.TrimSpace(raw) == "" {
		return nil, nil
	}
	var ids []string
	for part := range strings.SplitSeq(raw, ",") {
		part = strings.ToUpper(strings.TrimSpace(part))
		if part == "" {
			continue
		}
		if workgc.ParseCardNumber(part) <= 0 {
			return nil, fmt.Errorf("invalid work item ID %q (expected GB-<number>)", part)
		}
		if !slices.Contains(ids, part) {
			ids = append(ids, part)
		}
	}
	return ids, nil
}

func offlineWorkGC(ctx context.Context, home string, req workGCSocketRequest) (workgc.Report, error) {
	dbPath := filepath.Join(home, store.MainDB)
	if info, err := os.Lstat(dbPath); err != nil || !info.Mode().IsRegular() {
		return workgc.Report{}, fmt.Errorf("cannot find Godbot database at %s", dbPath)
	}
	db, err := store.OpenReadOnly(dbPath)
	if err != nil {
		return workgc.Report{}, err
	}
	defer db.Close()

	defaultWS := filepath.Join(home, "workspace")
	workspaces, cards, err := workgc.LoadFromDB(ctx, db, defaultWS)
	if err != nil {
		return workgc.Report{}, err
	}
	if req.Workspace != "" {
		abs, err := filepath.Abs(req.Workspace)
		if err != nil {
			return workgc.Report{}, err
		}
		workspaces = []string{abs}
	}
	protected := []string{home}
	if userHome, err := os.UserHomeDir(); err == nil && filepath.IsAbs(userHome) {
		protected = append(protected, userHome, filepath.Join(userHome, ".godbot"), filepath.Join(userHome, ".dsh"))
	}
	protected = append(protected, workspaces...)

	retention := workgc.DefaultRetention
	retentionSet := false
	if req.Immediate {
		retention = 0
		retentionSet = true
	} else if req.RetentionHours != nil {
		retention = time.Duration(*req.RetentionHours * float64(time.Hour))
		retentionSet = true
	}

	return workgc.Run(ctx, workgc.Options{
		Workspaces:     workspaces,
		ProtectedRoots: protected,
		Cards:          cards,
		BoardLoaded:    true,
		Now:            time.Now(),
		Retention:      retention,
		RetentionSet:   retentionSet,
		MatchLegacy:    req.MatchLegacy,
		Apply:          req.Apply,
		OnlyIDs:        req.IDs,
	})
}

func workGCMain(args []string, out, stderr io.Writer) int {
	flags := flag.NewFlagSet("work-gc", flag.ContinueOnError)
	flags.SetOutput(stderr)
	dryRun := flags.Bool("dry-run", false, "preview reclaimable and quarantined task directories without deleting (default)")
	apply := flags.Bool("apply", false, "safely remove clean, merged worktrees and temporary scratch directories of terminal work items")
	matchLegacy := flags.Bool("match-legacy", false, "also inspect legacy top-level gb<number>* directories against the work board")
	immediate := flags.Bool("immediate", false, "skip the 24h reopen cooldown while still enforcing all 4 safety gates")
	retention := flags.Duration("retention", workgc.DefaultRetention, "minimum age after done/cancelled before cleanup (e.g. 24h, 48h, 72h)")
	workspace := flags.String("workspace", "", "inspect a specific workspace directory instead of all saved workspaces")
	idFilter := flags.String("id", "", "comma-separated work item IDs to inspect/clean (e.g. GB-101,GB-102)")
	homeOverride := flags.String("home", "", "Godbot home directory (defaults to GODBOT_HOME or ~/.godbot)")
	asJSON := flags.Bool("json", false, "print structured JSON output")

	if err := flags.Parse(args); err != nil {
		if errors.Is(err, flag.ErrHelp) {
			return 0
		}
		return 2
	}
	if flags.NArg() != 0 || (*dryRun && *apply) || *retention < 0 {
		fmt.Fprintln(stderr, "Usage: godbot work-gc [--dry-run | --apply] [--match-legacy] [--immediate | --retention 24h] [--workspace DIR] [--id GB-123] [--home DIR] [--json]")
		return 2
	}
	ids, err := parseCardIDList(*idFilter)
	if err != nil {
		fmt.Fprintln(stderr, err)
		return 2
	}
	home, err := resolveCLIHome(*homeOverride)
	if err != nil {
		fmt.Fprintln(stderr, err)
		return 1
	}
	wsPath := strings.TrimSpace(*workspace)
	if wsPath != "" {
		wsPath, err = filepath.Abs(wsPath)
		if err != nil {
			fmt.Fprintln(stderr, err)
			return 2
		}
	}

	hours := retention.Hours()
	op := "scan"
	if *apply {
		op = "apply"
	}
	req := workGCSocketRequest{
		Op:             op,
		Apply:          *apply,
		MatchLegacy:    *matchLegacy,
		Immediate:      *immediate,
		RetentionHours: &hours,
		Workspace:      wsPath,
		IDs:            ids,
	}

	ctx, cancel := context.WithTimeout(context.Background(), 60*time.Second)
	defer cancel()

	var report workgc.Report
	if raw, sockErr := queryWorkGC(ctx, home, req); sockErr == nil {
		if err := json.Unmarshal(raw, &report); err != nil {
			fmt.Fprintln(stderr, "decode host work-gc report:", err)
			return 1
		}
	} else {
		report, err = offlineWorkGC(ctx, home, req)
		if err != nil {
			fmt.Fprintln(stderr, err)
			return 1
		}
	}

	if *asJSON {
		enc := json.NewEncoder(out)
		enc.SetIndent("", "  ")
		_ = enc.Encode(report)
		return 0
	}
	printWorkGCReport(out, report)
	return 0
}

func worktreeMain(args []string, out, stderr io.Writer) int {
	if len(args) == 0 || args[0] == "--help" || args[0] == "-h" || args[0] == "help" {
		fmt.Fprintln(out, "Usage:\n  godbot worktree register <GB-n> <path...> [--home DIR] [--json]\n  godbot worktree list [<GB-n>] [--match-legacy] [--home DIR] [--json]")
		return 0
	}
	sub := args[0]
	switch sub {
	case "register":
		flags := flag.NewFlagSet("worktree register", flag.ContinueOnError)
		flags.SetOutput(stderr)
		homeOverride := flags.String("home", "", "Godbot home directory")
		asJSON := flags.Bool("json", false, "print JSON output")
		// Allow flags before or after positional arguments.
		var pos []string
		var flagArgs []string
		for i := 1; i < len(args); i++ {
			a := args[i]
			if a == "--json" || a == "-h" || a == "--help" {
				flagArgs = append(flagArgs, a)
			} else if a == "--home" && i+1 < len(args) {
				flagArgs = append(flagArgs, a, args[i+1])
				i++
			} else if strings.HasPrefix(a, "--home=") {
				flagArgs = append(flagArgs, a)
			} else {
				pos = append(pos, a)
			}
		}
		if err := flags.Parse(flagArgs); err != nil {
			if errors.Is(err, flag.ErrHelp) {
				return 0
			}
			return 2
		}
		if len(pos) < 2 {
			fmt.Fprintln(stderr, "Usage: godbot worktree register <GB-n> <path...> [--home DIR] [--json]")
			return 2
		}
		cardID := strings.ToUpper(strings.TrimSpace(pos[0]))
		if workgc.ParseCardNumber(cardID) <= 0 {
			fmt.Fprintf(stderr, "Invalid work item ID %q (expected GB-<number>)\n", pos[0])
			return 2
		}
		home, err := resolveCLIHome(*homeOverride)
		if err != nil {
			fmt.Fprintln(stderr, err)
			return 1
		}
		cwd, _ := os.Getwd()
		ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
		defer cancel()
		req := workGCSocketRequest{Op: "register", ID: cardID, Cwd: cwd, Paths: pos[1:]}
		if raw, sockErr := queryWorkGC(ctx, home, req); sockErr == nil {
			if *asJSON {
				fmt.Fprintln(out, string(raw))
				return 0
			}
			var res struct {
				WorkItemID    string   `json:"workItemId"`
				WorktreePaths []string `json:"worktreePaths"`
			}
			_ = json.Unmarshal(raw, &res)
			fmt.Fprintf(out, "Registered %d path(s) on %s:\n", len(res.WorktreePaths), res.WorkItemID)
			for _, p := range res.WorktreePaths {
				fmt.Fprintf(out, "  - %s\n", p)
			}
			return 0
		}
		// Offline DB registration: refuse if an unmanaged host currently holds godbot.lock.
		if f, err := os.Open(filepath.Join(home, "godbot.lock")); err == nil {
			locked := syscall.Flock(int(f.Fd()), syscall.LOCK_SH|syscall.LOCK_NB) != nil
			f.Close()
			if locked {
				fmt.Fprintln(stderr, "Godbot is running without owner socket support for worktree registration. Restart Godbot or stop it first.")
				return 1
			}
		}
		dbPath := filepath.Join(home, store.MainDB)
		db, err := store.Open(dbPath)
		if err != nil {
			fmt.Fprintln(stderr, err)
			return 1
		}
		defer db.Close()
		workspaces, _, err := workgc.LoadFromDB(ctx, db, filepath.Join(home, "workspace"))
		if err != nil {
			fmt.Fprintln(stderr, err)
			return 1
		}
		protected := append([]string{home}, workspaces...)
		if userHome, err := os.UserHomeDir(); err == nil && filepath.IsAbs(userHome) {
			protected = append(protected, userHome, filepath.Join(userHome, ".godbot"), filepath.Join(userHome, ".dsh"))
		}
		merged, err := workgc.RegisterPathsInDB(ctx, db, cardID, cwd, pos[1:], protected)
		if err != nil {
			fmt.Fprintln(stderr, err)
			return 1
		}
		if *asJSON {
			enc := json.NewEncoder(out)
			enc.SetIndent("", "  ")
			_ = enc.Encode(map[string]any{"workItemId": cardID, "worktreePaths": merged})
			return 0
		}
		fmt.Fprintf(out, "Registered %d path(s) on %s:\n", len(merged), cardID)
		for _, p := range merged {
			fmt.Fprintf(out, "  - %s\n", p)
		}
		return 0

	case "list":
		var forward []string
		for i := 1; i < len(args); i++ {
			a := args[i]
			if !strings.HasPrefix(a, "-") && workgc.ParseCardNumber(strings.ToUpper(a)) > 0 {
				forward = append(forward, "--id", strings.ToUpper(a))
			} else {
				forward = append(forward, a)
			}
		}
		return workGCMain(forward, out, stderr)
	default:
		fmt.Fprintln(stderr, "Usage:\n  godbot worktree register <GB-n> <path...> [--home DIR] [--json]\n  godbot worktree list [<GB-n>] [--match-legacy] [--home DIR] [--json]")
		return 2
	}
}

func formatBytesHuman(b int64) string {
	if b < 1024 {
		return fmt.Sprintf("%d B", b)
	}
	const unit = 1024
	div, exp := int64(unit), 0
	for n := b / unit; n >= unit && exp < 3; n /= unit {
		div *= unit
		exp++
	}
	return fmt.Sprintf("%.1f %cB", float64(b)/float64(div), "KMGT"[exp])
}

func printWorkGCReport(out io.Writer, r workgc.Report) {
	s := r.Summary
	fmt.Fprintf(out, "Godbot Work-GC (%s, retention %.0fh, legacy=%v)\n", r.Mode, r.RetentionHours, r.MatchLegacy)
	if len(r.Workspaces) > 0 {
		fmt.Fprintf(out, "Workspaces: %s\n", strings.Join(r.Workspaces, ", "))
	}
	if r.Mode == "apply" {
		fmt.Fprintf(out, "Cleaned: %d (%s freed) | Quarantined: %d (%s) | Cooling: %d (%s) | Active/Skipped: %d\n",
			s.CleanedCount, formatBytesHuman(s.ReclaimedBytes),
			s.QuarantinedCount, formatBytesHuman(s.QuarantinedBytes),
			s.CoolingCount, formatBytesHuman(s.CoolingBytes),
			s.ActiveCount+s.OccupiedCount+s.UnknownCount)
		if len(s.PrunedRepos) > 0 {
			fmt.Fprintf(out, "Pruned git worktrees in: %s\n", strings.Join(s.PrunedRepos, ", "))
		}
	} else {
		fmt.Fprintf(out, "Reclaimable: %d (%s) | Quarantined: %d (%s) | Cooling: %d (%s) | Active/Skipped: %d\n",
			s.ReclaimableCount, formatBytesHuman(s.ReclaimableBytes),
			s.QuarantinedCount, formatBytesHuman(s.QuarantinedBytes),
			s.CoolingCount, formatBytesHuman(s.CoolingBytes),
			s.ActiveCount+s.OccupiedCount+s.UnknownCount)
	}
	if len(r.Items) == 0 {
		fmt.Fprintln(out, "No per-task work directories found.")
		return
	}
	for _, item := range r.Items {
		size := formatBytesHuman(item.Bytes)
		if item.Status == workgc.StatusCleaned {
			size = formatBytesHuman(item.ReclaimedBytes) + " freed"
		}
		line := fmt.Sprintf("  [%s] %s (%s, %s) — %s", item.Status, item.CardID, item.Source, size, item.Path)
		if item.Reason != "" {
			line += " [" + item.Reason + "]"
		}
		fmt.Fprintln(out, line)
		if item.Status == workgc.StatusQuarantined {
			for _, wt := range item.Worktrees {
				if wt.CleanAndMerged() {
					continue
				}
				fmt.Fprintf(out, "      ! worktree %s (branch=%s, dirty=%v, unmerged=%v)\n", wt.Path, wt.Branch, wt.Dirty, wt.Unmerged)
				for _, df := range wt.DirtyFiles {
					fmt.Fprintf(out, "          %s\n", df)
				}
			}
		}
	}
}
