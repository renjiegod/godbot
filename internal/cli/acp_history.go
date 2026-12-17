package cli

import (
	"bufio"
	"context"
	"database/sql"
	"encoding/binary"
	"encoding/json"
	"errors"
	"fmt"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"time"
)

var openCodeSessionID = regexp.MustCompile(`^ses_[a-zA-Z0-9]{1,128}$`)

func sameNativeWorkspace(a, b string) bool {
	if !filepath.IsAbs(a) || !filepath.IsAbs(b) {
		return false
	}
	left, err := filepath.EvalSymlinks(a)
	right, err2 := filepath.EvalSymlinks(b)
	return err == nil && err2 == nil && left == right
}

// Resolve the account root once, then reject links in managed directories,
// even if they redirect to another session inside the same account.
func nativeFile(root string, parts ...string) (string, error) {
	if !filepath.IsAbs(root) {
		return "", os.ErrNotExist
	}
	p, err := filepath.EvalSymlinks(root)
	if err != nil {
		return "", err
	}
	for i, part := range parts {
		if !filepath.IsLocal(part) || filepath.Base(part) != part || part == "." {
			return "", os.ErrNotExist
		}
		p = filepath.Join(p, part)
		info, err := os.Lstat(p)
		if err != nil || (i < len(parts)-1 && !info.IsDir()) || (i == len(parts)-1 && !info.Mode().IsRegular()) {
			return "", os.ErrNotExist
		}
	}
	return p, nil
}

func openHistoryDB(ctx context.Context, path string) (*sql.DB, error) {
	for _, suffix := range []string{"-wal", "-shm", "-journal"} {
		if info, err := os.Lstat(path + suffix); !errors.Is(err, os.ErrNotExist) && (err != nil || !info.Mode().IsRegular()) {
			return nil, os.ErrInvalid
		}
	}
	u := url.URL{Scheme: "file", Path: filepath.ToSlash(path), RawQuery: "mode=ro&_pragma=trusted_schema(OFF)&_pragma=query_only(ON)&_pragma=busy_timeout(100)"}
	db, err := sql.Open("sqlite", u.String())
	if err != nil {
		return nil, err
	}
	db.SetMaxOpenConns(1)
	if err = db.PingContext(ctx); err != nil {
		db.Close()
		return nil, err
	}
	return db, nil
}

func (e *Engine) acpHome() string {
	home, _ := os.UserHomeDir()
	if override := e.Launch.Env["HOME"]; override != "" {
		home = override
	}
	if acc := e.Launch.Account; acc != nil && acc.Home != "" {
		home = acc.Home
	}
	return home
}

func (e *Engine) openCodeDB() (string, error) {
	if e.Launch.guest != nil || e.Launch.Env["OPENCODE_DB"] != "" {
		return "", os.ErrNotExist
	}
	root := firstNonEmpty(e.Launch.Env["XDG_DATA_HOME"], filepath.Join(e.acpHome(), ".local", "share"))
	return nativeFile(root, "opencode", "opencode.db")
}

func (e *Engine) readACPHistory(ctx context.Context, id, cwd string) ([]HistoryTurn, error) {
	if !filepath.IsAbs(cwd) || e.Launch.guest != nil {
		return nil, nil
	}
	home := e.acpHome()
	switch e.Def.Route() {
	case OpenCodeRoute:
		if !openCodeSessionID.MatchString(id) {
			return nil, nil
		}
		path, err := e.openCodeDB()
		if err != nil {
			return nil, nil
		}
		return readOpenCodeHistory(ctx, path, id, cwd)
	case antigravityRoute:
		if !nativeUUID.MatchString(id) {
			return nil, nil
		}
		for _, profile := range []string{"antigravity-cli", "antigravity-acp"} {
			root := filepath.Join(home, ".gemini")
			path, err := nativeFile(root, profile, "conversations", id+".db")
			if err != nil {
				continue
			}
			if !antigravityOwnership(ctx, path, id, cwd) {
				return nil, nil
			}
			transcript, err := nativeFile(root, profile, "brain", id, ".system_generated", "logs", "transcript.jsonl")
			if err != nil {
				return nil, nil
			}
			return readAntigravityHistory(ctx, transcript)
		}
	}
	return nil, nil
}

const maxHistoryBytes = 16 << 20

// V1 stores every prompt as message parts. V2 stores user text on the
// message itself and assistant content in session_part. Never combine the
// schemas or include children or synthesized context.
func readOpenCodeHistory(ctx context.Context, path, id, cwd string) ([]HistoryTurn, error) {
	db, err := openHistoryDB(ctx, path)
	if err != nil {
		return nil, err
	}
	defer db.Close()
	tx, err := db.BeginTx(ctx, &sql.TxOptions{ReadOnly: true})
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()
	var v2 int
	if err = tx.QueryRowContext(ctx, `SELECT count(*) FROM sqlite_schema WHERE type='table' AND name='session_v2'`).Scan(&v2); err != nil {
		return nil, err
	}
	check := `SELECT directory FROM session WHERE id=? AND parent_id IS NULL`
	query := `WITH m AS (SELECT id,time_created,json_extract(data,'$.role') AS role FROM message
		WHERE session_id=? AND length(data)<=1048576 ORDER BY time_created DESC,id DESC LIMIT 400)
		SELECT m.id,m.time_created,m.role,'',p.data FROM m JOIN part p ON p.message_id=m.id AND p.session_id=?
		WHERE length(p.data)<=1048576 ORDER BY m.time_created,m.id,p.id LIMIT 4097`
	if v2 == 1 {
		check = `SELECT directory FROM session_v2 WHERE id=? AND parent_id IS NULL`
		query = `WITH m AS (SELECT id,seq,time_created,type,data FROM session_message WHERE session_id=? AND length(data)<=1048576 ORDER BY seq DESC LIMIT 400)
		SELECT m.id,m.time_created,m.type,CASE WHEN m.type='user' THEN coalesce(json_extract(m.data,'$.text'),'') ELSE '' END,coalesce(p.data,'{}')
		FROM m LEFT JOIN session_part p ON p.message_id=m.id AND p.session_id=? AND length(p.data)<=1048576
		ORDER BY m.seq,p.ordinal LIMIT 4097`
	}
	var dir string
	if err = tx.QueryRowContext(ctx, check, id).Scan(&dir); err != nil || !sameNativeWorkspace(dir, cwd) {
		return nil, nil
	}
	rows, err := tx.QueryContext(ctx, query, id, id)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var history []HistoryTurn
	var turn *HistoryTurn
	var previous string
	total, n := 0, 0
	for rows.Next() {
		var messageID, role, user string
		var at int64
		var data []byte
		if err = rows.Scan(&messageID, &at, &role, &user, &data); err != nil {
			return nil, err
		}
		total += len(user) + len(data)
		n++
		if n > 4096 || total > maxHistoryBytes {
			return nil, nil
		}
		if role != "user" && role != "assistant" {
			continue
		}
		if role == "user" && previous != messageID {
			history = append(history, HistoryTurn{NativeTurnID: messageID, StartedAt: time.UnixMilli(at).UTC().Format(time.RFC3339Nano)})
			turn = &history[len(history)-1]
			if user != "" {
				turn.addHistory(HistoryEvent{Type: "input", Text: user})
			}
		}
		previous = messageID
		if turn == nil {
			continue
		}
		var part struct {
			Type, Text, Tool, CallID string
			Ignored, Synthetic       bool
			State                    struct {
				Status        string
				Input, Output json.RawMessage
				Error         string
			}
			Input, Output json.RawMessage
			Status        string
		}
		if json.Unmarshal(data, &part) != nil || part.Synthetic || part.Ignored {
			continue
		}
		switch part.Type {
		case "text":
			typ := "text"
			if role == "user" {
				if user != "" {
					continue
				}
				typ = "input"
			}
			turn.addHistory(HistoryEvent{Type: typ, Text: part.Text})
		case "tool", "tool-call":
			if role != "assistant" || part.CallID == "" || !historyTool(part.Tool) {
				continue
			}
			state := part.State
			if state.Input == nil {
				state.Input = part.Input
			}
			if state.Output == nil {
				state.Output = part.Output
			}
			if state.Error != "" {
				state.Output, _ = json.Marshal(state.Error)
				state.Status = "failed"
			}
			turn.addHistory(HistoryEvent{Type: "tool", Tool: &ToolEvent{ID: part.CallID, Name: part.Tool, Input: state.Input, Output: state.Output, Status: firstNonEmpty(state.Status, part.Status, "completed")}})
		}
	}
	return history, rows.Err()
}

func historyTool(name string) bool {
	return name != "" && !secretTool.MatchString(name) && !isDesktopToolName(name)
}
func (t *HistoryTurn) addHistory(event HistoryEvent) {
	if event.Tool == nil && strings.TrimSpace(event.Text) == "" {
		return
	}
	event.Seq = len(t.Events) + 1
	t.Events = append(t.Events, event)
}

// trajectory_metadata_blob stores repeated workspace messages (1/1), the
// native ID (6), and workspace URIs (7). Check every recorded directory.
func antigravityOwnership(ctx context.Context, path, id, cwd string) bool {
	db, err := openHistoryDB(ctx, path)
	if err != nil {
		return false
	}
	defer db.Close()
	var metadata []byte
	err = db.QueryRowContext(ctx, `SELECT data FROM trajectory_metadata_blob WHERE length(data)<=1048576 AND (SELECT count(*) FROM trajectory_metadata_blob)=1`).Scan(&metadata)
	if err != nil {
		return false
	}
	seenID, seenDir := false, false
	for len(metadata) > 0 {
		tag, n := binary.Uvarint(metadata)
		if n <= 0 || tag < 8 {
			return false
		}
		metadata = metadata[n:]
		var size uint64
		switch tag & 7 {
		case 0:
			_, n = binary.Uvarint(metadata)
			if n <= 0 {
				return false
			}
			size = uint64(n)
		case 1:
			size = 8
		case 5:
			size = 4
		case 2:
			size, n = binary.Uvarint(metadata)
			if n <= 0 {
				return false
			}
			metadata = metadata[n:]
		default:
			return false
		}
		if size > uint64(len(metadata)) {
			return false
		}
		val := metadata[:size]
		metadata = metadata[size:]
		if tag&7 != 2 {
			continue
		}
		switch tag >> 3 {
		case 6:
			if string(val) != id {
				return false
			}
			seenID = true
		case 1, 7:
			if tag>>3 == 1 {
				val, _ = protoField(val, 1)
			}
			u, err := url.Parse(string(val))
			if err != nil || u.Scheme != "file" || u.Host != "" || u.RawQuery != "" || u.Fragment != "" || !sameNativeWorkspace(filepath.FromSlash(u.Path), cwd) {
				return false
			}
			seenDir = true
		}
	}
	if !seenID {
		var cascade string
		if db.QueryRowContext(ctx, `SELECT cascade_id FROM trajectory_meta WHERE (SELECT count(*) FROM trajectory_meta)=1`).Scan(&cascade) != nil || cascade != id {
			return false
		}
	}
	return seenDir
}

func readAntigravityHistory(ctx context.Context, path string) ([]HistoryTurn, error) {
	file, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer file.Close()
	if info, err := file.Stat(); err != nil || info.Size() > maxHistoryBytes || !info.Mode().IsRegular() {
		return nil, nil
	}
	scanner := bufio.NewScanner(file)
	scanner.Buffer(make([]byte, 4096), 1<<20)
	var history []HistoryTurn
	var turn *HistoryTurn
	last := -1
	for scanner.Scan() {
		if ctx.Err() != nil {
			return nil, context.Cause(ctx)
		}
		var step struct {
			Step                  *int `json:"step_index"`
			Type, Content, Status string
			CreatedAt             string `json:"created_at"`
			ToolCalls             []struct {
				ID, Name string
				Args     json.RawMessage
			} `json:"tool_calls"`
		}
		if json.Unmarshal(scanner.Bytes(), &step) != nil || step.Step == nil || *step.Step <= last {
			return nil, nil
		}
		last = *step.Step
		switch step.Type {
		case "USER_INPUT":
			history = append(history, HistoryTurn{NativeTurnID: fmt.Sprint(last), StartedAt: step.CreatedAt})
			turn = &history[len(history)-1]
			turn.addHistory(HistoryEvent{Type: "input", Text: step.Content})
		case "PLANNER_RESPONSE":
			if turn == nil {
				continue
			}
			turn.addHistory(HistoryEvent{Type: "text", Text: step.Content})
			for i, c := range step.ToolCalls {
				if !historyTool(c.Name) {
					continue
				}
				turn.addHistory(HistoryEvent{Type: "tool", Tool: &ToolEvent{ID: firstNonEmpty(c.ID, fmt.Sprintf("agy-%d-%d", last, i)), Name: c.Name, Status: "reported", Input: c.Args}})
			}
		}
	}
	if err := scanner.Err(); err != nil {
		return nil, err
	}
	return history, nil
}
