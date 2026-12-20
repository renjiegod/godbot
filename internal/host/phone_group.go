package host

import (
	"context"
	"path/filepath"
	"regexp"
	"strings"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/workbench"
)

const phoneGroupUnavailable = "This phone Bot is unavailable. Check the mobile workbench on this computer."

// Keep phone addresses outside the workbench device namespace. Neither a
// mobile home key nor a phone's private chat ID should appear on a group.
var phoneGroupID = regexp.MustCompile(`^phone-[0-9a-f]{32}$`)

func groupAddress(target string) (string, string) {
	machine, id, found := strings.Cut(strings.TrimPrefix(target, botAddressPrefix), "/")
	if found && phoneGroupID.MatchString(machine) && mobileHomeKey.MatchString(id) && target == botAddress(machine, id) {
		return machine, id
	}
	machine, id, _ = remoteAddress(target)
	return machine, id
}

func phoneGroupMachine(key string) workbench.BotMachine {
	id := "phone-" + digestHex([]byte("group-phone/" + key))[:32]
	return workbench.BotMachine{ID: id, Name: "Phone · " + id[len(id)-6:], Grant: key}
}

func phoneGroupBot(key string, bot object) string {
	id := str(bot["id"])
	if !validBotID(id) || yes(bot["private"]) || bot["enabled"] == false || phonePolicyOf(bot).DeviceID == "" || groupLabel(str(bot["name"])) == "" {
		return ""
	}
	return digestHex(mustJSON([]string{key, id}))
}

// Only the local owner can browse all mobile homes. For a team phone the
// verified transport selects exactly one home, including its account realm.
// Do not export this directory via private Bot messaging or workbench links.
func (r *Runtime) phoneGroupDirectory(ctx context.Context, caller team.Caller, wanted map[string]bool) []machineBots {
	if r.cfg.AccountPhone == nil || team.WorkbenchSession(ctx) {
		return nil
	}
	var own string
	switch {
	case caller == team.BrowserOwner && team.PhoneDevice(ctx) == "":
	case caller == team.PhoneOwner && team.PhoneDevice(ctx) != "" && link.PhoneHome(ctx) != "":
		own = link.PhoneHome(ctx)
	default:
		return nil
	}
	var pages []machineBots
	root := filepath.Join(r.home.Dir, mobileHomes)
	keys, _ := phoneHomeKeys(root)
	for _, key := range keys {
		if own != "" && key != own {
			continue
		}
		m := phoneGroupMachine(key)
		if wanted != nil && !wanted[m.ID] {
			continue
		}
		rows, err := readPhoneBots(ctx, filepath.Join(root, key))
		if err != nil {
			continue
		}
		page := machineBots{BotMachine: m, Phone: true}
		for _, bot := range rows {
			if id := phoneGroupBot(key, bot); id != "" {
				page.Bots = append(page.Bots, directoryBot{ID: id, Name: groupLabel(str(bot["name"])), Target: botAddress(m.ID, id)})
			}
		}
		if len(page.Bots) > 0 {
			pages = append(pages, page)
		}
	}
	return pages
}

// The mobile runtime lives on this computer, even while Android is offline.
// Its inbox opens a background conversation with an unattended remote origin.
// It cannot inherit an active phone grant or use an existing private chat.
func (r *Runtime) deliverPhoneGroup(ctx context.Context, machineID, grant string, req turns.RemoteBotRequest) (string, error) {
	if r.cfg.AccountPhone == nil || grant == "" {
		return "", refused(phoneGroupUnavailable)
	}
	keys, _ := phoneHomeKeys(filepath.Join(r.home.Dir, mobileHomes))
	for _, key := range keys {
		m := phoneGroupMachine(key)
		if m.ID != machineID || remoteGroupGrant(m) != grant {
			continue
		}
		return r.remoteBots.waitGroupReply(ctx, req.ID, func(ctx context.Context, first bool) (turns.RemoteBotReceipt, error) {
			return r.phoneGroupReceipt(ctx, key, req, first)
		})
	}
	return "", refused(phoneGroupUnavailable)
}

// Pin the child only while accessing its engine. Never block a shutdown or
// an update while waiting between status checks.
func (r *Runtime) phoneGroupReceipt(ctx context.Context, key string, req turns.RemoteBotRequest, first bool) (turns.RemoteBotReceipt, error) {
	r.updateDrain.RLock()
	defer r.updateDrain.RUnlock()
	entry, err := r.acquireMobileHome(ctx, key, nil)
	if err != nil {
		return turns.RemoteBotReceipt{}, refused(phoneGroupUnavailable)
	}
	defer r.mobile.calls.Done()
	child := entry.runtime
	const sender = "local:group"
	var receipt turns.RemoteBotReceipt
	if first {
		var id string
		child.read(func(st *teamState) {
			for _, bot := range st.all("bots") {
				if phoneGroupBot(key, bot) == req.BotID && phonePolicyOf(bot).DeviceID == child.cfg.mobileDevice {
					id = str(bot["id"])
					break
				}
			}
		})
		if id == "" {
			return receipt, refused(phoneGroupUnavailable)
		}
		req.BotID = id
		receipt, err = child.engine.ReceiveRemoteBot(ctx, sender, req)
	} else {
		receipt, err = child.engine.RemoteBotStatus(sender, req.ID)
	}
	if err != nil {
		return receipt, refused(phoneGroupUnavailable)
	}
	receipt.Reply = child.redactStored(receipt.Reply)
	return receipt, nil
}
