// Memory tools, prompt sections and panel adapted from Godbot 0.2.71
// core/memory.js and memory-copy.js. See THIRD_PARTY_NOTICES.

package host

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"sync"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/memory"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/turns"
)

// A Bot's memory (core/memory.js) is internal/memory's library under
// <home>/memory: its own memory, the team's, the group chats' and the Bot
// sections'. The host renders current records as data at dispatch. The
// memory panel's endpoints (memory-view, -add, -edit, -forget, -pin, -layer,
// -move, -history, -restore) write through the same library.

const (
	groupMemorySource = "godbot-group-memory"
	updateSource      = "godbot-memory-update"
	recallSource      = "godbot-memory-recall"
	recallMax         = 30
	autoRecallMax     = 5
	autoRecallText    = 3000
	autoRecallQuery   = 2000
	newsTextMax       = 160
)

// memoryStore is the host's side of the memory library.
type memoryStore struct {
	r           *Runtime
	lib         *memory.Store
	reviewing   sync.Map
	stopReview  context.CancelFunc
	worker      sync.WaitGroup
	workerCtx   context.Context
	summariesMu sync.Mutex
	summaries   map[string]summaryJob
	complete    func(context.Context, reviewTarget, string, string) (string, error)

	mu      sync.Mutex
	reports map[string]memoryReport
	// news is each Bot's or group's latest memory change, for its header.
	news map[string]map[string]any
}

func newMemoryStore(r *Runtime) *memoryStore {
	m := &memoryStore{r: r, news: map[string]map[string]any{}, reports: map[string]memoryReport{}}
	m.workerCtx, m.stopReview = context.WithCancel(r.ctx)
	m.summaries = map[string]summaryJob{}
	m.complete = m.modelText
	m.lib = memory.New(memory.Config{
		Root:  filepath.Join(r.home.Dir, "memory"),
		Now:   r.cfg.Now,
		NewID: r.cfg.NewID,
		MainLimit: func(scope memory.Scope) int {
			kind := scope.Kind
			if kind == "section" {
				kind = "group"
			}
			var limit int64
			var ok bool
			r.read(func(st *teamState) {
				limit, ok = integer(obj(obj(st.fields["prefs"])["memoryLimits"])[kind])
			})
			if ok && limit > 0 {
				return int(limit)
			}
			return memory.Limits[kind]
		},
		PrivateJournal: func(botID string) string {
			var private bool
			var archive string
			r.read(func(st *teamState) {
				private = yes(st.bot(botID)["private"])
				for _, entry := range objects(st.fields["privateArchives"]) {
					if str(entry["id"]) == botID {
						private, archive = true, str(entry["archivePath"])
					}
				}
			})
			if !private {
				return ""
			}
			if archive != "" {
				return filepath.Join(archive, "journal.jsonl")
			}
			return filepath.Join(r.home.Dir, "memory", "bots", memory.SafeID(botID), "journal.jsonl")
		},
		Warn: r.warn,
	})
	return m
}

func (m *memoryStore) root() string { return m.lib.Root() }

// --- who may do what -----------------------------------------------------------------

// memoryCaller is the Bot a tool call comes from, and the group it speaks in.
type memoryCaller struct {
	botID, botName, sessionID, roomID string
}

func (m *memoryStore) caller(sessionID string) (memoryCaller, bool) {
	var c memoryCaller
	var ok bool
	m.r.read(func(st *teamState) {
		owner := st.idx.owners[sessionID]
		bot := st.bot(owner.BotID)
		if bot == nil || owner.Kind == turns.GroupRoom {
			return
		}
		c = memoryCaller{botID: owner.BotID, botName: str(bot["name"]), sessionID: sessionID, roomID: owner.RoomID}
		ok = true
	})
	return c, ok
}

func sectionOfBot(st *teamState, botID string) object {
	id := str(st.bot(botID)["sectionId"])
	if id == "" {
		return nil
	}
	return sectionByID(st, id)
}

func sectionByID(st *teamState, id string) object {
	for _, section := range objects(st.fields["sections"]) {
		if str(section["id"]) == id {
			return section
		}
	}
	return nil
}

func writesTeam(st *teamState, botID string) bool {
	if st.isMain(botID) {
		return true
	}
	for _, room := range st.all("rooms") {
		if str(room["admin"]) == botID {
			return true
		}
	}
	return false
}

var (
	ownScopeName     = regexp.MustCompile(`(?i)^(own|me|mine|self|yours?|自己|我)$`)
	groupScopeName   = regexp.MustCompile(`(?i)^(group|this group|群|本群|群聊)$`)
	sectionScopeName = regexp.MustCompile(`(?i)^(section|分组|本分组)$`)
	teamScopeName    = regexp.MustCompile(`(?i)^(team|团队|共享)$`)
)

// namedScope resolves a scope the model names: own, group (the one it speaks
// in), section, team, or a Bot's name. Zero scope and "" for the default.
func (m *memoryStore) namedScope(raw, botID, roomID string) (memory.Scope, string) {
	value := unquote(strings.TrimSpace(raw))
	if value == "" {
		return memory.Scope{}, ""
	}
	switch {
	case ownScopeName.MatchString(value):
		return memory.Bot(botID), ""
	case groupScopeName.MatchString(value):
		if roomID == "" {
			return memory.Scope{}, "There is no group memory here: scope \"group\" is for the group chat you speak in, from your conversation there."
		}
		return memory.Group(roomID), ""
	case sectionScopeName.MatchString(value):
		var id string
		m.r.read(func(st *teamState) { id = str(sectionOfBot(st, botID)["id"]) })
		if id == "" {
			return memory.Scope{}, "This Bot does not belong to a section."
		}
		return memory.Section(id), ""
	case teamScopeName.MatchString(value):
		return memory.Team(), ""
	}
	bot, ok := teamView{m.r}.FindBot(value)
	if !ok {
		group := ""
		if roomID != "" {
			group = "\"group\", "
		}
		return memory.Scope{}, fmt.Sprintf("No Bot named %s. scope is \"own\", %s\"team\", or a Bot's name.", value, group)
	}
	return memory.Bot(bot.ID), ""
}

// writeDenied is why a Bot may not write a scope ("" when it may).
func writeDenied(st *teamState, scope memory.Scope, botID string) string {
	switch scope.Kind {
	case "team":
		if writesTeam(st, botID) {
			return ""
		}
		return "Only Main Bots and group admins write the team memory. Tell a Main Bot with message_bot what the team should know."
	case "group":
		if slices.Contains(strs(st.room(scope.ID)["members"]), botID) {
			return ""
		}
		return "Only the members of a group chat write its memory."
	case "section":
		if str(sectionOfBot(st, botID)["id"]) == scope.ID {
			return ""
		}
		return "Only the Bots in a section can write its memory."
	}
	if scope.ID != botID && !st.isMain(botID) {
		return "Only a Main Bot can change another Bot's memory. Use message_bot to tell that Bot instead."
	}
	return ""
}

// writable is checked when a write runs: a Bot, group or section deleted while it
// waited writes nothing, nor does a writer that lost its right.
func (m *memoryStore) writable(scope memory.Scope, actor memory.Actor) func() error {
	return func() error {
		var err error
		m.r.read(func(st *teamState) {
			botActor := ""
			if actor.ID != "user" {
				botActor = actor.ID
			}
			if (scope.Kind == "bot" && st.bot(scope.ID) == nil) || (botActor != "" && st.bot(botActor) == nil) {
				err = &memory.Error{Code: memory.CodeGone, Message: "That Bot has been deleted"}
				return
			}
			if scope.Kind == "group" && st.room(scope.ID) == nil {
				err = &memory.Error{Code: memory.CodeGone, Message: "That group chat has been deleted"}
				return
			}
			if scope.Kind == "section" && sectionByID(st, scope.ID) == nil {
				err = &memory.Error{Code: memory.CodeGone, Message: "That section has been deleted"}
				return
			}
			if botActor != "" {
				if yes(st.bot(botActor)["memoryOff"]) {
					err = &memory.Error{Code: memory.CodeDenied, Message: "Godbot memory is off."}
					return
				}
				if denied := writeDenied(st, scope, botActor); denied != "" {
					err = &memory.Error{Code: memory.CodeDenied, Message: denied}
				}
			}
		})
		return err
	}
}

func (m *memoryStore) labelOf(scope memory.Scope, botID string) string {
	switch scope.Kind {
	case "section":
		return "the Bot section memory"
	case "team":
		return "the team memory"
	case "group":
		return "the group memory"
	}
	if scope.ID == botID {
		return "your memory"
	}
	var name string
	m.r.read(func(st *teamState) { name = str(st.bot(scope.ID)["name"]) })
	if name == "" {
		name = "that Bot"
	}
	return name + "'s memory"
}

// entryProblem is why an entry cannot be saved ("" when it can).
func (m *memoryStore) entryProblem(text string) string {
	if text == "" {
		return "Write the entry to save."
	}
	if n := memory.Length(text); n > memory.Limits["entry"] {
		return fmt.Sprintf("An entry holds at most %d characters; this one has %d. Keep one fact per entry, or save the details as several entries in a topic.", memory.Limits["entry"], n)
	}
	if memory.LooksSecret(text) || m.redacts(text) {
		return "This looks like a key, token, password, or ID number, which memory never keeps. Keys go to request_secret."
	}
	return ""
}

// redacts reports text holding a stored secret's value.
func (m *memoryStore) redacts(text string) bool {
	// Every stored value, the vault's included (secretstore.go).
	_, values := m.r.storedSecrets()
	for _, value := range values {
		if len(value) >= 4 && strings.Contains(text, value) {
			return true
		}
	}
	return false
}

// noteNews keeps a Bot's or group's latest memory change for its header.
func (m *memoryStore) noteNews(scope memory.Scope, actor memory.Actor, op, line string) {
	if actor.ID == "user" || scope.Kind == "section" {
		return
	}
	id := scope.ID
	if scope.Kind == "team" {
		id = actor.ID
	}
	text, _, _ := memory.SplitMeta(strings.TrimPrefix(line, "- "))
	m.mu.Lock()
	m.news[id] = map[string]any{"at": m.r.now(), "op": op, "text": headOfText(text, newsTextMax)}
	m.mu.Unlock()
	m.r.liveChanged()
}

func (m *memoryStore) newsView() map[string]any {
	m.mu.Lock()
	defer m.mu.Unlock()
	out := make(map[string]any, len(m.news))
	for id, value := range m.news {
		out[id] = value
	}
	return out
}

func sourceKind(raw json.RawMessage) string {
	var source struct {
		Kind string `json:"kind"`
	}
	_ = json.Unmarshal(raw, &source)
	return source.Kind
}

func messageText(m turns.Message) string {
	var parts []string
	for _, block := range m.Content {
		if block.Text != "" {
			parts = append(parts, block.Text)
		}
	}
	return strings.Join(parts, "\n")
}

// --- the tools --------------------------------------------------------------------------

type memoryArgs struct {
	Text    string `json:"text"`
	Replace string `json:"replace"`
	Topic   string `json:"topic"`
	Until   string `json:"until"`
	Pin     bool   `json:"pin"`
	Always  bool   `json:"always"`
	Scope   string `json:"scope"`
	Entry   string `json:"entry"`
	Query   string `json:"query"`
}

func memoryError(code, message string) error {
	return &agent.ToolError{Name: "MemoryWriteError", Code: code, Message: message}
}

// writeFailure is a write that did not happen: a routed memory code passes
// through, anything else is a write that broke.
func writeFailure(err error) error {
	var te *agent.ToolError
	if errors.As(err, &te) {
		return err
	}
	code := memory.CodeOf(err)
	switch code {
	case memory.CodeNoMatch, memory.CodeGone, memory.CodeDenied:
	default:
		code = memory.CodeFailed
	}
	return memoryError(code, err.Error())
}

// writeContext is the caller, its scope and its right to write it; a group
// session writes the group's memory unless the Bot names another.
func (m *memoryStore) writeContext(sessionID, raw string) (memoryCaller, memory.Scope, string, error) {
	c, ok := m.caller(sessionID)
	if !ok {
		return c, memory.Scope{}, "", memoryError(memory.CodeRefused, "Only Bots on the team keep a memory.")
	}
	scope, problem := m.namedScope(raw, c.botID, c.roomID)
	if problem != "" {
		return c, scope, "", memoryError(memory.CodeRefused, problem)
	}
	if scope.IsZero() {
		scope = memory.Bot(c.botID)
		if c.roomID != "" {
			scope = memory.Group(c.roomID)
		}
	}
	policy := m.policy(sessionID)
	if policy.bot == "" || policy.off || (policy.shared && !slices.Contains(policy.scopes(), scope)) {
		return c, scope, "", memoryError(memory.CodeRefused, "This memory is unavailable for this task.")
	}
	var denied string
	m.r.read(func(st *teamState) { denied = writeDenied(st, scope, c.botID) })
	if denied != "" {
		return c, scope, "", memoryError(memory.CodeRefused, denied)
	}
	return c, scope, m.labelOf(scope, c.botID), nil
}

func topicArg(raw string) (string, string) {
	if strings.TrimSpace(raw) == "" {
		return "", ""
	}
	topic := memory.CleanTopic(raw)
	if topic == "" {
		return "", fmt.Sprintf("%q cannot be a topic name: use a short word or two, such as \"travel\" or \"project-x\".", clip(raw, 60))
	}
	return topic, ""
}

// source is where the caller learned it: the latest message to it in this part,
// or the group and its message number.
func (m *memoryStore) source(ctx context.Context, c memoryCaller) string {
	if c.roomID != "" {
		var name string
		var seq int64
		m.r.read(func(st *teamState) {
			room := st.room(c.roomID)
			name = str(room["name"])
			seq, _ = integer(room["seq"])
		})
		if name == "" {
			return "group ?"
		}
		return fmt.Sprintf("group %q #%d", name, seq)
	}
	number := 1
	m.r.read(func(st *teamState) {
		if bot, _, ok := st.threadOf(c.sessionID); ok {
			ids := segmentIDs(bot["segments"])
			if at := slices.Index(ids, c.sessionID); at >= 0 {
				number = at + 1
			} else {
				number = len(ids) + 1
			}
		}
	})
	events, err := m.r.db.Read(ctx, c.sessionID, 0)
	if err == nil {
		for i := len(events) - 1; i >= 0; i-- {
			if events[i].Type == session.TypeUserMessage {
				return fmt.Sprintf("part %d #%d", number, events[i].Seq)
			}
		}
	}
	return fmt.Sprintf("part %d %s", number, m.r.cfg.Now().Format("01-02 15:04"))
}

// remember saves one entry, or replaces one (core/memory.js remember).
func (m *memoryStore) remember(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	var args memoryArgs
	_ = json.Unmarshal(call.Arguments, &args)
	c, scope, label, err := m.writeContext(call.SessionID, args.Scope)
	if err != nil {
		return agent.ToolResult{}, err
	}
	text := memory.CleanEntry(args.Text)
	if text == "" {
		return agent.ToolResult{}, memoryError(memory.CodeEmpty, "Write the entry to save.")
	}
	if problem := m.entryProblem(text); problem != "" {
		return agent.ToolResult{}, memoryError(memory.CodeRefused, problem)
	}
	if memory.WorkStatus(text) {
		return agent.ToolResult{}, memoryError(memory.CodeRefused, "Keep task updates on the work board with work_progress or work_submit. Use work_context with history to find past results. Save lasting decisions separately.")
	}
	topic, problem := topicArg(args.Topic)
	if problem != "" {
		return agent.ToolResult{}, memoryError(memory.CodeRefused, problem)
	}
	meta := []memory.Pair{{Key: "source", Value: m.source(ctx, c)}}
	if scope.Kind != "bot" || scope.ID != c.botID {
		meta = append(meta, memory.Pair{Key: "by", Value: c.botName})
	}
	meta = append(meta, memory.Pair{Key: "added", Value: m.lib.Today()})
	if day := memory.CleanDay(args.Until); day != "" {
		meta = append(meta, memory.Pair{Key: "until", Value: day})
	}
	if args.Pin {
		meta = append(meta, memory.Pair{Key: "pinned", Value: "user"})
	}
	actor := memory.Actor{ID: c.botID, Name: c.botName, Session: call.SessionID}
	change := memory.Change{Scope: scope, Topic: topic, Text: text, Meta: meta, Actor: actor, Label: label, Check: m.writable(scope, actor)}
	var result memory.Result
	if replace := strings.TrimSpace(args.Replace); replace == "" {
		if scope.Kind == "team" && !args.Always && topic == "" {
			change.Topic = memory.TeamShared
		} else if scope.Kind == "team" && args.Always {
			change.Topic = ""
		}
		result, err = m.add(ctx, change)
	} else {
		change.Match = replace
		change.TopicOnly = scope.Kind == "team" && !args.Always
		result, err = m.lib.Replace(change)
	}
	if err != nil {
		return agent.ToolResult{}, writeFailure(err)
	}
	if !result.Changed {
		return agent.TextResult(result.Message), nil
	}
	op := "add"
	if args.Replace != "" {
		op = "replace"
	}
	m.noteNews(scope, actor, op, result.Line)
	shows := "Your other conversations see it at their next step"
	switch scope.Kind {
	case "section":
		shows = "Bots in this section see it on their next request"
	case "group":
		shows = "The other members see it at their next step in this group"
	}
	return agent.TextResult(result.Message + " " + shows + "; recall finds it now."), nil
}

// forget removes one whole entry.
func (m *memoryStore) forget(_ context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	var args memoryArgs
	_ = json.Unmarshal(call.Arguments, &args)
	c, scope, label, err := m.writeContext(call.SessionID, args.Scope)
	if err != nil {
		return agent.ToolResult{}, err
	}
	topic, problem := topicArg(args.Topic)
	if problem != "" {
		return agent.ToolResult{}, memoryError(memory.CodeRefused, problem)
	}
	actor := memory.Actor{ID: c.botID, Name: c.botName, Session: call.SessionID}
	result, err := m.lib.Remove(memory.Change{Scope: scope, Topic: topic, Match: args.Entry, Actor: actor, Label: label, Check: m.writable(scope, actor)})
	if err != nil {
		return agent.ToolResult{}, writeFailure(err)
	}
	m.noteNews(scope, actor, "remove", result.Line)
	return agent.TextResult(result.Message), nil
}

// readScopes are the scopes a caller reads: by default its own, its group's when
// it speaks in one, its section's, and the team's.
func (m *memoryStore) readScopes(raw string, c memoryCaller) ([]memory.Scope, string) {
	roomID := ""
	m.r.read(func(st *teamState) {
		if slices.Contains(strs(st.room(c.roomID)["members"]), c.botID) {
			roomID = c.roomID
		}
	})
	scope, problem := m.namedScope(raw, c.botID, roomID)
	if problem != "" {
		return nil, problem
	}
	if scope.IsZero() {
		scopes := []memory.Scope{memory.Bot(c.botID)}
		if roomID != "" {
			scopes = append(scopes, memory.Group(roomID))
		}
		var section string
		m.r.read(func(st *teamState) { section = str(sectionOfBot(st, c.botID)["id"]) })
		if section != "" {
			scopes = append(scopes, memory.Section(section))
		}
		return append(scopes, memory.Team()), ""
	}
	if scope.Kind == "bot" && scope.ID != c.botID {
		var private bool
		m.r.read(func(st *teamState) { private = yes(st.bot(scope.ID)["private"]) })
		if private {
			return nil, "That Bot is private. Ask the user to share what you need."
		}
	}
	return []memory.Scope{scope}, ""
}

func (m *memoryStore) tagOf(scope memory.Scope, botID string) string {
	if scope.Kind != "bot" {
		return scope.Kind
	}
	if scope.ID == botID {
		return "yours"
	}
	var name string
	m.r.read(func(st *teamState) { name = str(st.bot(scope.ID)["name"]) })
	if name == "" {
		return "?"
	}
	return name
}

func capitalize(text string) string {
	if text == "" {
		return text
	}
	r := []rune(text)
	return strings.ToUpper(string(r[0])) + string(r[1:])
}

// recall lists, searches, or reads a topic of the memory the caller reads.
func (m *memoryStore) recall(_ context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	var args memoryArgs
	_ = json.Unmarshal(call.Arguments, &args)
	c, ok := m.caller(call.SessionID)
	if !ok {
		return agent.TextResult("Only Bots on the team keep a memory."), nil
	}
	policy := m.policy(call.SessionID)
	if policy.bot == "" || policy.off {
		return agent.TextResult("Godbot memory is off."), nil
	}
	scopes, problem := m.readScopes(args.Scope, c)
	if policy.shared {
		allowed := policy.scopes()
		scopes = slices.DeleteFunc(scopes, func(s memory.Scope) bool { return !slices.Contains(allowed, s) })
	}
	if len(scopes) == 0 && problem == "" {
		return agent.TextResult("This memory is unavailable for this task."), nil
	}
	if problem != "" {
		return agent.TextResult(problem), nil
	}
	type loaded struct {
		scope      memory.Scope
		tag, label string
		files      []memory.File
	}
	var all []loaded
	err := m.lib.Settled(func() error {
		for _, scope := range scopes {
			if scope.Kind == "section" {
				var current string
				m.r.read(func(st *teamState) { current = str(sectionOfBot(st, c.botID)["id"]) })
				if current != scope.ID {
					return refused("This Bot no longer belongs to that section.")
				}
			}
			files, err := m.lib.Load(scope)
			if err != nil {
				return err
			}
			for i := range files {
				f := &files[i]
				f.Entries = slices.DeleteFunc(f.Entries, func(e memory.Entry) bool { return memory.IsExpired(e, m.lib.Today()) })
			}
			all = append(all, loaded{scope, m.tagOf(scope, c.botID), m.labelOf(scope, c.botID), files})
		}
		return nil
	})
	if err != nil {
		return agent.TextResult(err.Error()), nil
	}
	if strings.TrimSpace(args.Topic) != "" {
		topic := memory.CleanTopic(args.Topic)
		var known []string
		for _, l := range all {
			for _, f := range l.files {
				if f.Topic != "" && f.Topic == topic {
					var active []string
					for _, e := range f.Entries {
						active = append(active, memory.FormatEntry(e.Text, e.Pairs()))
					}
					content := strings.Join(active, "\n")
					if content == "" {
						content = "(empty)"
					}
					return agent.TextResult(fmt.Sprintf("Topic [[%s]] in %s (%s):\n%s", topic, l.label, m.lib.SizeNote(f, l.scope), content)), nil
				}
				if f.Topic != "" {
					known = append(known, fmt.Sprintf("[[%s]] (%s)", f.Topic, l.tag))
				}
			}
		}
		list := strings.Join(known, ", ")
		if list == "" {
			list = "none yet"
		}
		return agent.TextResult(fmt.Sprintf("No topic [[%s]] there. Topics: %s.", clip(args.Topic, 60), list)), nil
	}
	where := func(tag string, f *memory.File) string {
		if f.Topic == "" {
			return tag + " · " + memory.Main
		}
		return tag + " · [[" + f.Topic + "]]"
	}
	query := clip(strings.TrimSpace(args.Query), 120)
	if query == "" {
		var blocks []string
		for _, l := range all {
			main := l.files[0]
			head := fmt.Sprintf("%s: %s has %d entries (%s)", capitalize(l.label), memory.Main, len(main.Entries), m.lib.SizeNote(main, l.scope))
			if len(l.files) > 1 {
				var topics []string
				for _, f := range l.files[1:] {
					topics = append(topics, fmt.Sprintf("[[%s]] (%d)", f.Topic, len(f.Entries)))
				}
				head += "; topics " + strings.Join(topics, ", ") + "."
			} else {
				head += "; no topics."
			}
			block := []string{head}
			for _, e := range main.Entries {
				block = append(block, "["+where(l.tag, &main)+"] "+strings.TrimPrefix(memory.FormatEntry(e.Text, e.Pairs()), "- "))
			}
			blocks = append(blocks, strings.Join(block, "\n"))
		}
		return agent.TextResult(strings.Join(blocks, "\n\n")), nil
	}
	terms := recallTerms(query)
	type hit struct {
		entry memory.Located
		tag   string
		count int
	}
	var scored []hit
	var located []memory.Located
	for _, l := range all {
		for _, e := range memory.All(l.files) {
			hay := memory.Squash(e.Text + " " + e.File.Topic)
			count := 0
			for _, term := range terms {
				if strings.Contains(hay, term) {
					count++
				}
			}
			if count > 0 {
				scored = append(scored, hit{e, l.tag, count})
				located = append(located, e)
			}
		}
	}
	var every []hit
	for _, h := range scored {
		if h.count == len(terms) {
			every = append(every, h)
		}
	}
	scores := map[string]float64{}
	for _, ranked := range memory.Rank(located, query) {
		scores[ranked.Entry.File.Path+"\x00"+fmt.Sprint(ranked.Entry.Line)] = ranked.Score
	}
	hits := scored
	if len(every) > 0 {
		hits = every
	}
	slices.SortStableFunc(hits, func(a, b hit) int {
		if a.count != b.count {
			return b.count - a.count
		}
		sa := scores[a.entry.File.Path+"\x00"+fmt.Sprint(a.entry.Line)]
		sb := scores[b.entry.File.Path+"\x00"+fmt.Sprint(b.entry.Line)]
		switch {
		case sa > sb:
			return -1
		case sa < sb:
			return 1
		}
		return 0
	})
	if len(hits) > recallMax {
		hits = hits[:recallMax]
	}
	var names []string
	for _, l := range all {
		names = append(names, l.label)
	}
	labels := strings.Join(names, " and ")
	if len(names) > 2 {
		labels = strings.Join(names[:len(names)-1], ", ") + ", and " + names[len(names)-1]
	}
	if len(hits) == 0 {
		return agent.TextResult(fmt.Sprintf("Nothing in %s mentions %q. read_own_chat searches what was said.", labels, query)), nil
	}
	lead := fmt.Sprintf("Entries with %q in %s:", query, labels)
	if len(every) == 0 {
		lead = fmt.Sprintf("No entry has all of %q; entries with the most of these words:", query)
	}
	lines := []string{lead}
	for _, h := range hits {
		lines = append(lines, "["+where(h.tag, h.entry.File)+"] "+strings.TrimPrefix(memory.FormatEntry(h.entry.Text, h.entry.Pairs()), "- "))
	}
	return agent.TextResult(strings.Join(lines, "\n")), nil
}

var hanChars = regexp.MustCompile(`[\x{4e00}-\x{9fff}]`)
var latinParts = regexp.MustCompile(`[a-z0-9]+`)
var hanRuns = regexp.MustCompile(`[\x{4e00}-\x{9fff}]{2,}`)

// recallTerms are a query's words, each counted once (at most six), with a Han
// run's character pairs and a mixed word's Latin parts.
func recallTerms(query string) []string {
	var words []string
	for _, w := range strings.Split(memory.Squash(query), " ") {
		if w != "" && !slices.Contains(words, w) {
			words = append(words, w)
		}
	}
	if len(words) > 6 {
		words = words[:6]
	}
	var terms []string
	add := func(t string) {
		if !slices.Contains(terms, t) {
			terms = append(terms, t)
		}
	}
	for _, w := range words {
		add(w)
		if !hanChars.MatchString(w) {
			continue
		}
		for _, part := range latinParts.FindAllString(w, -1) {
			add(part)
		}
		for _, run := range hanRuns.FindAllString(w, -1) {
			r := []rune(run)
			for i := 0; i+1 < len(r); i++ {
				add(string(r[i : i+2]))
			}
		}
	}
	return terms
}

// --- the memory panel -----------------------------------------------------------------

// memoryPanel is what a panel is about: a Bot, a group chat or a section.
type memoryPanel struct {
	id, name string
	kind     string // bot, group, section
	scopes   map[string]memory.Scope
	tags     []string // in display order
}

func (m *memoryStore) panelOf(body map[string]any) (memoryPanel, error) {
	var p memoryPanel
	var err error
	m.r.read(func(st *teamState) {
		switch {
		case body["sectionId"] != nil:
			section := sectionByID(st, str(body["sectionId"]))
			if section == nil {
				err = refused("Unknown section")
				return
			}
			p = memoryPanel{id: str(section["id"]), name: str(section["name"]), kind: "section",
				scopes: map[string]memory.Scope{"section": memory.Section(str(section["id"]))}, tags: []string{"section"}}
		case body["roomId"] != nil:
			room := st.room(str(body["roomId"]))
			if room == nil {
				err = refused("Unknown group chat")
				return
			}
			p = memoryPanel{id: str(room["id"]), name: str(room["name"]), kind: "group",
				scopes: map[string]memory.Scope{"group": memory.Group(str(room["id"]))}, tags: []string{"group"}}
		default:
			bot := st.bot(str(body["botId"]))
			if bot == nil {
				err = refused("Unknown Bot")
				return
			}
			p = memoryPanel{id: str(bot["id"]), name: str(bot["name"]), kind: "bot",
				scopes: map[string]memory.Scope{"own": memory.Bot(str(bot["id"])), "team": memory.Team()}, tags: []string{"own", "team"}}
		}
	})
	return p, err
}

func (p memoryPanel) body() map[string]any {
	switch p.kind {
	case "section":
		return map[string]any{"sectionId": p.id}
	case "group":
		return map[string]any{"roomId": p.id}
	}
	return map[string]any{"botId": p.id}
}

func (p memoryPanel) home() string {
	switch p.kind {
	case "section":
		return "section"
	case "group":
		return "group"
	}
	return "own"
}

// scope is the panel's scope a request names, else its home.
func (p memoryPanel) scope(tag any) (memory.Scope, error) {
	if p.kind == "section" && tag != nil && str(tag) != "section" {
		return memory.Scope{}, refused("Unknown memory scope")
	}
	if scope, ok := p.scopes[str(tag)]; ok {
		return scope, nil
	}
	return p.scopes[p.home()], nil
}

func (p memoryPanel) label(scope memory.Scope) string {
	switch {
	case p.kind == "section":
		return "the Bot section memory"
	case scope.Kind == "team":
		return "the team memory"
	case p.kind == "group":
		return "the group memory"
	}
	return p.name + "'s memory"
}

func optionalTopic(value any) string {
	if value == nil {
		return ""
	}
	return memory.CleanTopic(str(value))
}

func (m *memoryStore) panelEntries(files []memory.File, tag string) []any {
	today := m.lib.Today()
	var out []any
	for _, e := range memory.All(files) {
		var topic any
		if e.File.Topic != "" {
			topic = e.File.Topic
		}
		value := func(key string) any {
			if v, ok := e.Meta[key]; ok {
				return v
			}
			return nil
		}
		out = append(out, map[string]any{"scope": tag, "topic": topic, "text": e.Text, "id": memory.EntryID(e.Entry),
			"added": value("added"), "by": value("by"), "source": value("source"), "until": value("until"),
			"protected": e.Meta["restored"] != "", "pinned": memory.IsPinned(e.Entry), "expired": memory.IsExpired(e.Entry, today)})
	}
	if out == nil {
		out = []any{}
	}
	return out
}

func linesFor(files []memory.File) []string {
	out := []string{}
	for _, e := range memory.All(files) {
		prefix := "- "
		if e.File.Topic != "" {
			prefix += "[[" + e.File.Topic + "]] "
		}
		out = append(out, prefix+e.Text)
	}
	return out
}

// view is memory.js memoryView.
func (m *memoryStore) view(body map[string]any) (map[string]any, error) {
	p, err := m.panelOf(body)
	if err != nil {
		return nil, err
	}
	loaded := map[string][]memory.File{}
	err = m.lib.Settled(func() error {
		for _, tag := range p.tags {
			files, err := m.lib.Load(p.scopes[tag])
			if err != nil {
				return err
			}
			loaded[tag] = files
		}
		return nil
	})
	if err != nil {
		return nil, err
	}
	entries := []any{}
	sizes := map[string]any{}
	for _, tag := range p.tags {
		entries = append(entries, m.panelEntries(loaded[tag], tag)...)
		sizes[tag] = memory.BodySize(loaded[tag][0])
	}
	out := p.body()
	if p.kind == "bot" {
		out["context"] = m.panelContext(p.id)
	}
	out["entries"] = entries
	out["sizes"] = sizes
	if p.kind == "section" {
		out["limits"] = map[string]any{"section": m.lib.MainLimit(p.scopes["section"]), "entry": memory.Limits["entry"]}
		return out, nil
	}
	limits := map[string]any{}
	for k, v := range memory.Limits {
		limits[k] = v
	}
	keys := map[string]any{}
	for _, tag := range p.tags {
		limits[tag] = m.lib.MainLimit(p.scopes[tag])
		keys[tag] = p.scopes[tag].Key()
	}
	language := m.r.uiLanguage()
	input := []any{language}
	for _, tag := range p.tags {
		input = append(input, linesFor(loaded[tag]))
	}
	digest := sha256.Sum256([]byte(jsStringify(input)))
	hash := hex.EncodeToString(digest[:])
	var summary any
	fresh := len(entries) == 0
	if saved, err := os.ReadFile(filepath.Join(m.root(), "summaries", memory.SafeID(p.id)+".json")); err == nil {
		var memo struct {
			Hash string `json:"hash"`
			Text string `json:"text"`
			At   any    `json:"at"`
		}
		if json.Unmarshal(saved, &memo) == nil && memo.Hash != "" && memo.Text != "" {
			if len(entries) > 0 {
				summary = map[string]any{"text": memo.Text, "at": memo.At}
			}
			fresh = fresh || memo.Hash == hash
		}
	}
	var places []any
	m.r.read(func(st *teamState) {
		for _, bot := range st.all("bots") {
			places = append(places, map[string]any{"key": "bot:" + str(bot["id"]), "kind": "bot", "name": bot["name"]})
		}
		for _, room := range st.all("rooms") {
			places = append(places, map[string]any{"key": "group:" + str(room["id"]), "kind": "group", "name": room["name"]})
		}
	})
	if places == nil {
		places = []any{}
	}
	out["limits"], out["summary"], out["fresh"] = limits, summary, fresh
	out["tidy"], out["keys"], out["places"] = m.tidyView(p), keys, places
	out["summarizing"], out["error"] = m.summaryState(p, loaded, language, hash, body["regenerate"] == true, body["summarize"] == true && !fresh, len(entries) > 0)
	return out, nil
}

// tidyView is the latest tidy of the panel's scopes (memory-tidy.js tidyView).
func (m *memoryStore) tidyView(p memoryPanel) any {
	var latest map[string]any
	for _, tag := range p.tags {
		data, err := os.ReadFile(filepath.Join(m.lib.Dir(p.scopes[tag]), "tidied.json"))
		if err != nil {
			continue
		}
		var done map[string]any
		if json.Unmarshal(data, &done) != nil || done["batch"] == nil {
			continue
		}
		if latest != nil && str(done["time"]) <= str(latest["at"]) {
			continue
		}
		latest = map[string]any{"scope": tag, "at": done["time"], "batch": done["batch"], "merged": done["merged"],
			"moved": done["moved"], "retired": done["retired"], "items": fallbackOf(done["items"], []any{})}
	}
	if latest == nil {
		return nil
	}
	return latest
}

func fallbackOf(value, fallback any) any {
	if value == nil {
		return fallback
	}
	return value
}

// userEntry is the user's own words for one entry: the same checks as the tools.
func (m *memoryStore) userEntry(raw any) (string, error) {
	text := memory.CleanEntry(str(raw))
	if problem := m.entryProblem(text); problem != "" {
		return "", invalid(problem)
	}
	return text, nil
}

func (m *memoryStore) panelMeta() []memory.Pair {
	return []memory.Pair{{Key: "source", Value: "memory panel"}, {Key: "by", Value: "user"}, {Key: "added", Value: m.lib.Today()}}
}

// endpoint serves the memory panel's endpoints.
func (m *memoryStore) endpoint(ctx context.Context, endpoint string, body map[string]any) (any, error) {
	if endpoint == "memory-view" {
		return m.view(body)
	}
	p, err := m.panelOf(body)
	if err != nil {
		return nil, err
	}
	user := memory.User
	switch endpoint {
	case "memory-forget":
		scope, err := p.scope(body["scope"])
		if err != nil {
			return nil, err
		}
		if _, err := m.lib.Remove(memory.Change{Scope: scope, Topic: optionalTopic(body["topic"]), Match: str(body["text"]), Actor: user,
			Label: p.label(scope), Check: m.writable(scope, user)}); err != nil {
			return nil, err
		}
	case "memory-edit":
		scope, err := p.scope(body["scope"])
		if err != nil {
			return nil, err
		}
		text, err := m.userEntry(body["next"])
		if err != nil {
			return nil, err
		}
		if _, err := m.lib.Replace(memory.Change{Scope: scope, Topic: optionalTopic(body["topic"]), Match: str(body["text"]), Text: text,
			Meta: m.panelMeta(), Actor: user, Label: p.label(scope), Check: m.writable(scope, user)}); err != nil {
			return nil, err
		}
	case "memory-add":
		scope, err := p.scope(body["scope"])
		if err != nil {
			return nil, err
		}
		text, err := m.userEntry(body["text"])
		if err != nil {
			return nil, err
		}
		if _, err := m.add(ctx, memory.Change{Scope: scope, Topic: optionalTopic(body["topic"]), Text: text,
			Meta: m.panelMeta(), Actor: user, Label: p.label(scope), Check: m.writable(scope, user)}); err != nil {
			return nil, err
		}
	default:
		if p.kind == "section" {
			return nil, refused("This operation is unavailable for section memory")
		}
		if endpoint == "memory-ask" {
			return m.askPanel(ctx, p, str(body["text"]))
		}
		if err := m.panelChange(p, endpoint, body); err != nil {
			return nil, err
		}
	}
	return m.view(p.body())
}

func (m *memoryStore) panelChange(p memoryPanel, endpoint string, body map[string]any) error {
	user := memory.User
	switch endpoint {
	case "memory-pin":
		scope, _ := p.scope(body["scope"])
		return m.lib.Pin(memory.Change{Scope: scope, Topic: optionalTopic(body["topic"]), Match: str(body["text"]), Actor: user,
			Label: p.label(scope), Check: m.writable(scope, user)}, body["pin"] == true)
	case "memory-layer":
		scope, ok := p.scopes["team"]
		if !ok {
			return refused("Only team entries have a place to move to")
		}
		return m.lib.Layer(memory.Change{Scope: scope, Topic: optionalTopic(body["topic"]), Match: str(body["text"]), Actor: user,
			Label: p.label(scope), Check: m.writable(scope, user)}, body["always"] == true)
	case "memory-move":
		from, ok := p.scopes[str(body["scope"])]
		if !ok {
			from = p.scopes[p.home()]
		}
		to, ok := memory.ParseKey(str(body["to"]))
		if !ok {
			return refused("Choose where to move the entry")
		}
		return m.lib.Move(memory.Change{Scope: from, Topic: str(body["topic"]), Text: str(body["text"]), Actor: user,
			Label: p.label(from), Check: m.writable(from, user)}, to, m.labelOf(to, ""), m.writable(to, user))
	case "memory-history":
		return nil
	case "memory-restore":
		var scopes []memory.Scope
		for _, tag := range p.tags {
			scopes = append(scopes, p.scopes[tag])
		}
		return m.lib.Restore(scopes, str(body["id"]), func(scope memory.Scope) string { return m.labelOf(scope, "") }, m.entryProblem,
			func(scope memory.Scope) error { return m.writable(scope, user)() })
	case "memory-tidy-undo":
		scope, ok := p.scopes[str(body["scope"])]
		if !ok {
			return refused("Unknown memory scope")
		}
		return m.lib.UndoTidy(scope, str(body["batch"]), m.writable(scope, user))
	}
	return refused("Unknown memory operation.")
}

// history is memory-history: the changes newest first.
func (m *memoryStore) history50(body map[string]any) (any, error) {
	p, err := m.panelOf(body)
	if err != nil {
		return nil, err
	}
	var scopes []memory.Scope
	for _, tag := range p.tags {
		scopes = append(scopes, p.scopes[tag])
	}
	rows, more, err := m.lib.History(scopes, str(body["before"]))
	if err != nil {
		return nil, err
	}
	var next any
	if more != "" {
		next = more
	}
	return map[string]any{"rows": rows, "more": next}, nil
}

// panelReply maps a memory error to the team channel's codes.
func panelReply(value any, err error) (any, error) {
	if err == nil {
		return value, nil
	}
	var r refusal
	if errors.As(err, &r) {
		return nil, err
	}
	if code := memory.CodeOf(err); code != "" {
		return nil, refused(err.Error())
	}
	return nil, refused(err.Error())
}
