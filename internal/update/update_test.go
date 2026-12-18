package update

import (
	"archive/tar"
	"bytes"
	"compress/gzip"
	"context"
	"crypto/ed25519"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestNewerOrdersSemver(t *testing.T) {
	for _, c := range []struct {
		a, b string
		want bool
	}{
		{"1.0.1", "1.0.0", true}, {"1.0.0", "1.0.0", false}, {"1.0.0", "1.0.0-rc.9", true},
		{"1.0.0-rc.10", "1.0.0-rc.9", true}, {"1.0.0-rc.1", "1.0.0-beta.2", true}, {"0.9.9", "1.0.0", false},
		{"v1.2.0", "1.1.9", true}, {"1.0.0-rc.1.1", "1.0.0-rc.1", true}, {"bad", "1.0.0", false},
	} {
		if got := Newer(c.a, c.b); got != c.want {
			t.Errorf("Newer(%q, %q) = %v", c.a, c.b, got)
		}
	}
}

// feed serves a GitHub-shaped release list whose archives hold a script that
// answers `--version` as a Godbot of that version would.
type feed struct {
	t        *testing.T
	key      ed25519.PrivateKey
	releases []map[string]any
	files    map[string][]byte
	srv      *httptest.Server
}

func newFeed(t *testing.T) *feed {
	_, key, _ := ed25519.GenerateKey(rand.Reader)
	f := &feed{t: t, key: key, files: map[string][]byte{}}
	f.srv = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/repos/"+Repo+"/releases" {
			json.NewEncoder(w).Encode(f.releases)
			return
		}
		data, ok := f.files[r.URL.Path]
		if !ok {
			http.NotFound(w, r)
			return
		}
		w.Write(data)
	}))
	t.Cleanup(f.srv.Close)
	return f
}

func script(version string) []byte {
	return []byte("#!/bin/sh\necho \"godbot " + version + "\"\n")
}

func tarball(t *testing.T, entries map[string][]byte, link bool) []byte {
	var buf bytes.Buffer
	gz := gzip.NewWriter(&buf)
	tw := tar.NewWriter(gz)
	for name, data := range entries {
		if link && name == "godbot" {
			tw.WriteHeader(&tar.Header{Name: name, Typeflag: tar.TypeSymlink, Linkname: "/bin/sh"})
			continue
		}
		tw.WriteHeader(&tar.Header{Name: name, Mode: 0o755, Size: int64(len(data)), Typeflag: tar.TypeReg})
		tw.Write(data)
	}
	tw.Close()
	gz.Close()
	return buf.Bytes()
}

type releaseOpts struct {
	draft, prerelease, jsOnly, badSig, badHash, link, noSums bool
	reports                                                  string
	digest                                                   string
	archive                                                  []byte
	goos                                                     string
}

func (f *feed) add(version string, o releaseOpts) {
	tag := "v" + version
	base := "/dl/" + tag + "/"
	assets := []map[string]any{}
	put := func(name string, data []byte, extra map[string]any) {
		f.files[base+name] = data
		a := map[string]any{"name": name, "browser_download_url": f.srv.URL + base + name, "size": len(data)}
		for k, v := range extra {
			a[k] = v
		}
		assets = append(assets, a)
	}
	if o.jsOnly {
		put("dsh-godbot-"+version+".tgz", []byte("js"), nil)
	} else {
		reports := version
		if o.reports != "" {
			reports = o.reports
		}
		archive := o.archive
		if archive == nil {
			archive = tarball(f.t, map[string][]byte{"godbot": script(reports), "LICENSE": []byte("MIT")}, o.link)
		}
		goos := o.goos
		if goos == "" {
			goos = "testos"
		}
		name := ArchiveName(version, goos, "testarch")
		sum := sha256.Sum256(archive)
		listed := hex.EncodeToString(sum[:])
		if o.badHash {
			archive = append(archive, 0)
		}
		extra := map[string]any{}
		if o.digest != "" {
			extra["digest"] = o.digest
		}
		put(name, archive, extra)
		sums := []byte(listed + "  " + name + "\n" + strings.Repeat("0", 64) + "  other.tar.gz\n")
		if o.noSums {
			sums = []byte(strings.Repeat("0", 64) + "  other.tar.gz\n")
		}
		signer := f.key
		if o.badSig {
			_, signer, _ = ed25519.GenerateKey(rand.Reader)
		}
		put(sumsName, sums, nil)
		put(sigName, []byte(base64.StdEncoding.EncodeToString(ed25519.Sign(signer, sums))+"\n"), nil)
	}
	f.releases = append(f.releases, map[string]any{"tag_name": tag, "draft": o.draft, "prerelease": o.prerelease, "assets": assets})
}

func (f *feed) config(t *testing.T, current string) Config {
	dir := t.TempDir()
	bin := filepath.Join(dir, "bin", "godbot")
	os.MkdirAll(filepath.Dir(bin), 0o755)
	os.WriteFile(bin, script(current), 0o755)
	cfg, err := Config{API: f.srv.URL, Home: filepath.Join(dir, "home"), Bin: bin, GOOS: "testos", GOARCH: "testarch",
		Keys: []ed25519.PublicKey{f.key.Public().(ed25519.PublicKey)}}.Defaults(current)
	if err != nil {
		t.Fatal(err)
	}
	return cfg
}

func reportedVersion(t *testing.T, bin string) string {
	out, err := exec.Command(bin, "--version").Output()
	if err != nil {
		t.Fatal(err)
	}
	return strings.TrimSpace(string(out))
}

func TestReleasesFollowTheChannel(t *testing.T) {
	f := newFeed(t)
	f.add("1.0.1", releaseOpts{})
	f.add("1.1.0", releaseOpts{draft: true})
	f.add("1.2.0-rc.1", releaseOpts{prerelease: true})
	f.add("1.3.0", releaseOpts{jsOnly: true})
	f.add("1.0.2", releaseOpts{})
	stable := f.config(t, "1.0.0")
	list, err := stable.Releases(context.Background())
	if err != nil {
		t.Fatal(err)
	}
	if got := fmt.Sprint(versionsOf(list)); got != "[1.0.2 1.0.1]" {
		t.Fatalf("a stable host should see stable Go releases only, newest first: %s", got)
	}
	pre := stable
	pre.Prerelease = true
	list, _ = pre.Releases(context.Background())
	if got := fmt.Sprint(versionsOf(list)); got != "[1.2.0-rc.1 1.0.2 1.0.1]" {
		t.Fatalf("a prerelease host also sees prereleases: %s", got)
	}
}

func TestFindHostBeyondAndroidReleases(t *testing.T) {
	f := newFeed(t)
	f.add("1.1.107", releaseOpts{})
	android := map[string]any{"tag_name": "v9.0.0", "assets": []any{map[string]string{
		"name": "godbot-9.0.0.apk", "browser_download_url": "https://example.invalid/android",
	}}}
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Query().Get("page") {
		case "":
			page := make([]any, 30)
			for i := range page {
				page[i] = android
			}
			page[0] = map[string]any{"tag_name": "android-v2.0.0", "assets": android["assets"]}
			page[1] = map[string]any{"tag_name": "v3.0.0", "assets": []asset{
				{Name: ArchiveName("3.0.0", "testos", "testarch"), URL: "https://example.invalid/host", State: "starter"},
				{Name: sumsName, URL: "https://example.invalid/sums"}, {Name: sigName, URL: "https://example.invalid/sig"},
			}}
			json.NewEncoder(w).Encode(page)
		case "2":
			json.NewEncoder(w).Encode(append(f.releases, android))
		default:
			http.Error(w, "unnecessary page", http.StatusBadRequest)
		}
	}))
	defer server.Close()
	cfg := f.config(t, "1.1.106")
	cfg.API = server.URL
	got, err := cfg.Find(t.Context(), "")
	if err != nil || got == nil || got.Version != "1.1.107" {
		t.Fatalf("expected the signed Go host on page two, got %#v, %v", got, err)
	}
}

func TestUnifiedReleaseSelectsSignedHostAndItsNotes(t *testing.T) {
	f := newFeed(t)
	f.add("2.0.4", releaseOpts{goos: "another-os"})
	f.add("2.0.3", releaseOpts{})
	f.add("2.0.2", releaseOpts{})
	for i, version := range []string{"2.0.4", "2.0.3"} {
		f.releases[i]["assets"] = append(f.releases[i]["assets"].([]map[string]any),
			map[string]any{"name": "godbot-" + version + ".apk", "browser_download_url": f.srv.URL + "/unused.apk"})
	}
	f.releases[1]["body"] = "2.0.3 notes"
	cfg := f.config(t, "2.0.0")
	candidate, err := cfg.Find(t.Context(), "")
	if err != nil || candidate == nil || candidate.Version != "2.0.3" {
		t.Fatalf("wrong platform selected: %#v, %v", candidate, err)
	}
	c := &Controller{cfg: cfg, candidate: candidate}
	view := c.viewLocked()
	if view["notes"] != "2.0.3 notes" || view["notesUrl"] != "https://github.com/"+Repo+"/releases/tag/v2.0.3" {
		t.Fatalf("unexpected release details: %v", view)
	}
	if _, err := cfg.Fetch(t.Context(), *candidate); err != nil {
		t.Fatal(err)
	}
}

func TestExplicitHostBeyondNewerMixedPage(t *testing.T) {
	f := newFeed(t)
	f.add("2.0.3", releaseOpts{})
	f.add("2.0.1", releaseOpts{})
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Query().Get("page") == "2" {
			json.NewEncoder(w).Encode(f.releases[1:])
			return
		}
		first := make([]any, 30)
		first[0] = f.releases[0]
		for i := 1; i < len(first); i++ {
			first[i] = map[string]any{"tag_name": "v2.0.2", "assets": []asset{{Name: "godbot-2.0.2.apk"}}}
		}
		json.NewEncoder(w).Encode(first)
	}))
	defer server.Close()
	cfg := f.config(t, "2.0.0")
	cfg.API = server.URL
	for _, version := range []string{"v2.0.1", "2.0.2", "invalid"} {
		got, err := cfg.Find(t.Context(), version)
		if err != nil || (version == "v2.0.1" && (got == nil || got.Version != "2.0.1")) || (version != "v2.0.1" && got != nil) {
			t.Fatalf("Find(%q) returned %#v, %v", version, got, err)
		}
	}
}

func versionsOf(list []Candidate) []string {
	out := []string{}
	for _, c := range list {
		out = append(out, c.Version)
	}
	return out
}

type releaseFeedTransport func(*http.Request) (*http.Response, error)

func (fn releaseFeedTransport) RoundTrip(r *http.Request) (*http.Response, error) {
	return fn(r)
}

func TestManualCheckReportsProgressAfterUpgrade(t *testing.T) {
	requested := make(chan struct{}, 1)
	respond := make(chan struct{})
	transport := releaseFeedTransport(func(r *http.Request) (*http.Response, error) {
		select {
		case requested <- struct{}{}:
		default:
		}
		select {
		case <-respond:
			return &http.Response{StatusCode: http.StatusOK, Body: io.NopCloser(strings.NewReader("[]"))}, nil
		case <-r.Context().Done():
			return nil, r.Context().Err()
		}
	})
	key, _, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	cfg := Config{API: DefaultAPI, Home: t.TempDir(), Current: "1.0.1",
		Keys: []ed25519.PublicKey{key}, Client: &http.Client{Transport: transport}}
	if err := cfg.writeState(State{Current: cfg.Current, Previous: "1.0.0"}); err != nil {
		t.Fatal(err)
	}
	controller := NewController(t.Context(), cfg, true, RestartCapabilities{}, "off", 0, nil, nil)
	defer controller.Close()
	if view := controller.Check(false); view["phase"] != "updated" || view["checking"] != false || view["checkedAt"] != int64(0) {
		t.Fatalf("expected an upgraded host waiting for a manual check: %v", view)
	}
	if view := controller.Check(true); view["checking"] != true || view["checkedAt"] != int64(0) {
		t.Fatalf("manual check should report pending before the feed responds: %v", view)
	}
	select {
	case <-requested:
	case <-time.After(5 * time.Second):
		t.Fatal("manual check did not reach the feed")
	}
	if view := controller.Check(false); view["checking"] != true {
		t.Fatalf("passive status should report the running check: %v", view)
	}
	close(respond)
	deadline := time.NewTimer(5 * time.Second)
	defer deadline.Stop()
	poll := time.NewTicker(10 * time.Millisecond)
	defer poll.Stop()
	for {
		view := controller.Check(false)
		if view["checking"] == false {
			if view["checkedAt"] == int64(0) || view["checkFailed"] != false || view["available"] != false || view["phase"] != "updated" {
				t.Fatalf("expected a completed check with no update available: %v", view)
			}
			return
		}
		select {
		case <-deadline.C:
			t.Fatalf("manual check did not finish: %v", view)
		case <-poll.C:
		}
	}
}

func TestApplyAndRollback(t *testing.T) {
	f := newFeed(t)
	f.add("1.0.1", releaseOpts{})
	cfg := f.config(t, "1.0.0")
	cand, err := cfg.Find(context.Background(), "")
	if err != nil || cand == nil {
		t.Fatalf("find: %v %v", cand, err)
	}
	if _, err := cfg.Fetch(context.Background(), *cand); err != nil {
		t.Fatal(err)
	}
	state, err := cfg.Activate(context.Background(), "1.0.1")
	if err != nil || state.Current != "1.0.1" || state.Previous != "1.0.0" {
		t.Fatalf("activate: %+v %v", state, err)
	}
	if got := reportedVersion(t, cfg.Bin); got != "godbot 1.0.1" {
		t.Fatalf("the fixed path should run the new version: %s", got)
	}
	if _, err := os.Stat(filepath.Join(cfg.Home, "versions", "1.0.0", "godbot")); err != nil {
		t.Fatal("the replaced version must be kept for rollback")
	}
	state, err = cfg.Rollback(context.Background())
	if err != nil || state.Current != "1.0.0" || state.Previous != "1.0.1" {
		t.Fatalf("rollback: %+v %v", state, err)
	}
	if got := reportedVersion(t, cfg.Bin); got != "godbot 1.0.0" {
		t.Fatalf("rollback should restore the old binary: %s", got)
	}
}

func TestRefusedReleasesLeaveTheBinary(t *testing.T) {
	for name, o := range map[string]releaseOpts{
		"another key signed":         {badSig: true},
		"archive bytes changed":      {badHash: true},
		"archive not in the list":    {noSums: true},
		"binary reports a different": {reports: "9.9.9"},
		"symlink instead of a file":  {link: true},
		"GitHub digest disagrees":    {digest: "sha256:" + strings.Repeat("a", 64)},
	} {
		t.Run(name, func(t *testing.T) {
			f := newFeed(t)
			f.add("1.0.1", o)
			cfg := f.config(t, "1.0.0")
			cand, err := cfg.Find(context.Background(), "")
			if err != nil || cand == nil {
				t.Fatalf("find: %v", err)
			}
			if _, err := cfg.Fetch(context.Background(), *cand); !errors.Is(err, ErrRefused) {
				t.Fatalf("expected a refusal, got %v", err)
			}
			if got := reportedVersion(t, cfg.Bin); got != "godbot 1.0.0" {
				t.Fatalf("a refused release must not touch the binary: %s", got)
			}
			if _, err := cfg.Activate(context.Background(), "1.0.1"); err == nil {
				t.Fatal("a refused version must not activate")
			}
		})
	}
}

func TestNoTrustedKeyRefuses(t *testing.T) {
	f := newFeed(t)
	f.add("1.0.1", releaseOpts{})
	cfg := f.config(t, "1.0.0")
	cfg.Keys = []ed25519.PublicKey{}
	cand, _ := cfg.Find(context.Background(), "")
	if _, err := cfg.Fetch(context.Background(), *cand); !errors.Is(err, ErrRefused) {
		t.Fatalf("a build without publisher keys must refuse: %v", err)
	}
}

func TestRollbackWithoutAnEarlierVersion(t *testing.T) {
	f := newFeed(t)
	cfg := f.config(t, "1.0.0")
	if _, err := cfg.Rollback(context.Background()); !errors.Is(err, ErrRefused) {
		t.Fatalf("expected a refusal: %v", err)
	}
}

func TestParseKeys(t *testing.T) {
	pub, _, _ := ed25519.GenerateKey(rand.Reader)
	keys, err := ParseKeys(" " + base64.StdEncoding.EncodeToString(pub) + ", ")
	if err != nil || len(keys) != 1 {
		t.Fatalf("%v %v", keys, err)
	}
	if _, err := ParseKeys("short"); err == nil {
		t.Fatal("a malformed key must fail")
	}
}

func TestInterruptedActivationUsesTheFixedBinaryDigest(t *testing.T) {
	dir := t.TempDir()
	cfg := Config{Home: dir, Current: "1.0.0", Bin: filepath.Join(dir, "godbot")}
	old, next := script("1.0.0"), script("1.0.1")
	if err := writeExecutable(cfg.Bin, old); err != nil {
		t.Fatal(err)
	}
	pending := State{Current: "1.0.0", Bin: cfg.Bin, Pending: "1.0.1", Digest: executableDigest(next)}
	if err := cfg.writeState(pending); err != nil {
		t.Fatal(err)
	}
	if state := cfg.ReadState(); state.Current != "1.0.0" || state.Previous != "" {
		t.Fatalf("before the rename: %+v", state)
	}
	if err := writeExecutable(cfg.Bin, next); err != nil {
		t.Fatal(err)
	}
	if state := cfg.ReadState(); state.Current != "1.0.1" || state.Previous != "1.0.0" {
		t.Fatalf("after the rename: %+v", state)
	}
}

func TestVerifiedExecutableCannotChangeBetweenStagingAndActivation(t *testing.T) {
	dir := t.TempDir()
	cfg := Config{Home: dir, Current: "1.0.0", Bin: filepath.Join(dir, "godbot")}
	old, next := script("1.0.0"), script("1.0.1")
	if err := writeExecutable(cfg.Bin, old); err != nil {
		t.Fatal(err)
	}
	path := filepath.Join(dir, "staged-godbot")
	if err := writeExecutable(path, append(next, '\n')); err != nil {
		t.Fatal(err)
	}
	_, err := cfg.activateStaged(context.Background(), stagedRelease{version: "1.0.1", path: path, digest: sha256.Sum256(next)}, true)
	if !errors.Is(err, ErrRefused) {
		t.Fatal("a changed staged executable was accepted")
	}
	if got, err := os.ReadFile(cfg.Bin); err != nil || !bytes.Equal(got, old) {
		t.Fatalf("the fixed executable changed after refusal: %v", err)
	}
}

func TestHostRestartDoesNotActivateStagedRelease(t *testing.T) {
	calls := 0
	controller := &Controller{
		ctx: t.Context(), managed: RestartCapabilities{Host: true, Update: true},
		enabled: true, phase: "ready", candidate: &Candidate{Version: "2.0.0"}, mode: "auto",
		gate: func(delay time.Duration, interrupt bool, action func() error) ([]Waiting, bool, error) {
			calls++
			if delay != 0 || interrupt {
				t.Fatalf("unexpected gate request: %v, interrupt=%t", delay, interrupt)
			}
			if calls == 1 {
				return []Waiting{{Kind: "turns", Count: 1}}, false, nil
			}
			return nil, true, action()
		},
	}
	receipt, err := controller.RequestHostRestart()
	if err != nil || receipt.ID == "" || receipt.Phase != "restarting" {
		t.Fatalf("restart request: %+v %v", receipt, err)
	}
	if repeat, err := controller.RequestHostRestart(); err != nil || repeat.ID != receipt.ID {
		t.Fatalf("duplicate request: %+v %v", repeat, err)
	}
	if _, err := controller.RequestRestart(true, true, ""); err == nil {
		t.Fatal("a staged update was allowed to replace a current-version restart")
	}
	controller.step()
	if calls != 0 {
		t.Fatal("the restart did not allow time for the response")
	}
	controller.restart.after = time.Time{}
	controller.step()
	if _, state := controller.RestartStatus(); state.ID != "" || state.Error == "" || len(controller.waiting) != 0 {
		t.Fatalf("current-version restart should report the refusal without adding an update wait: %+v", state)
	}
	if _, err := controller.RequestHostRestart(); err != nil {
		t.Fatal(err)
	}
	controller.restart.after = time.Time{}
	controller.step()
	if calls != 2 || controller.installed != "" || controller.phase != "ready" || controller.restartError != "" {
		t.Fatalf("same-version restart changed the staged release or failed: %d %q %q %q", calls, controller.installed, controller.phase, controller.restartError)
	}

	controller.restart = nil
	if _, err := controller.RequestRestart(true, false, "1.9.9"); err == nil {
		t.Fatal("accepted restart confirmation for an obsolete update")
	}
	if _, err := controller.RequestRestart(true, false, "2.0.0"); err != nil {
		t.Fatal(err)
	}
	if _, err := controller.RequestHostRestart(); err == nil {
		t.Fatal("current-version restart replaced an update request")
	}
}

func TestHostRestartRequiresSupervisorSupport(t *testing.T) {
	controller := &Controller{managed: RestartCapabilities{Update: true}}
	if controller.CanRestartHost() {
		t.Fatal("advertised current-version restart on an older supervisor")
	}
	if _, err := controller.RequestHostRestart(); err == nil {
		t.Fatal("accepted current-version restart on an older supervisor")
	}
}

func TestHostRestartWithUpdateChecksDisabled(t *testing.T) {
	restarted := make(chan struct{}, 1)
	gate := func(_ time.Duration, interrupt bool, action func() error) ([]Waiting, bool, error) {
		if interrupt {
			t.Error("plain restart asked to interrupt work")
		}
		err := action()
		restarted <- struct{}{}
		return nil, true, err
	}
	controller := NewController(t.Context(), Config{Home: t.TempDir()}, false, RestartCapabilities{Host: true}, "off", 0, gate, nil)
	defer controller.Close()
	if _, err := controller.RequestHostRestart(); err != nil {
		t.Fatal(err)
	}
	select {
	case <-restarted:
	case <-time.After(5 * time.Second):
		t.Fatal("an idle managed host did not restart with checking disabled")
	}
}
