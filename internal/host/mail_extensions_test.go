package host

import (
	"encoding/base64"
	"encoding/json"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/team"
)

func mailPendingCard(t *testing.T, r *Runtime, botID string) object {
	t.Helper()
	var card object
	r.read(func(st *teamState) {
		for _, row := range objects(obj(st.fields[mailRequestsField])[botID]) {
			if row["status"] == "pending" {
				card = cloneObject(row)
			}
		}
	})
	if card == nil {
		t.Fatal("mail approval was not persisted")
	}
	return card
}

func TestMailAttachmentAndReplyApproval(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	dir := t.TempDir()
	row, err := r.createBot(ctx, botOptions{name: "Attachment check", workDir: dir})
	if err != nil {
		t.Fatal(err)
	}
	botID := str(row["id"])
	session := (teamView{r}).ChatOf(botID)
	imap, _ := beginFixtureIMAP(t)
	smtp := startApprovedMailSMTP(t)
	h := r.connectors
	if _, err := h.addMailAccount(ctx, object{
		"address": testMailAddress, "password": testMailPassword, "provider": "other",
		"imapHost": "127.0.0.1", "imapPort": imap.Addr().(*net.TCPAddr).Port, "imapTls": false,
		"smtpHost": "127.0.0.1", "smtpPort": smtp.Addr().(*net.TCPAddr).Port, "smtpTls": false,
	}); err != nil {
		t.Fatal(err)
	}
	write := func(name, data string) {
		t.Helper()
		if err := os.WriteFile(filepath.Join(dir, name), []byte(data), 0600); err != nil {
			t.Fatal(err)
		}
	}
	write("plan.txt", "approved body")
	write("sensitive.txt", testMailPassword)
	write("hardlink-source.txt", "unapproved")
	if err := os.Link(filepath.Join(dir, "hardlink-source.txt"), filepath.Join(dir, "hardlink.txt")); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(filepath.Join(dir, "plan.txt"), filepath.Join(dir, "link.txt")); err != nil {
		t.Fatal(err)
	}
	invoke := func(id, file string) agent.ToolResult {
		t.Helper()
		result, err := h.requestMailSend(ctx, agent.ToolCall{SessionID: session, CallID: id, Arguments: mustJSON(object{
			"to": "person@example.test", "bcc": "hidden@example.test", "body": "OK", "subject": "Re: Fixture receipt", "reply_to": "1", "folder": "Receipts", "attachments": []string{file},
		})})
		if err != nil {
			t.Fatal(err)
		}
		return result
	}
	for _, invalid := range []string{"../plan.txt", "sensitive.txt", "link.txt", "hardlink.txt", filepath.Join(dir, "plan.txt")} {
		if result := invoke("rejected", invalid); result.ConcludesTurn {
			t.Fatal("unsafe attachment was accepted")
		}
	}
	before := smtp.accepted.Load()
	if result := invoke("new", "plan.txt"); !result.ConcludesTurn {
		t.Fatalf("missing card %s", mustJSON(result.Content))
	}
	card := mailPendingCard(t, r, botID)
	if card["replyTo"] != "1" || card["replySubject"] != "Fixture receipt" || len(objects(card["attachmentDetails"])) != 1 || strings.Contains(string(mustJSON(card)), "approved body") {
		t.Fatal("invalid approval preview")
	}
	answer := object{"requestId": card["id"], "choice": "send"}
	write("plan.txt", "modified body")
	if ok, err := h.answerMailSend(ctx, team.BrowserOwner, answer); ok || err == nil || smtp.accepted.Load() != before {
		t.Fatal("changed attachment reached SMTP")
	}
	write("plan.txt", "approved body")
	smtp.acknowledgements <- "250 accepted"
	if ok, err := h.answerMailSend(ctx, team.BrowserOwner, answer); !ok || err != nil {
		t.Fatalf("approval failed %v", err)
	}
	select {
	case m := <-smtp.messages:
		if !strings.Contains(m.data, "In-Reply-To: <receipt@example.test>") || !strings.Contains(m.data, "References: <receipt@example.test>") || !strings.Contains(m.data, "filename=plan.txt") || !strings.Contains(m.data, base64.StdEncoding.EncodeToString([]byte("approved body"))) || strings.Contains(m.data, "hidden@example.test") {
			t.Fatal("invalid reply or attachment MIME")
		}
	case <-time.After(time.Second):
		t.Fatal("no SMTP message")
	}
	if ok, err := h.answerMailSend(ctx, team.BrowserOwner, answer); ok || err == nil || smtp.accepted.Load() != before+1 {
		t.Fatal("duplicate send")
	}
}

func TestMailGoogleWriteOptIn(t *testing.T) {
	r, f, _ := fakeGoogleMail(t)
	ctx := t.Context()
	h := r.connectors
	signIn := func(code string) bool {
		t.Helper()
		reply := mailGoogleWrite(t, r, team.BrowserOwner, "mail-account-add", object{"google": true, "googleWrite": true, "address": testMailAddress})
		if !reply.OK {
			t.Fatal("couldn't start Gmail consent")
		}
		var view struct{ Pending []struct{ URL string } }
		if json.Unmarshal(mustJSON(*reply.Value), &view) != nil || len(view.Pending) != 1 {
			t.Fatal("missing OAuth URL")
		}
		auth, err := url.Parse(view.Pending[0].URL)
		if err != nil || auth.Scheme+"://"+auth.Host != f.server.URL || !strings.Contains(auth.Query().Get("scope"), gmailModifyScope) {
			t.Fatal("missing explicit modify scope")
		}
		f.challenges.Store(code, auth.Query().Get("code_challenge"))
		return mailGoogleWrite(t, r, team.BrowserOwner, "mail-sign-in-code", object{"input": code}).OK
	}
	if signIn("read-only") {
		t.Fatal("read scope accepted for a write request")
	}
	f.modifyGrant.Store(true)
	if !signIn("modify") {
		t.Fatal("authorized Gmail write setup failed")
	}
	accounts := configuredMail(h.saved())
	if len(accounts) != 1 || !accounts[0].GoogleWrite {
		t.Fatal("missing Gmail write grant")
	}
	row, err := r.createBot(ctx, botOptions{name: "Mail writer"})
	if err != nil {
		t.Fatal(err)
	}
	botID := str(row["id"])
	session := (teamView{r}).ChatOf(botID)
	var sent, modified, trashed, drafted atomic.Int32
	const full = `{"id":"anchor","threadId":"topic","labelIds":["INBOX"],"payload":{"headers":[{"name":"Subject","value":"Hello"},{"name":"Message-ID","value":"<parent@example.test>"}],"parts":[{"filename":"../safe.txt","body":{"attachmentId":"part","size":4}}]}}`
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, req *http.Request) {
		if req.Header.Get("Authorization") != "Bearer "+googleFixtureAccess {
			t.Error("missing fixture authentication")
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		raw, _ := io.ReadAll(req.Body)
		switch req.Method + " " + req.URL.Path {
		case "GET /messages/anchor":
			io.WriteString(w, full)
		case "GET /threads/topic":
			io.WriteString(w, `{"id":"topic","messages":[`+full+`,{"id":"child","threadId":"topic","payload":{"headers":[{"name":"Subject","value":"Follow-up"}]}}]}`)
		case "GET /messages/anchor/attachments/part":
			io.WriteString(w, `{"size":4,"data":"ZmlsZQ"}`)
		case "POST /messages/anchor/modify":
			if !strings.Contains(string(raw), `"addLabelIds":["STARRED"]`) || !strings.Contains(string(raw), `"removeLabelIds":["UNREAD"]`) {
				t.Error("incorrect Gmail label changes")
			}
			modified.Add(1)
			io.WriteString(w, `{"id":"anchor"}`)
		case "POST /messages/anchor/trash":
			trashed.Add(1)
			io.WriteString(w, `{"id":"anchor"}`)
		case "POST /drafts":
			drafted.Add(1)
			io.WriteString(w, `{"id":"draft"}`)
		case "POST /messages/send":
			var msg struct{ Raw, ThreadID string }
			if json.Unmarshal(raw, &msg) != nil || msg.ThreadID != "topic" {
				t.Error("missing Gmail thread")
			}
			wire, err := base64.RawURLEncoding.DecodeString(msg.Raw)
			if err != nil || !strings.Contains(string(wire), "In-Reply-To: <parent@example.test>") || !strings.Contains(string(wire), "filename=01-safe.txt") {
				t.Error("Gmail reply wrong")
			}
			sent.Add(1)
			io.WriteString(w, `{"id":"sent"}`)
		default:
			t.Errorf("unexpected Gmail request %s", req.URL.Path)
			http.NotFound(w, req)
		}
	}))
	defer server.Close()
	h.mailGoogle.gmail = server.URL
	call := func(fields object) agent.ToolCall {
		return agent.ToolCall{SessionID: session, CallID: "gmail", Arguments: mustJSON(fields)}
	}
	result, err := h.mailRead(ctx, call(object{"uid": "anchor", "thread": true, "save_attachments": true}))
	if err != nil || !strings.Contains(string(mustJSON(result.Content)), "Follow-up") {
		t.Fatalf("Gmail read %s %v", mustJSON(result.Content), err)
	}
	files, _ := filepath.Glob(filepath.Join(r.cwdFor(session), "mail-attachments-*", "01-safe.txt"))
	if len(files) != 1 {
		t.Fatal("attachment was not confined to workspace")
	}
	if data, err := os.ReadFile(files[0]); err != nil || string(data) != "file" {
		t.Fatal("attachment data mismatch")
	}
	if _, err := h.mailUpdate(ctx, call(object{"uid": "anchor", "seen": true, "flagged": true})); err != nil || modified.Load() != 1 {
		t.Fatal("Gmail flags failed")
	}
	if _, err := h.mailUpdate(ctx, call(object{"uid": "anchor", "move": "trash"})); err != nil || trashed.Load() != 1 {
		t.Fatal("Gmail trash failed")
	}
	args := object{"to": "person@example.test", "subject": "Re: Hello", "body": "Hello"}
	if _, err := h.mailDraft(ctx, call(object{"to": "person@example.test", "subject": "Test", "body": googleFixtureAccess})); err != nil || drafted.Load() != 0 {
		t.Fatal("private OAuth token in draft")
	}
	if _, err := h.mailDraft(ctx, call(args)); err != nil || drafted.Load() != 1 {
		t.Fatal("Gmail draft failed")
	}
	path, _ := filepath.Rel(r.cwdFor(session), files[0])
	args["reply_to"], args["attachments"] = "anchor", []string{filepath.ToSlash(path)}
	if result, err := h.requestMailSend(ctx, call(args)); err != nil || !result.ConcludesTurn || sent.Load() != 0 {
		t.Fatalf("approval failed %s %v", mustJSON(result.Content), err)
	}
	card := mailPendingCard(t, r, botID)
	if ok, err := h.answerMailSend(ctx, team.BrowserOwner, object{"requestId": card["id"], "choice": "send"}); !ok || err != nil || sent.Load() != 1 {
		t.Fatalf("send failed %v", err)
	}
}
