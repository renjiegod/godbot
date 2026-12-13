package host

import (
	"strings"
	"testing"
)

func TestRemoteConversationCreationCanReplayBeforeInboxAdmission(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	record, err := r.createBot(ctx, botOptions{name: "Remote bot fixture", model: "deepseek-official/deepseek-flash", workDir: t.TempDir()})
	if err != nil {
		t.Fatal(err)
	}
	id := str(record["id"])
	view := teamView{r}
	foreground := view.ChatOf(id)
	const part = "session-5f64ef57-5b71-8913-a799-68ade2aff44f"
	first, err := view.EnsureRemoteConversation(ctx, id, part, "Remote bot request")
	if err != nil || first != part {
		t.Fatalf("first admission %q, %v", first, err)
	}
	second, err := view.EnsureRemoteConversation(ctx, id, part, "Remote bot request")
	if err != nil || second != first || len(view.Conversations(id)) != 2 || view.ChatOf(id) != foreground {
		t.Fatalf("second admission %q, %v, %+v", second, err, view.Conversations(id))
	}
	if _, err := view.EnsureRemoteConversation(ctx, id, foreground+"-new", ""); err != nil {
		t.Fatal(err)
	}
	if _, err := view.EnsureRemoteConversation(ctx, "missing", part, ""); err == nil || !strings.Contains(err.Error(), "no longer exists") {
		t.Fatalf("target membership was not checked: %v", err)
	}
}
