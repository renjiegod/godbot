package cli

import (
	"context"
	"encoding/json"
	"os/exec"
	"regexp"
	"strings"
	"time"
)

// OpenCodeRoute is the registered route for the OpenCode ACP agent.
const OpenCodeRoute = "local-opencode"

var openCodeMessageID = regexp.MustCompile(`^msg_[a-zA-Z0-9]{1,128}$`)

// openCodeReplies is guarded by acpProto.mu.
type openCodeReplies struct {
	afterPrompt bool
	observed    map[string]bool
	ctx         context.Context
	cancel      context.CancelFunc
}

// OpenCode 2.x has no ACP background completion update. Read the exact
// assistant message instead of closing its Godbot turn between slow deltas.
func (s *acpSession) observeOpenCodeMessage(background bool, id string) bool {
	reply := &s.openCodeReplies
	if reply.observed[id] {
		return true
	}
	if !background || !openCodeMessageID.MatchString(id) {
		return false
	}
	proc := s.proto.proc
	if proc == nil {
		return false
	}
	if reply.ctx == nil {
		reply.ctx, reply.cancel = context.WithCancel(context.Background())
		reply.observed = make(map[string]bool)
	}
	reply.observed[id] = true
	go s.awaitOpenCodeMessage(reply.ctx, proc, s.sessionID, id)
	return true
}

func (s *acpSession) awaitOpenCodeMessage(ctx context.Context, proc *process, sessionID, messageID string) {
	const (
		checkEvery = time.Second
		maxErrors  = 6
	)
	failures := 0
	for {
		check, cancel := context.WithTimeout(ctx, 4*time.Second)
		text, complete, ok := s.readOpenCodeMessage(check, proc, sessionID, messageID)
		cancel()
		if complete {
			if ctx.Err() == nil && strings.TrimSpace(text) != "" {
				s.push(rawEvent{Event: Event{Type: EventBackground, NativeTurnID: messageID,
					Background: &BackgroundOutput{Of: "reply", Text: text}}})
			}
			return
		}
		if ok {
			failures = 0
		} else {
			failures++
		}
		if failures == maxErrors {
			// A later notification can restart a check after a transient
			// native API failure.
			s.proto.mu.Lock()
			delete(s.openCodeReplies.observed, messageID)
			s.proto.mu.Unlock()
			return
		}
		timer := time.NewTimer(checkEvery)
		select {
		case <-ctx.Done():
			timer.Stop()
			return
		case <-proc.done:
			timer.Stop()
			return
		case <-timer.C:
		}
	}
}

func (s *acpSession) readOpenCodeMessage(ctx context.Context, proc *process, sessionID, messageID string) (text string, complete, ok bool) {
	cmd := exec.CommandContext(ctx, proc.cmd.Path, "--standalone", "api", "session.message.get",
		"--param", "sessionID="+sessionID, "--param", "messageID="+messageID)
	cmd.Dir, cmd.Env, cmd.WaitDelay = s.cwd, proc.cmd.Env, time.Second
	raw, err := cmd.Output()
	if err != nil {
		return "", false, false
	}
	var reply struct {
		Data struct {
			ID   string `json:"id"`
			Type string `json:"type"`
			Time struct {
				Completed *int64 `json:"completed"`
			} `json:"time"`
			Content []struct {
				Type string `json:"type"`
				Text string `json:"text"`
			} `json:"content"`
		} `json:"data"`
	}
	if json.Unmarshal(raw, &reply) != nil || reply.Data.ID != messageID || reply.Data.Type != "assistant" {
		return "", false, false
	}
	if reply.Data.Time.Completed == nil {
		return "", false, true
	}
	var body strings.Builder
	for _, block := range reply.Data.Content {
		if block.Type == "text" {
			body.WriteString(block.Text)
		}
	}
	return body.String(), true, true
}
