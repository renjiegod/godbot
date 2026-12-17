package host

import (
	"context"
	"encoding/json"
	"errors"
	"maps"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/turns"
)

type conversationFork struct {
	mode, route, cwd, nativeID string
	source, record             object
	lastSeq                    int64
}

func forkSource(st *teamState, botID, part string) (object, error) {
	bot := st.bot(botID)
	owner := st.idx.owners[part]
	if bot == nil || currentPart(bot) != part || owner.BotID != botID || owner.Kind != turns.PrivateChat || routingConfigOf(bot).Mode == "auto" {
		return nil, refused("请选择固定引擎的当前 Bot 私聊。")
	}
	record := obj(obj(obj(st.fields["localAgents"])["sessions"])[part])
	route, _ := splitRef(firstString(bot["model"], bot["appliedModel"]))
	if record == nil || route != str(record["route"]) || sandboxBound(bot) || sandboxBound(record) || record["claudeFork"] != nil || firstString(record["cliSessionId"], record["nativeId"]) == "" {
		return nil, refused("此会话没有可确认的本机原生绑定。")
	}
	switch route {
	case "local-codex-cli", "local-claude-code", "local-antigravity", cli.OpenCodeRoute:
	default:
		return nil, refused("此引擎暂不支持会话分叉。")
	}
	return maps.Clone(record), nil
}

// The source never changes identity. No client-supplied native IDs, file paths,
// tools or authorizations enter the new private conversation.
func (r *Runtime) forkConversation(ctx context.Context, botID, part, mode string) (object, error) {
	if botID == "" || part == "" || (mode != "native" && mode != "text") {
		return nil, invalid("请选择会话和分叉方式。")
	}
	if r.terminals == nil || r.local == nil || (teamView{r}).ReadOnly() {
		return nil, refused("此宿主不支持分叉。")
	}
	var f conversationFork
	var err error
	r.read(func(st *teamState) { f.source, err = forkSource(st, botID, part) })
	if err != nil {
		return nil, err
	}
	f.mode = mode
	f.route = str(f.source["route"])
	f.nativeID = firstString(f.source["cliSessionId"], f.source["nativeId"])
	f.cwd = str(f.source["cwd"])
	work, err := realDir(r.cwdFor(part))
	dir, err2 := realDir(f.cwd)
	if err != nil || err2 != nil || work != dir {
		return nil, refused("工作目录已经更改，无法分叉该原生会话。")
	}
	claim, err := r.terminals.reserve(part)
	if err != nil {
		return nil, err
	}
	defer r.terminals.releaseClaim(part, claim)
	if err := r.forkIdle(ctx, part); err != nil {
		return nil, err
	}
	log, err := r.db.Read(ctx, part, 0)
	if err != nil {
		return nil, err
	}
	if len(log) == 0 {
		return nil, refused("会话没有可复制的消息。")
	}
	f.lastSeq = log[len(log)-1].Seq
	drafts, last, err := r.forkDrafts(log, mode)
	if err != nil {
		return nil, err
	}
	if mode == "native" {
		def, ok := cli.Lookup(f.route, nil)
		if !ok {
			return nil, cli.ErrForkUnavailable
		}
		e, err := cli.NewEngine(def, r.local.launch())
		if err != nil {
			return nil, err
		}
		defer e.Close(context.Background())
		forkCtx, cancel := context.WithTimeout(ctx, 30*time.Second)
		defer cancel()
		child, err := e.ForkHistory(forkCtx, f.nativeID, f.cwd)
		if err != nil {
			if errors.Is(err, cli.ErrForkUnavailable) {
				return nil, refused("引擎无法确认此会话的原生分叉。可选择仅复制近期文字。")
			}
			return nil, refused("未确认原生分叉结果，已保留原会话。请检查引擎状态。")
		}
		f.record = object{"route": f.route, "cliSessionId": child.NativeID, "cwd": f.cwd, "handedId": last}
		for _, field := range []string{"contextKey", "model", "effort", "acpOptions", "preset", "promptHash"} {
			if v := f.source[field]; v != nil {
				f.record[field] = v
			}
		}
		if child.Claude != nil {
			f.record["claudeFork"] = object{"from": child.Claude.From, "at": child.Claude.At}
		}
	}
	if err := r.forkIdle(ctx, part); err != nil {
		return nil, err
	}
	p := parts{r}
	fresh, err := p.Create(ctx, placeOfBot(botID), botID)
	if err != nil {
		return nil, err
	}
	if _, err = r.db.Append(ctx, fresh, drafts...); err == nil {
		err = p.openWithFork(ctx, botID, part, fresh, &f)
	}
	if err != nil {
		_ = p.Archive(context.WithoutCancel(ctx), fresh)
		return nil, err
	}
	return object{"sessionId": fresh, "sourceSessionId": part, "mode": mode}, nil
}
func (r *Runtime) forkIdle(ctx context.Context, id string) error {
	if r.engine.BackgroundWork(id) || r.terminals.idle(ctx, id) != nil {
		return refused("请等当前回合、后台任务和待答问题结束后再分叉。")
	}
	state, err := r.db.LastTurn(ctx, id)
	if err != nil {
		return err
	}
	if state.Open {
		return refused("会话仍有未结束的回合。")
	}
	return nil
}

func (f *conversationFork) bind(st *teamState, botID, part, fresh string) error {
	record, err := forkSource(st, botID, part)
	if err != nil {
		return err
	}
	if string(mustJSON(record)) != string(mustJSON(f.source)) {
		return errNotCurrent
	}
	if f.record != nil {
		sessions := obj(obj(st.fields["localAgents"])["sessions"])
		for _, raw := range sessions {
			other := obj(raw)
			if str(other["route"]) == f.route && firstString(other["cliSessionId"], other["nativeId"]) == str(f.record["cliSessionId"]) {
				return refused("分叉目标已被其他会话使用。")
			}
		}
		sessions[fresh] = f.record
		st.touch("localAgents")
	}
	return nil
}

func (f *conversationFork) start(ctx context.Context, part, fresh string, now int64) func(*store.WriteTx) error {
	return func(tx *store.WriteTx) error {
		var tail int64
		if err := tx.SessionTx().QueryRowContext(ctx, "SELECT max(seq) FROM session_events WHERE session_id=?", part).Scan(&tail); err != nil {
			return err
		}
		if tail != f.lastSeq {
			return errNotCurrent
		}
		return tx.PutRecord(store.ConversationStarts, fresh, mustJSON(object{"time": now, "opening": false, "forkSource": part, "forkMode": f.mode, "sourceSeq": tail}))
	}
}

// Copy a bounded, displayable text prefix. Never replay a claim, command,
// tool result, memory snapshot, attachment reference or a queued input.
func (r *Runtime) forkDrafts(log []session.Event, mode string) ([]session.Draft, string, error) {
	transcript, err := session.Transcript(log)
	if err != nil {
		return nil, "", err
	}
	var groups [][]llm.Message
	var group []llm.Message
	for _, ev := range transcript {
		switch ev.Type {
		case session.TypeTurnStart:
			group = nil
		case session.TypeUserMessage:
			var m llm.Message
			if json.Unmarshal(ev.Data, &m) != nil || m.Role != llm.RoleUser {
				continue
			}
			src := decodeSourceOf(m)
			if src.Kind != turns.KindUser || src.Handoff || src.Resumed {
				continue
			}
			if text := strings.TrimSpace(boardMessageText(m)); text != "" {
				group = append(group, llm.Message{ID: r.cfg.NewID(), Role: llm.RoleUser, Content: []llm.Block{llm.Text(text)}, Source: mustJSON(object{"kind": "user", "forked": true, "forkMode": mode})})
			}
		case session.TypeAssistantMessage:
			var row struct{ Message llm.Message }
			if len(group) > 0 && json.Unmarshal(ev.Data, &row) == nil && row.Message.Role == llm.RoleAssistant {
				if text := strings.TrimSpace(boardMessageText(row.Message)); text != "" {
					group = append(group, llm.Message{ID: r.cfg.NewID(), Role: llm.RoleAssistant, Content: []llm.Block{llm.Text(text)}})
				}
			}
		case session.TypeTurnEnd:
			if len(group) > 0 {
				groups = append(groups, group)
			}
			group = nil
		}
	}
	if len(groups) == 0 {
		return nil, "", refused("没有已结束的用户对话可供分叉。")
	}
	start, count, remaining := len(groups), 0, cli.ReplayBytes
	for start > 0 && count < cli.ReplayMessages {
		g := groups[start-1]
		size := 0
		for _, m := range g {
			size += len(m.Content[0].Text)
		}
		if size > remaining || count+len(g) > cli.ReplayMessages {
			break
		}
		start--
		count += len(g)
		remaining -= size
	}
	if start == len(groups) {
		// Even a long final answer can be branched. Keep the initiating input
		// and the latest messages, mark omissions and cut only at UTF-8 boundaries.
		start--
		g := groups[start]
		if len(g) > cli.ReplayMessages {
			g = append(g[:1:1], g[len(g)-cli.ReplayMessages+1:]...)
			g[0].Content[0].Text += "\n[…]"
		}
		share := cli.ReplayBytes / len(g)
		for i, m := range g {
			text := m.Content[0].Text
			if len(text) > share {
				g[i].Content[0].Text = strings.ToValidUTF8(text[:share-8], "") + "\n[…]"
			}
		}
		groups[start] = g
	}
	var out []session.Draft
	var last string
	for i, g := range groups[start:] {
		turn := i + 1
		out = append(out, session.Draft{Type: session.TypeTurnStart, Data: object{"turn": turn, "forked": true}})
		for _, m := range g {
			d := session.Draft{Type: session.TypeUserMessage, SurfaceOp: session.Append, Data: m}
			if m.Role == llm.RoleAssistant {
				d.Type = session.TypeAssistantMessage
				d.Data = object{"turn": turn, "message": m}
			}
			out = append(out, d)
			last = m.ID
		}
		out = append(out, session.Draft{Type: session.TypeTurnEnd, Data: object{"turn": turn, "reason": object{"kind": "completed"}, "forked": true}})
	}
	return out, last, nil
}
