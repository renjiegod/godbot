package cli

// The executor inside the turn engine (internal/turns) and the agent loop's
// external steps (internal/agent), with a fake CLI as a real child process: the
// semantic cases whose expectation is the engine's (SEM-RES-012, SEM-SUB-007,
// SEM-CMP-018).

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/turns"
)

const engineBot = "bot"

type engineHarness struct {
	t       *testing.T
	sid     string
	route   string
	db      *session.DB
	home    *store.Home
	engine  *turns.Engine
	loop    *agent.Executor
	x       *Executor
	diag    *diagnostics
	journal turns.SettingsJournal
	frames  chan agent.Frame
}

type diagnostics struct {
	mu    sync.Mutex
	notes []turns.Diagnostic
}

func (d *diagnostics) Note(n turns.Diagnostic) {
	d.mu.Lock()
	defer d.mu.Unlock()
	d.notes = append(d.notes, n)
}
func (d *diagnostics) Clean(text string) string { return text }

func (d *diagnostics) find(text string) (turns.Diagnostic, bool) {
	d.mu.Lock()
	defer d.mu.Unlock()
	for _, n := range d.notes {
		if strings.Contains(n.Text, text) {
			return n, true
		}
	}
	return turns.Diagnostic{}, false
}

// engineTeam is a team of one Bot whose private chat is the harness's session.
type engineTeam struct {
	h     *engineHarness
	mu    sync.Mutex
	state turns.BotState
}

func (m *engineTeam) Owner(sessionID string) turns.Owner {
	if sessionID == m.h.sid {
		return turns.Owner{Kind: turns.PrivateChat, BotID: engineBot}
	}
	return turns.Owner{}
}
func (m *engineTeam) bot() turns.Bot {
	return turns.Bot{ID: engineBot, Name: "Coder", Model: m.h.route + "/default"}
}
func (m *engineTeam) Bot(id string) (turns.Bot, bool) { return m.bot(), id == engineBot }
func (m *engineTeam) Bots() []turns.Bot               { return []turns.Bot{m.bot()} }
func (m *engineTeam) FindBot(name string) (turns.Bot, bool) {
	return m.bot(), name == "Coder"
}
func (m *engineTeam) ChatOf(string) string                { return m.h.sid }
func (m *engineTeam) SessionsOf(string) []string          { return []string{m.h.sid} }
func (m *engineTeam) RoomSession(string, string) string   { return "" }
func (m *engineTeam) LaterTarget(sessionID string) string { return sessionID }
func (m *engineTeam) ConversationFor(context.Context, string, string) (string, error) {
	return m.h.sid, nil
}
func (m *engineTeam) NewConversation(context.Context, string, string) (string, error) {
	return "", errors.New("no new conversations in this team")
}
func (m *engineTeam) PermissionPreset(string) string { return string(WorkspaceWrite) }
func (m *engineTeam) ReadOnly() bool                 { return false }
func (m *engineTeam) BotState(string) turns.BotState {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.state
}
func (m *engineTeam) SaveBotState(_ string, state turns.BotState) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.state = state
	return nil
}
func (m *engineTeam) MarkExchangeTurn(string, int64)   {}
func (m *engineTeam) UnmarkExchangeTurn(string, int64) {}

// engineParts places the harness's session as the Bot's chat, for the custodian.
type engineParts struct{ h *engineHarness }

func (p engineParts) Place(sessionID string) (agent.Place, bool) {
	return agent.Place{BotID: engineBot}, sessionID == p.h.sid
}
func (engineParts) Past(string) (agent.Place, bool) { return agent.Place{}, false }
func (p engineParts) Thread(string) ([]agent.Segment, string) {
	return nil, p.h.sid
}
func (p engineParts) Chat(string) string   { return p.h.sid }
func (engineParts) RoomName(string) string { return "" }
func (engineParts) Create(context.Context, agent.Place, string) (string, error) {
	return "", errors.New("the harness makes no new parts")
}
func (engineParts) Move(context.Context, string, string, agent.Segment) error {
	return errors.New("the harness moves no parts")
}
func (engineParts) Open(context.Context, string, string, string) error {
	return errors.New("the harness opens no parts")
}
func (engineParts) Archive(context.Context, string) error { return nil }
func (engineParts) Switching() map[string]agent.Place     { return nil }
func (engineParts) Mark(string, *agent.Place) error       { return nil }
func (p engineParts) Desired(string) (string, string)     { return p.h.route, "default" }

// newEngineHarness runs a turn engine whose one Bot works on route, a fake CLI.
func newEngineHarness(t *testing.T, route string, launch Launch) *engineHarness {
	return newEngineHarnessWith(t, route, launch, nil)
}

// newEngineHarnessWith offers the Bot tools: the team tools its CLI reaches over
// the loopback server and the permission bridge.
func newEngineHarnessWith(t *testing.T, route string, launch Launch, toolset agent.Toolset, configure ...func(*RunnerConfig)) *engineHarness {
	t.Helper()
	return newEngineHarnessWithStore(t, route, launch, toolset, nil, configure...)
}

func newEngineHarnessWithStore(t *testing.T, route string, launch Launch, toolset agent.Toolset, inbox turns.Store, configure ...func(*RunnerConfig)) *engineHarness {
	t.Helper()
	ctx := context.Background()
	home, err := store.OpenHome(ctx, t.TempDir())
	must(t, err)
	h := &engineHarness{t: t, sid: "session-" + uuid.NewString(), route: route, home: home, diag: &diagnostics{},
		journal: turns.SettingsJournal{Home: home}, frames: make(chan agent.Frame, 16)}
	h.db = session.NewStore(home)
	cwd := t.TempDir()
	must(t, h.db.Create(ctx, session.Header{ID: h.sid, Cwd: cwd}))
	h.loop = agent.New(agent.Config{Log: h.db, Parts: engineParts{h}, Diag: h.diag, Tools: toolset,
		Live: func(frame agent.Frame) {
			select {
			case h.frames <- frame:
			default:
			}
		},
		LocalContext: func(sessionID string) (agent.LocalContext, bool) {
			if sessionID != h.sid {
				return agent.LocalContext{}, false
			}
			state := h.x.Runner().Context(sessionID)
			return agent.LocalContext{Used: state.Used, Size: state.Size, Compactions: state.Compactions}, true
		}})
	runner := RunnerConfig{LaunchFor: func(string, *Account) Launch { return launch }}
	for _, apply := range configure {
		apply(&runner)
	}
	h.x = NewExecutor(ExecutorConfig{
		Runner:   runner,
		Loop:     h.loop,
		Tools:    toolset,
		TeamTool: func(name string) bool { return name != ApproveTool },
		Bind: func(_ context.Context, sessionID string) (Binding, bool) {
			return Binding{Route: route, Model: "default", Preset: WorkspaceWrite, Cwd: cwd}, sessionID == h.sid
		},
		Background: func(sessionID, nativeTurn, _ string) bool {
			source, _ := json.Marshal(map[string]string{"kind": "bot", "form": "background", "role": BackgroundRole, "background": nativeTurn})
			message := llm.Message{ID: uuid.NewString(), Role: llm.RoleUser, Content: []llm.Block{llm.Text(BackgroundNote)}, Source: source}
			go func() { _ = h.engine.Followup(context.Background(), sessionID, message) }()
			return true
		},
	})
	h.engine = turns.New(turns.Config{Log: h.db, Journal: h.journal, Team: &engineTeam{h: h}, Executor: h.x, Notify: h.loop.Notify,
		Diag: h.diag, ResumeDelay: time.Hour, Store: inbox})
	h.loop.Attach(h.engine)
	must(t, h.engine.Start(ctx))
	h.loop.Start()
	t.Cleanup(func() {
		h.engine.Close()
		h.x.Close(context.Background(), false)
		home.Close()
	})
	return h
}

type testInboxStore struct{}

func (testInboxStore) Load(context.Context, string) ([]turns.StoredRow, error) { return nil, nil }
func (testInboxStore) Save(context.Context, []turns.StoreChange) error         { return nil }

func TestClaudeInboxReceiptBefore503(t *testing.T) {
	for _, mode := range []string{"started", "replay", "status", "queued", "other"} {
		t.Run(mode, func(t *testing.T) {
			h := newEngineHarnessWithStore(t, claudeRoute, fakeLaunch(t, "fake-claude.mjs"), nil, testInboxStore{})
			_, err := h.engine.EnqueueBotDelivery(turns.Delivery{From: engineBot, To: engineBot, SessionID: h.sid, ExchangeID: "first", Role: "request", Text: "fixture inbox 503 " + mode}, turns.EnqueueOptions{})
			must(t, err)
			h.waitFor("503 from the fake CLI", func(events []session.Event) bool { return len(endsOf(events)) > 0 })
			wait, cancel := context.WithTimeout(t.Context(), 5*time.Second)
			defer cancel()
			for {
				row := h.engine.InboxRows()[0]
				if row.State == turns.RowBlocked {
					wantReceipt := mode != "queued" && mode != "other"
					if (row.AcceptedAt != 0) != wantReceipt || row.RetryAt != 0 || (row.Reason == "ENGINE_RECEIPT_UNKNOWN") == wantReceipt || row.Attempt == nil || row.Attempt.FailureStatus != 503 {
						t.Fatalf("receipt after %s: %+v", mode, row)
					}
					break
				}
				select {
				case <-wait.Done():
					t.Fatalf("no final status: %+v", row)
				case <-time.After(5 * time.Millisecond):
				}
			}
		})
	}
}

func TestClaudeInbox503BeforeDispatch(t *testing.T) {
	h := newEngineHarnessWithStore(t, claudeRoute, fakeLaunch(t, "fake-claude.mjs"), nil, testInboxStore{})
	bind := h.x.cfg.Bind
	var checks atomic.Int32
	h.x.cfg.Bind = func(ctx context.Context, sid string) (Binding, bool) {
		b, ok := bind(ctx, sid)
		if checks.Add(1) == 1 {
			b.Refuse = &llm.Failure{Code: "SERVER", Status: 503, Message: "route not ready"}
		}
		return b, ok
	}
	_, err := h.engine.EnqueueBotDelivery(turns.Delivery{From: engineBot, To: engineBot, SessionID: h.sid, ExchangeID: "check", Role: "request", Audience: "user", Text: "try after route check"}, turns.EnqueueOptions{})
	must(t, err)
	h.waitFor("a pre-dispatch refusal with backoff", func([]session.Event) bool {
		row := h.engine.InboxRows()[0]
		return row.State == turns.RowBlocked && row.RetryAt != 0 && row.Attempt == nil && row.AcceptedAt == 0
	})
	h.waitFor("one successful delivery after backoff", func([]session.Event) bool {
		return h.engine.InboxRows()[0].State == turns.RowReplied
	})
	if checks.Load() != 2 || len(endsOf(h.events())) != 2 {
		t.Fatalf("unexpected attempts: %d", checks.Load())
	}
}

func TestStalledLocalReplyEndsWithTimeout(t *testing.T) {
	for _, tc := range []struct{ route, fixture, frame string }{
		{codexRoute, "fake-codex.mjs", "retry"},
		{claudeRoute, "fake-claude.mjs", "retry"},
		{acpRoute, "fake-acp.mjs", "chunk"},
	} {
		t.Run(tc.route, func(t *testing.T) {
			clock := newManualClock()
			skill := agent.ToolFunc{Schema: llm.ToolSchema{Name: "read_bot_skill", Parameters: json.RawMessage(`{"type":"object"}`)},
				Run: func(context.Context, agent.ToolCall) (agent.ToolResult, error) {
					return agent.TextResult("fixture skill"), nil
				}}
			h := newEngineHarnessWith(t, tc.route, fakeLaunch(t, tc.fixture), fixtureTools{skill}, func(c *RunnerConfig) {
				c.Clock, c.Stall = clock, ReplyStall
			})
			h.prompt("fixture stalled reply")
			wait, cancel := context.WithTimeout(t.Context(), 10*time.Second)
			defer cancel()
			for recent := false; !recent; {
				select {
				case frame := <-h.frames:
					recent = frame.Type == tc.frame
				case <-wait.Done():
					t.Fatalf("did not receive a %s frame", tc.frame)
				}
			}
			clock.Advance(ReplyStall)
			events := h.waitFor("the persisted timeout", func(events []session.Event) bool { return len(endsOf(events)) > 0 })
			if tc.route == codexRoute {
				hasToolResult := false
				for _, e := range events {
					hasToolResult = hasToolResult || e.Type == session.TypeToolResult
				}
				if !hasToolResult {
					t.Fatal("Codex timed out without first recording the tool result")
				}
			}
			end := endsOf(events)[0].Reason
			if end.Kind != turns.EndError || end.Error == nil || end.Error.Code != llm.CodeTimeout {
				t.Fatalf("turn end = %+v", end)
			}
			if got, ok := turns.OutcomeOf(end); !ok || got.Status != "failed" || got.Code != llm.CodeTimeout {
				t.Fatalf("turn outcome = %+v", got)
			}
		})
	}
}

func (h *engineHarness) prompt(text string) {
	h.t.Helper()
	must(h.t, h.engine.Prompt(context.Background(), turns.PromptRequest{RequestID: uuid.NewString(), SessionID: h.sid, Mode: turns.ModeQueue,
		Content: []llm.Block{llm.Text(text)}}))
}

func (h *engineHarness) events() []session.Event {
	h.t.Helper()
	events, err := h.db.Read(context.Background(), h.sid, 0)
	must(h.t, err)
	return events
}

// waitFor polls the log until match holds.
func (h *engineHarness) waitFor(what string, match func([]session.Event) bool) []session.Event {
	h.t.Helper()
	deadline := time.Now().Add(15 * time.Second)
	for {
		events := h.events()
		if match(events) {
			return events
		}
		if time.Now().After(deadline) {
			var kinds []string
			for _, e := range events {
				kinds = append(kinds, e.Type+" "+string(e.Data))
			}
			h.t.Fatalf("timed out waiting for %s; log:\n%s", what, strings.Join(kinds, "\n"))
		}
		time.Sleep(20 * time.Millisecond)
	}
}

type turnEnd struct {
	Turn   int64           `json:"turn"`
	Reason turns.EndReason `json:"reason"`
}

func endsOf(events []session.Event) []turnEnd {
	var out []turnEnd
	for _, e := range events {
		if e.Type == session.TypeTurnEnd {
			var end turnEnd
			_ = json.Unmarshal(e.Data, &end)
			out = append(out, end)
		}
	}
	return out
}

// assistantTexts are the texts of the assistant messages of a turn.
func assistantTexts(events []session.Event, turn int64) []string {
	var out []string
	for _, e := range events {
		if e.Type != session.TypeAssistantMessage {
			continue
		}
		var data struct {
			Turn    int64       `json:"turn"`
			Message llm.Message `json:"message"`
		}
		_ = json.Unmarshal(e.Data, &data)
		if data.Turn != turn {
			continue
		}
		for _, block := range data.Message.Content {
			if block.Type == llm.BlockText {
				out = append(out, block.Text)
			}
		}
	}
	return out
}

// userSources are the sources of the log's user messages, in order.
func userSources(events []session.Event) []string {
	var out []string
	for _, e := range events {
		if e.Type != session.TypeUserMessage {
			continue
		}
		var data struct {
			Source json.RawMessage `json:"source"`
		}
		_ = json.Unmarshal(e.Data, &data)
		out = append(out, string(data.Source))
	}
	return out
}

// SEM-SUB-007: what a Claude Code Bot says by itself after a background task ends
// shows as a role=background turn of its own, which prompts the CLI with nothing;
// once the user stopped it, the CLI's words are not shown.
func cliBackgroundRepliesAreTurns(t *testing.T) {
	h := newEngineHarness(t, claudeRoute, fakeLaunch(t, "fake-claude-turns.mjs"))
	h.prompt("BACKGROUND 150")
	events := h.waitFor("the reply in a turn of its own", func(events []session.Event) bool {
		return len(endsOf(events)) >= 2 && strings.Contains(strings.Join(assistantTexts(events, 2), ""), "autonomous: the background task finished")
	})
	ends := endsOf(events)
	mustEqual(t, "first turn", ends[0].Reason.Kind, turns.EndCompleted)
	mustEqual(t, "background turn", ends[1].Reason.Kind, turns.EndCompleted)
	sources := userSources(events)
	if len(sources) != 2 || !strings.Contains(sources[1], `"role":"background"`) {
		t.Fatalf("the turns opened with %v", sources)
	}
	// The CLI read one prompt: the user's. Its own turn's reply was never asked for.
	if texts := assistantTexts(events, 1); len(texts) == 0 || !strings.Contains(strings.Join(texts, ""), "started a background task") {
		t.Fatalf("first turn said %v", texts)
	}

	// Stopped while the CLI speaks by itself: the words after the stop are not shown.
	h.prompt("BACKGROUND 100 SLOW")
	h.waitFor("the second background turn", func(events []session.Event) bool {
		for _, e := range events {
			if e.Type == session.TypeTurnStart && eventTurnOf(e) == 4 {
				return true
			}
		}
		return false
	})
	_, err := h.engine.StopChat(context.Background(), engineBot, h.sid)
	must(t, err)
	events = h.waitFor("the stopped turn's end", func(events []session.Event) bool { return len(endsOf(events)) >= 4 })
	end := endsOf(events)[3]
	mustEqual(t, "stopped", end.Reason.Kind, turns.EndAborted)
	time.Sleep(600 * time.Millisecond)
	after := false
	for _, e := range h.events() {
		if e.Type == session.TypeTurnEnd && eventTurnOf(e) == 4 {
			after = true
			continue
		}
		if after && (e.Type == session.TypeAssistantMessage || e.Type == session.TypeTurnStart) {
			t.Fatalf("the stopped CLI's words were shown after the stop: %s %s", e.Type, e.Data)
		}
	}
}

func eventTurnOf(e session.Event) int64 {
	var data struct {
		Turn int64 `json:"turn"`
	}
	_ = json.Unmarshal(e.Data, &data)
	return data.Turn
}

// SEM-RES-012: the turn a native background notice opened keeps its recovery note
// while it runs; it goes once that turn ends or is stopped, and stays when a
// restart cuts it.
func nativeBackgroundTurnKeepsItsNote(t *testing.T) {
	h := newEngineHarness(t, claudeRoute, fakeLaunch(t, "fake-claude-turns.mjs"))
	readNote := func() (turns.TurnRecord, bool) {
		doc, err := h.journal.Load(context.Background())
		must(t, err)
		record, ok := doc.Turns[h.sid]
		return record, ok
	}
	checkNote := func(turn int64) {
		t.Helper()
		record, ok := readNote()
		if !ok || record.Turn == nil || *record.Turn != turn {
			t.Fatalf("missing recovery note for background turn %d: %+v", turn, record)
		}
	}
	startBackground := func(turn int64) {
		t.Helper()
		h.prompt("BACKGROUND 100 SLOW")
		h.waitFor("the background turn", func(events []session.Event) bool {
			for _, e := range events {
				if e.Type == session.TypeTurnStart && eventTurnOf(e) == turn {
					return true
				}
			}
			return false
		})
		// The session log commits before dispatch writes the recovery journal.
		// Inflight takes the engine lock, so the start event has finished dispatch
		// before we check the exact turn in both memory and persistent storage.
		current := h.engine.Inflight().Turns[h.sid]
		if current.Turn == nil || *current.Turn != turn {
			t.Fatalf("background turn %d is not active: %+v", turn, current)
		}
		checkNote(turn)
	}
	startBackground(2)
	h.waitFor("its end", func(events []session.Event) bool { return len(endsOf(events)) >= 2 })
	if _, ok := h.engine.Inflight().Turns[h.sid]; ok {
		t.Fatal("the finished background turn is still active")
	}
	if _, ok := readNote(); ok {
		t.Fatal("the finished background turn kept its note")
	}

	// A restart cuts the next one: its note stays for recovery.
	startBackground(4)
	h.engine.Close()
	checkNote(4)
}

func TestNativeContextErrorClassification(t *testing.T) {
	for _, tc := range []struct {
		message string
		code    string
	}{
		{"Prompt is too long: 201000 tokens", llm.CodeContextWindowExceeded},
		{"context_length_exceeded", llm.CodeContextWindowExceeded},
		{"The context window is full", llm.CodeContextWindowExceeded},
		{"rate limit exceeded: too many tokens per minute", CodeQuota},
		{"quota exceeded", CodeQuota},
		{"too many tokens", CodeError},
		{"failed to compact the conversation", CodeError},
	} {
		t.Run(tc.message, func(t *testing.T) {
			mustEqual(t, "failure code", Classify(errors.New(tc.message), "").Code, tc.code)
		})
	}
}

// SEM-CMP-018: a CLI can finish compaction above the host's hard line.
// Record the event and leave the next turn on the same native session.
func cliCompactionKeepsThePart(t *testing.T) {
	h := newEngineHarness(t, codexRoute, fakeLaunch(t, "fake-codex.mjs"))
	h.prompt("self-compact please grow:430000")
	h.waitFor("the turn", func(events []session.Event) bool { return len(endsOf(events)) >= 1 })
	deadline := time.Now().Add(5 * time.Second)
	var found turns.Diagnostic
	var ok bool
	for !ok && time.Now().Before(deadline) {
		found, ok = h.diag.find("The agent CLI condensed the conversation on its own")
		time.Sleep(20 * time.Millisecond)
	}
	if !ok {
		t.Fatalf("no diagnostic; notes %+v", h.diag.notes)
	}
	mustEqual(t, "text", found.Text, "The agent CLI condensed the conversation on its own; it goes on in the same part")
	mustEqual(t, "session", found.SessionID, h.sid)
	if used := fmt.Sprint(found.Fields["used"]); used != fmt.Sprint(h.x.Runner().Context(h.sid).Used) {
		t.Fatalf("used %v, CLI context %+v", used, h.x.Runner().Context(h.sid))
	}
	mustEqual(t, "compactions", h.x.Runner().Context(h.sid).Compactions, 1)
	// The part stayed: the next turn goes on in the same session.
	h.prompt("after compaction")
	h.waitFor("the next turn", func(events []session.Event) bool { return len(endsOf(events)) >= 2 })
}

type fixtureTools []agent.Tool

func (f fixtureTools) Tools(context.Context, string) ([]agent.Tool, error) { return f, nil }

// A team tool the CLI calls over the loopback server is a tool call of the turn:
// the step ends with it, Godbot runs it, and the CLI gets its result. A permission
// the CLI asks for is the approval bridge's call, whose structured allow is the
// answer the CLI gets.
func TestExecutorTeamCallsAndPermissions(t *testing.T) {
	skill := agent.ToolFunc{Schema: llm.ToolSchema{Name: "read_bot_skill", Description: "Read a skill",
		Parameters: json.RawMessage(`{"type":"object","properties":{"name":{"type":"string"}}}`)},
		Run: func(_ context.Context, call agent.ToolCall) (agent.ToolResult, error) {
			return agent.TextResult("skill body for " + string(call.Arguments)), nil
		}}
	var asked []string
	var mu sync.Mutex
	approve := agent.ToolFunc{Schema: llm.ToolSchema{Name: ApproveTool, Parameters: json.RawMessage(`{"type":"object"}`)},
		Run: func(_ context.Context, call agent.ToolCall) (agent.ToolResult, error) {
			mu.Lock()
			asked = append(asked, string(call.Arguments))
			mu.Unlock()
			return agent.TextResult(`{"decision":"allow"}`), nil
		}}
	gate := t.TempDir()
	launch := fakeLaunch(t, "fake-codex.mjs")
	launch.Env = map[string]string{"GODBOT_E2E_GATE_DIR": gate}
	h := newEngineHarnessWith(t, codexRoute, launch, fixtureTools{skill, approve})
	h.prompt("GODBOT-READ-OWN-SKILL qa-review")
	events := h.waitFor("the turn", func(events []session.Event) bool { return len(endsOf(events)) >= 1 })
	mustEqual(t, "end", endsOf(events)[0].Reason.Kind, turns.EndCompleted)
	var calls, results int
	for _, e := range events {
		switch e.Type {
		case session.TypeToolCall:
			calls++
			if !strings.Contains(string(e.Data), `"name":"read_bot_skill"`) {
				t.Fatalf("tool call %s", e.Data)
			}
		case session.TypeToolResult:
			results++
		}
	}
	mustEqual(t, "calls", calls, 1)
	mustEqual(t, "results", results, 1)
	if got := strings.Join(assistantTexts(events, 1), ""); !strings.Contains(got, "NATIVE_SKILL skill body for") || !strings.Contains(got, "qa-review") {
		t.Fatalf("the CLI answered %q", got)
	}

	claude := newEngineHarnessWith(t, claudeRoute, fakeLaunch(t, "fake-claude.mjs"), fixtureTools{skill, approve})
	claude.prompt("ask-claude-perm")
	events = claude.waitFor("the permission turn", func(events []session.Event) bool { return len(endsOf(events)) >= 1 })
	mustEqual(t, "end", endsOf(events)[0].Reason.Kind, turns.EndCompleted)
	mu.Lock()
	if len(asked) != 1 || !strings.Contains(asked[0], "rm -rf /tmp/test") {
		t.Fatalf("the bridge was asked %v", asked)
	}
	mu.Unlock()
	if got := strings.Join(assistantTexts(events, 1), ""); !strings.Contains(got, `perm:{"behavior":"allow"`) {
		t.Fatalf("the CLI heard %q", got)
	}
}
