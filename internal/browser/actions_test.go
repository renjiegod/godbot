package browser

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

// An approval is for the inspected element in the inspected document. A
// same-label replacement must not receive the click, even if the page tries
// to copy or overwrite the world's references.
func TestDocumentRechecksTargetAfterApproval(t *testing.T) {
	executable := FindExecutable()
	if executable == "" {
		t.Skip("Chromium is required")
	}
	t.Setenv("GODBOT_TEST", "1")
	site := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "text/html")
		fmt.Fprint(w, `<!doctype html><title>unchanged</title>
			<button onclick="document.title='sent'">Send</button>
			<button onclick="document.title='deleted'">Delete</button>`)
	}))
	defer site.Close()
	ctx := t.Context()
	c, err := Launch(ctx, executable, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	defer c.Close()
	if err := c.Navigate(ctx, site.URL); err != nil {
		t.Fatal(err)
	}
	var doc Document
	text, err := doc.Snapshot(ctx, c)
	if err != nil || !strings.Contains(text, `"Send" [ref=e1]`) {
		t.Fatalf("snapshot %q %v", text, err)
	}
	check := func(ref, kind string) Action {
		t.Helper()
		action, err := doc.Inspect(ctx, c, "browser_click", Input{Ref: ref})
		if err != nil || action.Kind != kind || action.Host != "127.0.0.1" {
			t.Fatalf("unexpected action %+v: %v", action, err)
		}
		return action
	}
	send, del := check("e1", "post"), check("e2", "delete")
	var isolated bool
	if err := c.evaluate(ctx, `(() => {
		const [send,del]=document.querySelectorAll("button")
		send.replaceWith(send.cloneNode(true))
		del.textContent="Pay"
		return !globalThis.godbotRefs
	})()`, &isolated); err != nil || !isolated {
		t.Fatalf("refs exposed: %v", err)
	}
	for ref, action := range map[string]Action{"e1": send, "e2": del} {
		if err := doc.Apply(ctx, c, "browser_click", Input{Ref: ref}, action); err == nil {
			t.Fatal("applied a stale approval")
		}
	}
	if page, err := c.Page(ctx, false); err != nil || page.Title != "unchanged" {
		t.Fatalf("changed page: %v %v", page, err)
	}
}
