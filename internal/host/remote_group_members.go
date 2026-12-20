package host

import (
	"context"
	"fmt"
	"slices"
	"strings"
	"time"
	"unicode"

	"github.com/renjiegod/godbot/internal/team"
)

// Discovery for a group has no source Bot chat, including when the first
// group contains only remote members. It is an owner operation.
func groupDirectoryOwner(ctx context.Context, caller team.Caller) bool {
	return caller == team.BrowserOwner || caller == team.PhoneOwner && team.PhoneDevice(ctx) != ""
}

func (r *Runtime) groupDirectory(ctx context.Context, caller team.Caller) team.Reply {
	if !groupDirectoryOwner(ctx, caller) {
		return team.Failure("bot/forbidden", "Only a workbench owner can discover group members.")
	}
	if r.remoteBots == nil {
		return team.Failure("bot/unavailable", "The remote Bot directory is unavailable.")
	}
	dir := r.remoteBots.directory(ctx)
	dir.PhoneGroups = true
	dir.Machines = append(dir.Machines, r.phoneGroupDirectory(ctx, caller, nil)...)
	return team.Success(dir)
}

func remoteGroupTargets(body object) []string {
	var targets []string
	for _, field := range []string{"members", "add"} {
		for _, id := range strs(body[field]) {
			if _, _, remote := remoteAddress(id); remote && !slices.Contains(targets, id) {
				targets = append(targets, id)
				if len(targets) > roomMaxMembers {
					return targets
				}
			}
		}
	}
	return targets
}

type groupInvite struct {
	member object
	grant  string
}

// Only resolve new invitations, outside the team lock. A saved membership
// can be retained or removed while the other workbench is offline.
func (r *Runtime) groupInvites(ctx context.Context, roomID string, body object) (map[string]groupInvite, error) {
	targets := remoteGroupTargets(body)
	if len(targets) == 0 {
		return nil, nil
	}
	if len(targets) > roomMaxMembers {
		return nil, refused("A group chat holds at most 12 Bots")
	}
	if roomID != "" {
		r.read(func(st *teamState) {
			saved := obj(st.room(roomID)["remoteMembers"])
			targets = slices.DeleteFunc(targets, func(id string) bool { return saved[id] != nil })
		})
	}
	if len(targets) == 0 {
		return nil, nil
	}
	wanted, phones := map[string]bool{}, map[string]bool{}
	for _, id := range targets {
		machine, bot := groupAddress(id)
		if phoneGroupID.MatchString(machine) {
			phones[machine] = true
			continue
		}
		if machine == "" || id != botAddress(machine, bot) {
			return nil, refused("Invalid remote group member address")
		}
		wanted[machine] = true
	}
	if r.remoteBots == nil {
		return nil, refused("The remote Bot directory is unavailable.")
	}
	ctx, cancel := context.WithTimeout(ctx, 8*time.Second)
	defer cancel()
	var dir botDirectory
	if len(phones) > 0 {
		dir.Machines = r.phoneGroupDirectory(ctx, team.RPCCaller(ctx), phones)
	}
	if len(wanted) > 0 {
		dir.Machines = append(dir.Machines, r.remoteBots.selectedDirectory(ctx, wanted).Machines...)
	}
	invites := map[string]groupInvite{}
	for _, machine := range dir.Machines {
		grant := remoteGroupGrant(machine.BotMachine)
		if grant == "" || machine.Error != "" {
			continue
		}
		for _, bot := range machine.Bots {
			if !slices.Contains(targets, bot.Target) {
				continue
			}
			botName := groupLabel(bot.Name)
			device := firstString(groupLabel(machine.Name), machine.ID)
			if botName == "" {
				continue
			}
			member := object{"id": bot.Target, "botName": botName, "machineId": machine.ID, "machineName": device}
			if machine.Phone {
				member["phone"] = true
			}
			invites[bot.Target] = groupInvite{member: member, grant: grant}
		}
	}
	if len(invites) != len(targets) {
		for _, target := range targets {
			if machine, _ := groupAddress(target); phones[machine] && invites[target].member == nil {
				return nil, refused(phoneGroupUnavailable)
			}
		}
		return nil, refused("A remote Bot is unavailable. Check the device connection and Bot visibility, then try again.")
	}
	return invites, nil
}

func groupLabel(name string) string {
	return clip(safeBotLabel(strings.Map(func(ch rune) rune {
		if unicode.IsControl(ch) || unicode.In(ch, unicode.Cf) || strings.ContainsRune("@`[]", ch) {
			return ' '
		}
		return ch
	}, name)), 60)
}

func remoteAliasTaken(room object, name string) bool {
	for _, raw := range obj(room["remoteMembers"]) {
		if strings.EqualFold(str(obj(raw)["name"]), name) {
			return true
		}
	}
	return false
}

func groupBot(st *teamState, room object, id string) object {
	if remote := obj(obj(room["remoteMembers"])[id]); remote != nil {
		return remote
	}
	return st.bot(id)
}

// The display record is safe to project. The enrollment and per-join thread
// are host-only and never come from a client, even on full roster replacement.
func (r *Runtime) bindGroupInvites(st *teamState, room object, members []string, invites map[string]groupInvite) error {
	used := map[string]bool{}
	for _, id := range members {
		if bot := groupBot(st, room, id); bot != nil {
			if st.bot(id) != nil && remoteAliasTaken(room, str(bot["name"])) {
				return refused("A remote member already uses this name in the group. Rename the local Bot first.")
			}
			used[normalize(str(bot["name"]))] = true
		}
	}
	for _, id := range members {
		if !strings.HasPrefix(id, botAddressPrefix) || obj(room["remoteMembers"])[id] != nil {
			continue
		}
		invite, ok := invites[id]
		if !ok {
			return refused("The group changed. Choose the remote Bot again.")
		}
		member := invite.member
		base := str(member["botName"]) + " · " + str(member["machineName"])
		name := base
		for n := 2; used[normalize(name)]; n++ {
			name = fmt.Sprintf("%s · %d", base, n)
		}
		member["name"] = name
		used[normalize(name)] = true
		for _, field := range []string{"remoteMembers", "remoteBindings", "seen"} {
			if obj(room[field]) == nil {
				room[field] = object{}
			}
		}
		obj(room["remoteMembers"])[id] = member
		obj(room["remoteBindings"])[id] = object{"id": r.cfg.NewID(), "grant": invite.grant}
		seq, ok := integer(room["seq"])
		if !ok {
			seq = int64(len(listOf(room["log"])))
		}
		obj(room["seen"])[id] = seq
	}
	return nil
}

func (r *Runtime) publicRoom(id string) object {
	var out object
	r.read(func(st *teamState) { out = cloneObject(st.room(id)) })
	delete(out, "remoteBindings")
	return out
}
