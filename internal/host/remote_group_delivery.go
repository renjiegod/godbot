package host

import (
	"context"
	"encoding/json"
	"errors"
	"slices"
	"strings"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/workbench"
)

// A saved group may outlive a pairing or account. A new enrollment, even on
// the same machine, needs a fresh invitation before it can receive group text.
func remoteGroupGrant(m workbench.BotMachine) string {
	if m.ID == "" || m.Grant == "" {
		return ""
	}
	return digestHex(mustJSON([]string{m.ID, m.Grant, m.AccountDeviceID}))
}

func (p *remoteBotMail) groupMachine(ctx context.Context, machineID, botID, grant string) (workbench.BotMachine, error) {
	ctx, cancel := context.WithTimeout(ctx, 8*time.Second)
	defer cancel()
	machines, err := p.links.BotMachines(ctx)
	for _, m := range machines {
		if m.ID != machineID {
			continue
		}
		if grant == "" || grant != remoteGroupGrant(m) {
			return m, errors.New("remove and re-add this member because the remote workbench authorization changed")
		}
		// Check current visibility before sending the transcript. The destination
		// independently enforces this again when accepting the message.
		page := p.machineDirectory(ctx, m)
		if page.Error != "" {
			return m, errors.New("the remote workbench is offline or its bot directory is unavailable")
		}
		if !slices.ContainsFunc(page.Bots, func(b directoryBot) bool { return b.ID == botID }) {
			return m, turns.ErrRemoteBotUnavailable
		}
		return m, nil
	}
	if err != nil {
		return workbench.BotMachine{}, errors.New("could not reach the remote workbench directory")
	}
	return workbench.BotMachine{}, workbench.ErrBotGrantUnavailable
}

type remoteGroupTurn struct {
	roomID, target string
	since          int64
}

// Expose the waiting speaker and the room stop action, without inventing a
// local session or granting access to the other workbench's tool history.
func (r *Runtime) beginRemoteGroupTurn(roomID, target, membershipID string) func() {
	turn := remoteGroupTurn{roomID, target, r.now()}
	r.feed.mu.Lock()
	if r.feed.remoteGroupTurns == nil {
		r.feed.remoteGroupTurns = map[string]remoteGroupTurn{}
	}
	r.feed.remoteGroupTurns[membershipID] = turn
	r.feed.mu.Unlock()
	r.liveChanged()
	return func() {
		r.feed.mu.Lock()
		delete(r.feed.remoteGroupTurns, membershipID)
		r.feed.mu.Unlock()
		r.liveChanged()
	}
}

// A group call lives only for this round. Never put it in the private-chat
// outbox, which would keep retrying after cancellation or member removal.
func (r *Runtime) deliverRemoteGroup(ctx context.Context, roomID, target, membershipID, grant, text string) (string, error) {
	if err := ctx.Err(); err != nil {
		return "", err
	}
	machineID, botID, remote := remoteAddress(target)
	if !remote || machineID == "" || target != botAddress(machineID, botID) || roomID == "" || membershipID == "" ||
		strings.TrimSpace(text) == "" || r.remoteBots == nil || r.remoteBots.links == nil {
		return "", turns.ErrRemoteBotUnavailable
	}
	defer r.beginRemoteGroupTurn(roomID, target, membershipID)()
	machine, err := r.remoteBots.groupMachine(ctx, machineID, botID, grant)
	if ctx.Err() != nil {
		return "", ctx.Err()
	}
	if err != nil {
		return "", err
	}
	// The receiver routes by peer, sender, recipient and thread. Rejoining a
	// group starts a new conversation, separate from all private messages.
	sender := "group-" + digestHex([]byte(roomID))
	thread := digestHex(mustJSON([]string{roomID, target, membershipID}))
	text = team.WorkbenchPublicText(text, r.redactStored)
	for _, path := range []string{r.workDir(agent.Place{RoomID: roomID}), r.cfg.WorkDir, r.home.Dir, r.cfg.UserHome} {
		if len(path) > 1 {
			text = strings.ReplaceAll(text, path, "~")
		}
	}
	req := turns.RemoteBotRequest{ID: uuid.NewString(), BotID: botID, FromBotID: sender,
		FromName: "Group chat", FromMachine: machineName(), Thread: thread, Title: "Group chat", Message: text}
	return r.remoteBots.groupReply(ctx, machine, req)
}

func (p *remoteBotMail) groupReply(ctx context.Context, machine workbench.BotMachine, req turns.RemoteBotRequest) (string, error) {
	action, body := "deliver", mustJSON(req)
	status := mustJSON(map[string]string{"id": req.ID})
	var conversation string
	delay := 500 * time.Millisecond
	failures := 0
	for {
		if err := ctx.Err(); err != nil {
			return "", err
		}
		timed, cancel := context.WithTimeout(ctx, 9*time.Second)
		raw, err := p.links.CallBots(timed, machine, action, body)
		cancel()
		if ctx.Err() != nil {
			return "", ctx.Err()
		}
		// Even if acceptance was lost, only ask about this ID. Never send a
		// second copy of the transcript or change the original grant.
		action, body = "status", status
		if err != nil {
			if permanentRemoteError(err) {
				return "", errors.New("the remote workbench refused or no longer has this group message")
			}
			failures++
			if failures >= 3 {
				return "", errors.New("lost contact with the remote workbench while waiting for a group reply")
			}
		} else {
			failures = 0
			var receipt turns.RemoteBotReceipt
			if json.Unmarshal(raw, &receipt) != nil || receipt.ID != req.ID || receipt.Conversation == "" ||
				conversation != "" && receipt.Conversation != conversation || len(receipt.AttachmentIDs) != 0 {
				return "", errors.New("invalid group reply receipt from the remote workbench")
			}
			conversation = receipt.Conversation
			switch receipt.State {
			case turns.RowReplied:
				return team.WorkbenchPublicText(receipt.Reply, p.r.redactStored), nil
			case turns.RowBlocked:
				return "", errors.New("the remote bot is blocked. Check its conversation on the remote workbench")
			case turns.RowStopped:
				return "", errors.New("the remote bot stopped before replying")
			case turns.RowQueued, turns.RowStaged, turns.RowSending, turns.RowAccepted:
				// Only the terminal receipt carries the reply.
			default:
				return "", errors.New("unknown group message state from the remote workbench")
			}
		}
		select {
		case <-ctx.Done():
			return "", ctx.Err()
		case <-time.After(delay):
			delay = min(delay*2, 4*time.Second)
		}
	}
}
