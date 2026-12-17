package cli

import (
	"database/sql"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func TestOpenCodeHistorySchemas(t *testing.T) {
	for _, v := range []string{"v1", "v2"} {
		t.Run(v, func(t *testing.T) {
			home := t.TempDir()
			dir, err := filepath.EvalSymlinks(t.TempDir())
			must(t, err)
			path := filepath.Join(home, ".local", "share", "opencode", "opencode.db")
			must(t, os.MkdirAll(filepath.Dir(path), 0700))
			db, err := sql.Open("sqlite", path)
			must(t, err)
			schema := `CREATE TABLE session(id TEXT,directory TEXT,parent_id TEXT);
			CREATE TABLE message(id TEXT,session_id TEXT,time_created INT,data TEXT);
			CREATE TABLE part(id TEXT,message_id TEXT,session_id TEXT,data TEXT);
			INSERT INTO session VALUES ('ses_parent',?,NULL);
			INSERT INTO message VALUES ('m1','ses_parent',1000,'{"role":"user"}'),('m2','ses_parent',1001,'{"role":"assistant"}');
			INSERT INTO part VALUES ('a','m1','ses_parent','{"type":"text","text":"question"}'),
				('b','m2','ses_parent','{"type":"reasoning","text":"internal"}'),
				('c','m2','ses_parent','{"type":"tool","tool":"request_secret","callID":"no"}'),
				('d','m2','ses_parent','{"type":"tool","tool":"read","callID":"ok","state":{"status":"completed","output":"done"}}'),
				('e','m2','ses_parent','{"type":"text","text":"answer"}'),
				('f','m2','ses_child','{"type":"text","text":"child"}');`
			if v == "v2" {
				schema = `CREATE TABLE session_v2(id TEXT,directory TEXT,parent_id TEXT);
				CREATE TABLE session_message(id TEXT,session_id TEXT,time_created INT,seq INT,type TEXT,data TEXT);
				CREATE TABLE session_part(message_id TEXT,session_id TEXT,ordinal INT,data TEXT);
				INSERT INTO session_v2 VALUES('ses_parent',?,NULL);
				INSERT INTO session_message VALUES('m1','ses_parent',1000,10,'user','{"text":"question"}'),('m2','ses_parent',1001,11,'assistant','{}');
				INSERT INTO session_part VALUES('m2','ses_parent',1,'{"type":"tool","tool":"read","callID":"ok","output":"done"}'),
					('m2','ses_parent',2,'{"type":"text","text":"answer"}'),
					('m2','ses_child',3,'{"type":"text","text":"child"}');`
			}
			_, err = db.Exec(schema, dir)
			must(t, err)
			must(t, db.Close())
			e, err := NewEngine(definition(t, OpenCodeRoute), Launch{Account: &Account{Home: home}})
			must(t, err)
			read := func(id, cwd string) []HistoryTurn {
				h, err := e.ReadHistory(t.Context(), id, cwd)
				must(t, err)
				return h
			}
			h := read("ses_parent", dir)
			if len(h) != 1 || len(h[0].Events) != 3 || h[0].Events[0].Text != "question" || h[0].Events[1].Tool.ID != "ok" || h[0].Events[2].Text != "answer" {
				t.Fatal(jsonOf(h))
			}
			if len(read("ses_child", dir))+len(read("../ses_parent", dir))+len(read("ses_parent", t.TempDir())) != 0 {
				t.Fatal("unbound OpenCode history")
			}
			must(t, os.Rename(path, path+".other"))
			must(t, os.Symlink(path+".other", path))
			mustEqual(t, "link refused", len(read("ses_parent", dir)), 0)
		})
	}
}

func TestAntigravityBoundTranscript(t *testing.T) {
	home, cwd, id := t.TempDir(), t.TempDir(), newID()
	profile := filepath.Join(home, ".gemini", "antigravity-cli")
	path := filepath.Join(profile, "conversations", id+".db")
	log := filepath.Join(profile, "brain", id, ".system_generated", "logs", "transcript.jsonl")
	for _, p := range []string{path, log} {
		must(t, os.MkdirAll(filepath.Dir(p), 0700))
	}
	data := `{"step_index":0,"type":"USER_INPUT","content":"hello"}
{"step_index":1,"type":"PLANNER_RESPONSE","thinking":"must stay private","tool_calls":[{"name":"read_file","args":{"file":"file.txt"}},{"name":"mcp__godbot__request_secret"}]}
{"step_index":2,"type":"PLANNER_RESPONSE","content":"answer"}`
	must(t, os.WriteFile(log, []byte(data), 0600))
	db, err := sql.Open("sqlite", path)
	must(t, err)
	defer db.Close()
	_, err = db.Exec("CREATE TABLE trajectory_metadata_blob (data BLOB)")
	must(t, err)
	uri := (&url.URL{Scheme: "file", Path: cwd}).String()
	record := func(body []byte) {
		_, err := db.Exec("DELETE FROM trajectory_metadata_blob; INSERT INTO trajectory_metadata_blob VALUES (?)", body)
		must(t, err)
	}
	e, err := NewEngine(definition(t, antigravityRoute), Launch{Account: &Account{Home: home}})
	must(t, err)
	read := func() []HistoryTurn { out, err := e.ReadHistory(t.Context(), id, cwd); must(t, err); return out }
	record(protoBytes(6, id, 7, uri))
	h := read()
	if len(h) != 1 || len(h[0].Events) != 3 || h[0].Events[1].Tool.Name != "read_file" || h[0].Events[2].Text != "answer" || strings.Contains(jsonOf(h), "private") {
		t.Fatal(jsonOf(h))
	}
	for _, bad := range [][]byte{protoBytes(6, newID(), 7, uri), protoBytes(6, id, 7, uri, 7, "file:///another"), protoBytes(6, id), {0xff, 0x00}} {
		record(bad)
		mustEqual(t, "unverified ownership", len(read()), 0)
	}
	record(protoBytes(6, id, 1, protoBytes(1, uri)))
	mustEqual(t, "nested workspace", len(read()), 1)
	must(t, os.Rename(log, log+".elsewhere"))
	must(t, os.Symlink(log+".elsewhere", log))
	mustEqual(t, "symlink", len(read()), 0)
}

func TestOpenCodeParentUsageOnly(t *testing.T) {
	home, work := t.TempDir(), t.TempDir()
	path := filepath.Join(home, ".local", "share", "opencode", "opencode.db")
	must(t, os.MkdirAll(filepath.Dir(path), 0700))
	db, err := sql.Open("sqlite", path)
	must(t, err)
	defer db.Close()
	_, err = db.Exec(`CREATE TABLE session(id TEXT,directory TEXT,parent_id TEXT);
	CREATE TABLE message(id TEXT,session_id TEXT,time_created INT,data TEXT);
	INSERT INTO session VALUES('ses_a',?,NULL),('ses_child',?,'ses_a');
	INSERT INTO message VALUES ('old','ses_a',1,'{"role":"user"}'),('u','ses_a',10,'{"role":"user"}'),
	('m1','ses_a',11,'{"role":"assistant","parentID":"u","time":{"completed":12},"tokens":{"input":6,"output":4,"cache":{"read":14}}}'),
	('sub','ses_child',12,'{"role":"assistant","parentID":"u","time":{"completed":13},"tokens":{"input":99,"output":8}}'),
	('m2','ses_a',14,'{"role":"assistant","parentID":"u","time":{"completed":15},"tokens":{"input":10,"output":9,"reasoning":3,"cache":{"read":16}}}');`, work, work)
	must(t, err)
	e, err := NewEngine(definition(t, OpenCodeRoute), Launch{Account: &Account{Home: home}})
	must(t, err)
	last := &llm.Usage{InputTokens: 10, OutputTokens: 9}
	all := e.openCodeTurnUsage("ses_a", work, 10, last)
	if all.InputTokens != 16 || all.OutputTokens != 13 || all.CacheReadTokens == nil || *all.CacheReadTokens != 30 || all.ReasoningTokens == nil || *all.ReasoningTokens != 3 {
		t.Fatal(all)
	}
	for _, test := range []struct {
		dir   string
		since int64
		usage *llm.Usage
	}{{work, 1, last}, {work, 12, last}, {home, 10, last}, {work, 10, all}} {
		if got := e.openCodeTurnUsage("ses_a", test.dir, test.since, test.usage); got != test.usage {
			t.Fatalf("unconfirmed usage replaced: %+v", got)
		}
	}
}
