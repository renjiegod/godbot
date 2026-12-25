package agent

import (
	"strings"
	"testing"
	"unicode/utf8"
)

func TestPromptContextBudget(t *testing.T) {
	for _, p := range []Persona{{Name: "Probe", LocalAgent: true}, {Name: "Probe", LocalAgent: true, InGroup: true}, {Name: "Probe", Main: true, LocalAgent: true}} {
		text := BotPrompt(p)
		t.Logf("inGroup=%v main=%v chars=%d", p.InGroup, p.Main, utf8.RuneCountInString(text))
		if !p.Main && utf8.RuneCountInString(text) > 5848 {
			t.Error("ordinary prompt exceeds 60 percent of baseline")
		}
		if strings.Contains(text, "<groups>") || strings.Contains(text, "<delegation>") {
			t.Fatal("private chat has unrelated guidance")
		}
		for _, critical := range []string{"request_secret", "save_secret", "work_open", "work_submit", "automation", "read_own_chat", "message_bot", "read_bot_skill", "publish-image"} {
			if !strings.Contains(text, critical) {
				t.Error(critical)
			}
		}
	}
	scoped := BotPrompt(Persona{Name: "Probe", InRoom: true, ActiveWork: true, Delegated: true})
	for _, k := range []string{"<groups>", "<delegation>", "criteriaInInput"} {
		if !strings.Contains(scoped, k) {
			t.Error(k)
		}
	}
}
