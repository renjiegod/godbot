package host

import (
	"encoding/base64"
	"io"
	"net/http"
	"os"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/team"
)

type searchTransport func(*http.Request) (*http.Response, error)

func (do searchTransport) RoundTrip(r *http.Request) (*http.Response, error) { return do(r) }

func TestWebSearchDispatchAndModes(t *testing.T) {
	r, _, id := settingsRoom(t)
	sid := (teamView{r}).ChatOf(id)
	ctx := t.Context()
	count := 0
	r.cfg.HTTPClient = &http.Client{Transport: searchTransport(func(req *http.Request) (*http.Response, error) {
		count++
		if req.Header.Get("Authorization") != "" || req.Header.Get("Cookie") != "" {
			t.Fatal("unexpected credential")
		}
		page := ""
		switch req.URL.Host {
		case "html.duckduckgo.com":
			if req.URL.Query().Get("q") == "first" {
				page = `<div class="web-result result"><a class="result__a" href="//duckduckgo.com/l/?uddg=https%3A%2F%2Fexample.com%2F">Result 1</a><p class="result__snippet">Hello <b>team</b></p></div>`
			}
		case "www.bing.com":
			encoded := base64.RawURLEncoding.EncodeToString([]byte("https://example.org/page"))
			page = `<li class="b_algo"><h2><a href="https://www.bing.com/ck/a?u=a1` + encoded + `">Result 2</a></h2><div class="b_caption">Summary</div></li><li class="b_algo"><h2><a href="javascript:bad">BAD</a></h2></li>`
		default:
			t.Fatal("unexpected search provider")
		}
		return &http.Response{StatusCode: 200, Body: io.NopCloser(strings.NewReader(page)), Header: http.Header{}}, nil
	})}
	check := func(want bool) {
		ts, err := r.set.Tools(ctx, sid)
		if err != nil {
			t.Fatal(err)
		}
		found := false
		for _, tool := range ts {
			switch tool.Definition().Name {
			case "plugin_manager":
				t.Fatal("DSH-only tool leaked")
			case "web_search":
				found = true
			}
		}
		if found != want {
			t.Fatalf("search visible = %t, want %t", found, want)
		}
	}
	check(true)
	res, err := chatTool(t, r, sid, "web_search", object{"queries": []string{"first", "first", "second"}})
	if err != nil || count != 3 || !strings.Contains(res, "Hello team") || !strings.Contains(res, "https://example.org/page") || strings.Contains(res, "BAD") {
		t.Fatalf("%v %d %s", err, count, res)
	}
	_, err = chatTool(t, r, sid, "web_search", object{"queries": []string{"first", "sk-" + strings.Repeat("A", 30)}})
	if err == nil || count != 3 {
		t.Fatal("unsafe batch was sent")
	}
	for _, mode := range []string{"off", "on", "auto", "invalid"} {
		out, _ := r.Write(ctx, team.PhoneOwner, "update-bot", object{"id": id, "webSearchMode": mode})
		if out.OK != (mode != "invalid") {
			t.Fatalf("%s: %+v", mode, out)
		}
		check(mode != "off")
	}
	if reply, _ := r.Write(ctx, team.RemotePeer, "update-bot", object{"id": id, "webSearchMode": "on"}); reply.OK {
		t.Fatal("peer turned on search")
	}
}

func TestWebSearchPublicEngines(t *testing.T) {
	if os.Getenv("GODBOT_TEST_LIVE_SEARCH") != "1" {
		t.Skip("online smoke test")
	}
	r, _, id := settingsRoom(t)
	got, err := chatTool(t, r, id, "web_search", object{"queries": []string{"Go programming language go.dev"}})
	if err != nil || !strings.Contains(got, "https://") {
		t.Fatalf("live search: %v", err)
	}
	t.Log("Live engine returned HTTPS results")
}
