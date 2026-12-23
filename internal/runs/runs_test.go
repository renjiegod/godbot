package runs

import (
	"bytes"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"testing"
	"time"
)

const runID = "00000000-0000-4000-8000-000000000001"

// answer is one reply of the fake automation API.
type answer struct {
	status int
	body   string
}

// fakeAPI answers each request with the next answer for its path (the last one
// repeats) and records what it was sent.
type fakeAPI struct {
	server *httptest.Server
	mu     sync.Mutex
	script map[string][]answer
	seen   []string
}

func newFakeAPI(t *testing.T) *fakeAPI {
	f := &fakeAPI{script: map[string][]answer{}}
	f.server = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		body, _ := io.ReadAll(r.Body)
		f.mu.Lock()
		f.seen = append(f.seen, fmt.Sprintf("%s %s auth=%s type=%s body=%s", r.Method, r.URL.Path, r.Header.Get("Authorization"),
			r.Header.Get("Content-Type"), body))
		list := f.script[r.URL.Path]
		var a answer
		switch {
		case len(list) > 1:
			a, f.script[r.URL.Path] = list[0], list[1:]
		case len(list) == 1:
			a = list[0]
		default:
			a = answer{404, `{"error":"Unknown run"}`}
		}
		f.mu.Unlock()
		w.Header().Set("content-type", "application/json")
		w.WriteHeader(a.status)
		io.WriteString(w, a.body)
	}))
	t.Cleanup(f.server.Close)
	return f
}

// reset forgets the script and the requests.
func (f *fakeAPI) reset() {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.script = map[string][]answer{}
	f.seen = nil
}

func (f *fakeAPI) set(path string, answers ...answer) {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.script[path] = answers
	f.seen = nil
}

func (f *fakeAPI) requests() []string {
	f.mu.Lock()
	defer f.mu.Unlock()
	return append([]string(nil), f.seen...)
}

type outcome struct {
	code           int
	stdout, stderr string
}

func goRun(env map[string]string, stdin string, args ...string) outcome {
	var stdout, stderr bytes.Buffer
	code := Main(args, Env{Getenv: func(k string) string { return env[k] }, Stdin: strings.NewReader(stdin), Stdout: &stdout, Stderr: &stderr,
		Sleep: func(d time.Duration) { time.Sleep(d) }})
	return outcome{code, stdout.String(), stderr.String()}
}

func TestRunWaitInspectExport(t *testing.T) {
	api := newFakeAPI(t)
	env := map[string]string{"GODBOT_URL": api.server.URL, "GODBOT_TOKEN": "secret"}
	api.set("/runs", answer{200, `{"runId":"` + runID + `","state":"running","replayed":false}`})
	got := goRun(env, "", "run", "--title", "Check", "--criteria", "Receipt", "--bot", "worker", "--request-id", "req-1")
	if got.code != 0 || got.stdout != "{\n  \"runId\": \""+runID+"\",\n  \"state\": \"running\",\n  \"replayed\": false\n}\n" || got.stderr != "" {
		t.Fatalf("run: %+v", got)
	}
	if seen := api.requests(); len(seen) != 1 || seen[0] != `POST /runs auth=Bearer secret type=application/json body={"requestId":"req-1","title":"Check","criteria":"Receipt","ownerId":"worker"}` {
		t.Fatalf("run sent %q", seen)
	}
	// A request ID is made up and shown when none is given.
	got = goRun(env, "", "run", "--title", "Check", "--criteria", "Receipt")
	if got.code != 0 || !regexp.MustCompile(`^Request ID: [0-9a-f-]{36}\n$`).MatchString(got.stderr) {
		t.Fatalf("run without an ID: %+v", got)
	}
	for _, c := range []struct {
		state string
		code  int
	}{{"completed", 0}, {"failed", 1}, {"stopped", 1}, {"needs_input", 3}, {"unknown", 5}} {
		api.set("/runs/"+runID, answer{200, `{"runId":"` + runID + `","state":"` + c.state + `"}`})
		if got := goRun(env, "", "wait", runID); got.code != c.code {
			t.Fatalf("wait for %s: %+v", c.state, got)
		}
	}
	// Gateway failures are retried; a run still going past the timeout exits 4.
	api.set("/runs/"+runID, answer{503, `{"error":"Restarting"}`}, answer{200, `{"runId":"` + runID + `","state":"completed"}`})
	if got := goRun(env, "", "wait", runID, "--timeout", "5"); got.code != 0 || !strings.Contains(got.stdout, `"completed"`) {
		t.Fatalf("wait through a 503: %+v", got)
	}
	api.set("/runs/"+runID, answer{200, `{"runId":"` + runID + `","state":"running","tasks":[]}`})
	got = goRun(env, "", "wait", runID, "--timeout", "0")
	if got.code != 4 || got.stdout != "{\n  \"runId\": \""+runID+"\",\n  \"state\": \"timeout\",\n  \"tasks\": [],\n  \"reason\": \"Wait timed out. Resume using this run ID.\"\n}\n" {
		t.Fatalf("wait timeout: %+v", got)
	}
	api.set("/runs/"+runID+"/export", answer{200, `{"runId":"` + runID + `","reports":[{"evidence":"e","revision":1}]}`})
	file := filepath.Join(t.TempDir(), "evidence.json")
	got = goRun(env, "", "export", runID, "--output", file)
	saved, _ := os.ReadFile(file)
	if got.code != 0 || string(saved) != got.stdout {
		t.Fatalf("export: %+v, file %q", got, saved)
	}
	if info, _ := os.Stat(file); info.Mode().Perm() != 0o600 {
		t.Fatalf("export file mode %v", info.Mode())
	}
	if got := goRun(env, "", "export", runID, "--output", file); got.code != 2 || got.stderr != `{"error":"EEXIST: file already exists, open '`+file+`'"}`+"\n" {
		t.Fatalf("export over a file: %+v", got)
	}
	api.set("/runs/"+runID, answer{403, `{"error":"Grant does not allow inspect"}`})
	if got := goRun(env, "", "inspect", runID); got.code != 2 || got.stderr != `{"error":"Grant does not allow inspect"}`+"\n" {
		t.Fatalf("refused inspect: %+v", got)
	}
}

func TestMCPCommandsAndValidation(t *testing.T) {
	api := newFakeAPI(t)
	env := map[string]string{"GODBOT_URL": api.server.URL, "GODBOT_TOKEN": "env-token"}
	done := answer{200, `{"runId":"` + runID + `","state":"completed","tasks":[{"id":"t1","attempt":1}]}`}
	api.set("/runs/"+runID, done)
	stdin := strings.Join([]string{
		`{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}`,
		`{"jsonrpc":"2.0","method":"notifications/initialized"}`,
		`{"jsonrpc":"2.0","id":"p","method":"ping"}`,
		`{"jsonrpc":"2.0","id":2,"method":"tools/list"}`,
		`{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"inspect","arguments":{"runId":"` + runID + `"}}}`,
		`{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"delete","arguments":{}}}`,
	}, "\n") + "\n"
	got := goRun(env, stdin, "mcp")
	if got.code != 0 {
		t.Fatalf("mcp exit %d: stderr=%q stdout=%q", got.code, got.stderr, got.stdout)
	}
	for _, want := range []string{`"id":1`, `"id":"p"`, `"id":2`, `"id":3`, `\"completed\"`, `"id":4`, `"isError":true`} {
		if !strings.Contains(got.stdout, want) {
			t.Errorf("mcp stdout missing %s:\n%s", want, got.stdout)
		}
	}
	if bad := goRun(map[string]string{"GODBOT_URL": "http://example.com", "GODBOT_TOKEN": "t"}, "", "inspect", runID); bad.code != 2 {
		t.Fatalf("remote non-loopback http should fail with exit 2, got %+v", bad)
	}
	if bad := goRun(env, "", "bogus"); bad.code != 2 {
		t.Fatalf("unknown command should fail with exit 2, got %+v", bad)
	}
}
