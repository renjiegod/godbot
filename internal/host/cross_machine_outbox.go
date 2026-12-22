package host

//lint:file-ignore ST1005 cross-machine Bot errors are shown as full sentences in tool results

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"slices"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/transfers"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/workbench"
	"github.com/renjiegod/godbot/pkg/linkproto"
)

const (
	remotePending    = "crossMachineBotPending"
	remoteReceipts   = "crossMachineBotReceipts"
	remoteWorkPrefix = "cross-machine-out/"
)

type remoteJob struct {
	ID                  string                 `json:"id"`
	Digest              string                 `json:"digest"`
	Machine             string                 `json:"machine"`
	Grant               string                 `json:"grant"`
	PeerAccountDeviceID string                 `json:"peerAccountDeviceId,omitempty"`
	AccountDeviceID     string                 `json:"accountDeviceId,omitempty"`
	Name                string                 `json:"name"`
	Target              string                 `json:"target"`
	Source              string                 `json:"source"`
	Part                string                 `json:"part"`
	Request             turns.RemoteBotRequest `json:"request"`
	UploadsReady        bool                   `json:"uploadsReady,omitempty"`
	Accepted            bool                   `json:"accepted"`
	Conversation        string                 `json:"conversation,omitempty"`
	Failures            int                    `json:"failures,omitempty"`
	After               int64                  `json:"after,omitempty"`
	Completion          *remoteCompletion      `json:"completion,omitempty"`
}

type remoteCompletion struct {
	Summary string            `json:"summary"`
	Text    string            `json:"text,omitempty"`
	Files   []session.FileRef `json:"files,omitempty"`
	Replied bool              `json:"replied,omitempty"`
}

type remoteReceipt struct {
	Digest       string              `json:"digest"`
	Text         string              `json:"text"`
	Continuation *remoteContinuation `json:"continuation,omitempty"`
}

type remoteContinuation struct {
	Conversation    string `json:"conversation"`
	Grant           string `json:"grant"`
	AccountDeviceID string `json:"accountDeviceId,omitempty"`
}

func (j remoteJob) continuation() *remoteContinuation {
	if j.Completion == nil || !j.Completion.Replied || j.Conversation == "" || j.Grant == "" {
		return nil
	}
	return &remoteContinuation{Conversation: j.Conversation, Grant: j.Grant, AccountDeviceID: j.PeerAccountDeviceID}
}

type remoteBotMail struct {
	r         *Runtime
	links     botLinks
	ctx       context.Context
	cancel    context.CancelFunc
	wake      chan struct{}
	wg        sync.WaitGroup
	mu        sync.Mutex
	active    map[string]bool
	preparing map[string]bool
}

func newRemoteBotMail(r *Runtime, links botLinks) *remoteBotMail {
	ctx, cancel := context.WithCancel(r.ctx)
	return &remoteBotMail{r: r, links: links, ctx: ctx, cancel: cancel, wake: make(chan struct{}, 1), active: map[string]bool{}, preparing: map[string]bool{}}
}

func (p *remoteBotMail) signal() {
	select {
	case p.wake <- struct{}{}:
	default:
	}
}

func (p *remoteBotMail) start() { p.wg.Go(p.run) }

func (p *remoteBotMail) close() {
	p.cancel()
	p.wg.Wait()
}

func (p *remoteBotMail) run() {
	for p.ctx.Err() == nil {
		rows, err := p.r.home.ReadRecords(p.ctx, remotePending)
		delay := time.Minute
		if err == nil && len(rows) == 0 {
			select {
			case <-p.ctx.Done():
				return
			case <-p.wake:
				continue
			}
		}
		for _, row := range rows {
			var job remoteJob
			if json.Unmarshal(row.Data, &job) != nil {
				continue
			}
			if until := time.Until(time.UnixMilli(job.After)); until > 0 {
				delay = min(delay, until)
				continue
			}
			if p.ctx.Err() != nil {
				return
			}
			_, _ = p.attempt(p.ctx, job.ID)
			delay = min(delay, 4*time.Second)
		}
		timer := time.NewTimer(delay)
		select {
		case <-p.ctx.Done():
		case <-p.wake:
		case <-timer.C:
		}
		timer.Stop()
	}
}

func (p *remoteBotMail) existing(ctx context.Context, id, digest string) (string, bool, error) {
	for _, collection := range []string{remotePending, remoteReceipts} {
		raw, ok, err := p.r.home.ReadRecord(ctx, collection, id)
		if err != nil {
			return "", false, err
		}
		if !ok {
			continue
		}
		var receipt remoteReceipt
		if err := json.Unmarshal(raw, &receipt); err != nil {
			return "", false, err
		}
		if receipt.Digest != digest {
			return "", true, errors.New("This request_id already identifies a different cross-machine message.")
		}
		if collection == remotePending {
			var job remoteJob
			if err := json.Unmarshal(raw, &job); err != nil {
				return "", true, err
			}
			return job.description(), true, nil
		}
		return receipt.Text, true, nil
	}
	return "", false, nil
}

func (j remoteJob) description() string {
	target := safeBotLabel(j.Target) + " on " + safeBotLabel(j.Name)
	if !j.Accepted {
		return "Queued on this computer for " + target + ". Remote acceptance is unconfirmed. Godbot retries under the same message ID " + j.ID + "."
	}
	end := " Its reply will return to this conversation."
	if j.Request.ReplyToUser {
		end = " Its reply will appear in the recipient's conversation."
	}
	return "Accepted by " + target + " in conversation " + j.Conversation + " (message " + j.ID + ")." + end
}

func (p *remoteBotMail) replyContinuation(ctx context.Context, call agent.ToolCall) (string, *remoteContinuation, error) {
	work, target := p.r.engine.ActiveRemoteBotReply(call.SessionID, call.Turn)
	id, ok := strings.CutPrefix(work, remoteWorkPrefix)
	if !ok || id == "" {
		return "", nil, nil
	}
	// The inbox can start processing a reply before the completed outbox job
	// has moved to receipts. Both records hold the same continuation scope.
	if raw, found, err := p.r.home.ReadRecord(ctx, remotePending, id); err != nil {
		return "", nil, err
	} else if found {
		var job remoteJob
		if err := json.Unmarshal(raw, &job); err != nil {
			return "", nil, err
		}
		return target, job.continuation(), nil
	}
	if raw, found, err := p.r.home.ReadRecord(ctx, remoteReceipts, id); err != nil {
		return "", nil, err
	} else if found {
		var receipt remoteReceipt
		if err := json.Unmarshal(raw, &receipt); err != nil {
			return "", nil, err
		}
		return target, receipt.Continuation, nil
	}
	return "", nil, nil
}

func (p *remoteBotMail) send(ctx context.Context, call agent.ToolCall, args turns.MessageBotArgs, machine, bot string) (agent.ToolResult, error) {
	owner := (teamView{p.r}).Owner(call.SessionID)
	if owner.Kind != turns.PrivateChat {
		return botMessageError(errors.New("Cross-machine messages can be sent from a bot's own conversation. Group conversations can address their members."))
	}
	origin := p.r.engine.CurrentOrigin(call.SessionID)
	if origin.ReadOnly {
		return botMessageError(errors.New("This turn is not authorized to contact another workbench."))
	}
	sender, known := (teamView{p.r}).Bot(owner.BotID)
	if !known || machine == "" || bot == "" || strings.TrimSpace(args.Message) == "" {
		return botMessageError(errors.New("Use the full bot address from list_bots and include a message."))
	}
	if args.WorkItemID != "" || args.Acceptance != "" || (args.WorkIntent != "" && args.WorkIntent != "information") {
		return botMessageError(errors.New("Work board delegation is local to each machine. Send a cross-machine message with work_intent omitted or set to information."))
	}
	if (args.ReplyTo != "" && args.ReplyTo != "me" && args.ReplyTo != "user") || (args.When != "" && args.When != "now" && args.When != "queue") || args.NewConversation && args.Conversation != "" {
		return botMessageError(errors.New("Invalid cross-machine message options."))
	}
	var continuation *remoteContinuation
	if origin.RemoteBot {
		target, scope, err := p.replyContinuation(ctx, call)
		if err != nil {
			return botMessageError(err)
		}
		if scope == nil || target != botAddress(machine, bot) {
			return botMessageError(errors.New("This turn is not authorized to contact another workbench. For an incoming request, finish with your answer and Godbot will route it automatically."))
		}
		if args.NewConversation || args.ReplyTo == "user" || args.Conversation != "" && args.Conversation != scope.Conversation {
			return botMessageError(errors.New("This reply can only continue the original cross-machine conversation."))
		}
		if len(args.Attachments) != 0 {
			return botMessageError(errors.New("Cross-machine follow-ups from a reply turn can only send text."))
		}
		args.Conversation = scope.Conversation
		continuation = scope
	}
	thread := call.SessionID
	for _, c := range (teamView{p.r}).Conversations(sender.ID) {
		if slices.Contains(c.Parts, call.SessionID) {
			thread = c.ID
			break
		}
	}
	key := strings.TrimSpace(args.RequestID)
	if len([]rune(key)) > turns.RequestNameMax {
		return botMessageError(errors.New("The message request_id is too long."))
	}
	if key != "" {
		key = "named\x00" + key
	} else if call.CallID != "" {
		key = "tool\x00" + call.SessionID + "\x00" + strconv.FormatInt(call.Turn, 10) + "\x00" + call.CallID
	} else {
		key = uuid.NewString()
	}
	id := uuid.NewSHA1(uuid.NameSpaceOID, []byte(strings.Join([]string{"godbot/remote-bot/v1", sender.ID, thread, key}, "\x00"))).String()
	p.mu.Lock()
	if p.preparing[id] {
		p.mu.Unlock()
		return agent.TextResult("A call with this request_id is already preparing delivery. Repeat the same call to check its status."), nil
	}
	p.preparing[id] = true
	p.mu.Unlock()
	defer func() {
		p.mu.Lock()
		delete(p.preparing, id)
		p.mu.Unlock()
	}()
	args.RequestID, args.To = "", botAddress(machine, bot)
	sum := sha256.Sum256(mustJSON(args))
	digest := hex.EncodeToString(sum[:])
	if info, exists, err := p.existing(ctx, id, digest); err != nil {
		return botMessageError(err)
	} else if exists {
		return agent.TextResult(info), nil
	}
	if strings.TrimSpace(args.Conversation) == bot {
		return botMessageError(errors.New("The conversation field contains the recipient's Bot ID. Omit conversation for default routing, or use the conversation ID from a delivery receipt for this Bot."))
	}
	lookup, cancel := context.WithTimeout(ctx, 8*time.Second)
	remote, target, err := p.resolveTarget(lookup, machine, bot, continuation)
	cancel()
	if err != nil {
		return botMessageError(fmt.Errorf("Could not address this bot: %w", err))
	}
	// Only the signed account directory binds a reverse destination to the
	// incoming peer. A paired host's client and server IDs are independent.
	if !args.NewConversation && args.ReplyTo != "user" && remote.AccountDeviceID != "" && p.r.relayAccount != nil {
		current := p.r.relayAccount.Session()
		peer := link.Request{AccountRealm: current.Realm(), AccountDeviceID: remote.AccountDeviceID}
		if remote.Grant == workbench.AccountBotGrant(current) && p.r.engine.HasBlockedRemoteReply(call.SessionID, peer.BotSenderID(), bot, args.Conversation) {
			return botMessageError(errors.New("This Bot has a blocked request here. Use list_pending_tasks and send your answer to its replyTarget. For unrelated work set new_conversation=true."))
		}
	}
	job := remoteJob{ID: id, Digest: digest, Machine: machine, Grant: remote.Grant, PeerAccountDeviceID: remote.AccountDeviceID, Name: remote.Name, Target: target.Name, Source: sender.ID, Part: call.SessionID,
		Request: turns.RemoteBotRequest{ID: id, BotID: bot, FromBotID: sender.ID, FromName: sender.Name, FromMachine: machineName(), Message: args.Message,
			Title: args.Title, Thread: thread, Conversation: args.Conversation, NewConversation: args.NewConversation, ReplyToUser: args.ReplyTo == "user"}}
	var sandboxed bool
	p.r.read(func(st *teamState) { sandboxed = sandboxBound(st.bot(sender.ID)) })
	var current relayaccount.Session
	if target.Attachments && remote.AccountDeviceID != "" && p.r.fileTransfers != nil && !sandboxed &&
		(!job.Request.ReplyToUser || len(args.Attachments) > 0) {
		job.AccountDeviceID = remote.AccountDeviceID
		current, err = p.fileAccount(job)
		if err != nil {
			return botMessageError(err)
		}
		job.Request.AcceptsReplyFiles = !job.Request.ReplyToUser
		if len(args.Attachments) > 0 {
			job.Request.AttachmentIDs, err = p.r.stageRemoteBotFiles(ctx, current, job.AccountDeviceID, job.Part, job.ID, "request", args.Attachments)
			if err != nil {
				return botMessageError(err)
			}
		}
	} else if len(args.Attachments) > 0 {
		return botMessageError(errRemoteFileAccount)
	}
	err = p.r.home.WriteDurable(ctx, func(tx *store.WriteTx) error {
		for _, coll := range []string{remoteReceipts, remotePending} {
			raw, exists, err := tx.Record(coll, id)
			if err != nil {
				return err
			}
			if exists {
				var saved remoteReceipt
				if json.Unmarshal(raw, &saved) != nil || saved.Digest != digest {
					return errors.New("Conflicting cross-machine request_id.")
				}
				return nil
			}
		}
		return tx.PutRecord(remotePending, id, mustJSON(job))
	})
	if err != nil {
		if len(job.Request.AttachmentIDs) > 0 {
			// If a commit result was lost, keep the files for the persisted job.
			if _, found, readErr := p.r.home.ReadRecord(p.ctx, remotePending, id); readErr == nil && !found {
				p.r.discardRemoteFiles(current, job.AccountDeviceID, job.Request.AttachmentIDs)
			}
		}
		return botMessageError(err)
	}
	defer p.signal()
	info, err := p.attempt(ctx, id)
	if err != nil {
		return botMessageError(err)
	}
	return agent.TextResult(info), nil
}

func (p *remoteBotMail) attempt(ctx context.Context, id string) (string, error) {
	p.mu.Lock()
	if p.active[id] {
		p.mu.Unlock()
		return "Message " + id + " is already being processed.", nil
	}
	p.active[id] = true
	p.mu.Unlock()
	defer func() { p.mu.Lock(); delete(p.active, id); p.mu.Unlock() }()
	raw, ok, err := p.r.home.ReadRecord(ctx, remotePending, id)
	if err != nil {
		return "", err
	}
	if !ok {
		if raw, found, err := p.r.home.ReadRecord(ctx, remoteReceipts, id); err == nil && found {
			var saved remoteReceipt
			if err := json.Unmarshal(raw, &saved); err == nil {
				return saved.Text, nil
			}
		}
		return "", errors.New("This outgoing message is no longer available.")
	}
	var job remoteJob
	if err := json.Unmarshal(raw, &job); err != nil {
		return "", err
	}
	work := remoteWorkPrefix + id
	if job.Completion != nil {
		return p.complete(&job, work)
	}
	if (teamView{p.r}).ConversationHead(job.Source, job.Part) == "" {
		p.r.engine.DropRemoteBotWork(work)
		return p.finish(&job, work, "The originating bot conversation was removed.", "")
	}
	if !job.Request.ReplyToUser && !job.Accepted {
		if err := p.r.engine.OpenRemoteBotWork(work, job.Source, job.Part, botAddress(job.Machine, job.Request.BotID)); err != nil {
			return "", err
		}
	}
	var current relayaccount.Session
	if job.AccountDeviceID != "" {
		current, err = p.fileAccount(job)
		if err != nil {
			return p.failed(&job, work, remoteFileFault(err))
		}
		if !job.Accepted && !job.UploadsReady && len(job.Request.AttachmentIDs) > 0 {
			if err := p.r.startRemoteUploads(current, job.AccountDeviceID, job.Request.AttachmentIDs); err != nil {
				return p.failed(&job, work, remoteFileFault(err))
			}
			job.UploadsReady = true
			if err := p.savePending(&job); err != nil {
				return "", err
			}
		}
	}
	action, body := "deliver", mustJSON(job.Request)
	if job.Accepted {
		action, body = "status", mustJSON(map[string]string{"id": id})
	}
	if job.AccountDeviceID != "" {
		action += "-files"
	}
	timed, cancel := context.WithTimeout(ctx, 9*time.Second)
	stop := context.AfterFunc(p.ctx, cancel)
	device := job.PeerAccountDeviceID
	if device == "" {
		device = job.AccountDeviceID
	}
	result, sendErr := p.links.CallBots(timed, workbench.BotMachine{ID: job.Machine, Grant: job.Grant, AccountDeviceID: device}, action, body)
	stop()
	cancel()
	var receipt turns.RemoteBotReceipt
	if sendErr == nil {
		if json.Unmarshal(result, &receipt) != nil || receipt.ID != id || receipt.State == "" || receipt.Conversation == "" ||
			job.Accepted && job.Conversation != receipt.Conversation {
			sendErr = errors.New("The remote workbench returned an invalid bot message receipt.")
		}
	}
	if sendErr != nil {
		return p.failed(&job, work, sendErr)
	}
	job.Accepted, job.Failures, job.Conversation = true, 0, receipt.Conversation
	if receipt.State == turns.RowStopped {
		return p.finish(&job, work, "The remote bot stopped before returning a reply.", "The remote bot stopped before returning a reply.")
	}
	if job.Request.ReplyToUser {
		return p.finish(&job, work, job.description(), "")
	}
	if receipt.State == turns.RowReplied {
		var files []session.FileRef
		if len(receipt.AttachmentIDs) > 0 {
			if !job.Request.AcceptsReplyFiles || !p.r.fileAccountCurrent(current) {
				return p.failed(&job, work, remoteFileFault(errRemoteFileAccount))
			}
			files, err = p.r.importRemoteBotFiles(ctx, current, job.AccountDeviceID, job.ID, "reply", receipt.AttachmentIDs)
			if err != nil {
				return p.failed(&job, work, remoteFileFault(err))
			}
			if !p.r.fileAccountCurrent(current) {
				return p.failed(&job, work, remoteFileFault(errRemoteFileAccount))
			}
		}
		text := receipt.Reply
		if text == "" {
			text = "The remote bot returned the attached files."
			if len(files) == 0 {
				text = "The remote bot finished without a text reply."
			}
		}
		return p.finishCompletion(&job, work, remoteCompletion{
			Summary: "The reply from " + safeBotLabel(job.Target) + " was delivered to the originating conversation.",
			Text:    text, Files: files, Replied: true,
		})
	}
	job.After = time.Now().Add(4 * time.Second).UnixMilli()
	return job.description(), p.savePending(&job)
}

func (p *remoteBotMail) fileAccount(job remoteJob) (relayaccount.Session, error) {
	if p.r.fileTransfers != nil {
		current := p.r.relayAccount.Session()
		if current.Token != "" && job.Grant == workbench.AccountBotGrant(current) {
			return current, nil
		}
	}
	return relayaccount.Session{}, errRemoteFileAccount
}

func (p *remoteBotMail) failed(job *remoteJob, work string, err error) (string, error) {
	if permanentRemoteError(err) || errors.Is(err, transfers.ErrBotFileRejected) {
		line := "Cross-machine delivery ended: " + safeBotLabel(err.Error())
		return p.finish(job, work, line, line)
	}
	job.Failures++
	job.After = time.Now().Add(min(time.Minute, time.Second<<min(job.Failures, 6))).UnixMilli()
	if err := p.savePending(job); err != nil {
		return "", err
	}
	return job.description(), nil
}

func permanentRemoteError(err error) bool {
	var fault *link.CallError
	if !errors.As(err, &fault) {
		return errors.Is(err, workbench.ErrBotGrantUnavailable) || errors.Is(err, linkproto.ErrSecureMessageTooLarge)
	}
	switch fault.Code {
	case "BOT_MESSAGE_REFUSED", "BOT_MESSAGE_NOT_FOUND", "BOT_UNAVAILABLE", "BOT_FILES_REJECTED", "MESSAGE_TOO_LARGE", "INVALID_PARAMS", "METHOD_NOT_FOUND", "FORBIDDEN", "DEVICE_REVOKED", "NOT_PAIRED", "AUTH_INVALID":
		return true
	}
	return false
}

func (p *remoteBotMail) savePending(job *remoteJob) error {
	return p.r.home.WriteDurable(p.ctx, func(tx *store.WriteTx) error {
		return tx.PutRecord(remotePending, job.ID, mustJSON(job))
	})
}

func (p *remoteBotMail) finish(job *remoteJob, work, summary, result string) (string, error) {
	return p.finishCompletion(job, work, remoteCompletion{Summary: summary, Text: result})
}

func (p *remoteBotMail) finishCompletion(job *remoteJob, work string, result remoteCompletion) (string, error) {
	// Record the complete outcome before admitting it into the source inbox.
	// Restarting between the two stores can then always replay the same reply.
	job.Completion = &result
	if err := p.savePending(job); err != nil {
		return "", err
	}
	return p.complete(job, work)
}

func (p *remoteBotMail) complete(job *remoteJob, work string) (string, error) {
	result := job.Completion
	if !job.Request.ReplyToUser && result.Text != "" {
		if (teamView{p.r}).ConversationHead(job.Source, job.Part) == "" {
			if err := p.r.engine.DropRemoteBotWork(work); err != nil {
				return "", err
			}
		} else {
			source := safeBotLabel(job.Target) + " · " + safeBotLabel(job.Name)
			conversation := ""
			if result.Replied {
				conversation = job.Conversation
			}
			if err := p.r.engine.RemoteBotReplyFiles(p.ctx, work, job.Source, job.Part, botAddress(job.Machine, job.Request.BotID), source, conversation, result.Text, result.Files); err != nil {
				return "", err
			}
		}
	}
	err := p.r.home.WriteDurable(p.ctx, func(tx *store.WriteTx) error {
		if err := tx.PutRecord(remoteReceipts, job.ID, mustJSON(remoteReceipt{Digest: job.Digest, Text: result.Summary, Continuation: job.continuation()})); err != nil {
			return err
		}
		return tx.DeleteRecord(remotePending, job.ID)
	})
	return result.Summary, err
}
