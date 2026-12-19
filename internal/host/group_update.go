package host

import (
	"context"
	"encoding/json"
	"fmt"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/turns"
)

func (r *Runtime) canInviteRemote(sessionID string) bool {
	origin := r.engine.CurrentOrigin(sessionID)
	return !origin.ReadOnly && !origin.RemoteBot && (teamView{r}).Owner(sessionID).Kind == turns.PrivateChat
}

// Only translate the tool's named fields. The owner API also accepts permissions,
// folders and a replacement roster, none of which a member may supply here.
func (r *Runtime) updateGroupTool(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	var args object
	if err := json.Unmarshal(call.Arguments, &args); err != nil || str(args["group"]) == "" {
		return agent.TextResult("Supply the group chat name."), nil
	}
	resolve := func(st *teamState) (object, error) { return groupToolPatch(st, call.SessionID, args) }
	var initial object
	if len(remoteGroupTargets(object{"add": args["add_members"]})) > 0 {
		if !r.canInviteRemote(call.SessionID) {
			return agent.TextResult("Invite remote group members from your own local conversation."), nil
		}
		// Authorize before looking up any remote address, then check again
		// under the write lock after the network call.
		var err error
		r.read(func(st *teamState) { initial, err = resolve(st) })
		if err != nil {
			return agent.TextResult("Could not update the group: " + err.Error()), nil
		}
	}
	out, err := r.applyRoomUpdate(ctx, initial, func(st *teamState) (object, error) {
		patch, err := resolve(st)
		if err == nil && initial != nil && patch["id"] != initial["id"] {
			return nil, refused("The group changed. Choose it again.")
		}
		return patch, err
	})
	if err != nil {
		return agent.TextResult("Could not update the group: " + err.Error()), nil
	}
	name := str(obj(out["room"])["name"])
	changes := strs(out["changes"])
	if len(changes) == 0 {
		return agent.TextResult(fmt.Sprintf("Nothing changed in %q.", name)), nil
	}
	return agent.TextResult(fmt.Sprintf("Updated %q: %s.", name, strings.Join(changes, ", "))), nil
}

// Resolve names and check the current role under the same lock as the edit.
func groupToolPatch(st *teamState, sessionID string, args object) (object, error) {
	owner := st.idx.owners[sessionID]
	self := owner.BotID
	if (owner.Kind != turns.PrivateChat && owner.Kind != turns.GroupMember) || st.bot(self) == nil {
		return nil, refused("Only active team Bots can use update_group.")
	}
	room, err := visibleToolRoom(st, str(args["group"]), self)
	if err != nil {
		return nil, err
	}
	main := st.isMain(self)
	if !main && str(room["admin"]) != self {
		return nil, refused("Only a Main Bot or this group's admin can update it.")
	}
	resolve := func(name string) (string, error) {
		wanted := normalize(unquote(name))
		var id string
		for _, bot := range st.all("bots") {
			if normalize(str(bot["name"])) != wanted {
				continue
			}
			if id != "" {
				return "", refusedf("Several Bots are called %q.", name)
			}
			id = str(bot["id"])
		}
		if id == "" {
			return "", refusedf("No Bot named %q.", name)
		}
		return id, nil
	}
	patch := object{"id": room["id"]}
	for key, raw := range args {
		switch key {
		case "group":
		case "name", "notice", "mode":
			if _, ok := raw.(string); !ok {
				return nil, invalid("Expected text for " + key)
			}
			patch[key] = raw
		case "add_members", "remove_members":
			names, ok := raw.([]any)
			if !ok {
				return nil, invalid("Expected Bot names for " + key)
			}
			ids := []string{}
			for _, name := range names {
				if target := str(name); strings.HasPrefix(target, botAddressPrefix) {
					if key == "remove_members" && obj(room["remoteMembers"])[target] == nil {
						return nil, refused("That remote Bot is not a member.")
					}
					ids = append(ids, target)
					continue
				}
				if key == "remove_members" && remoteAliasTaken(room, str(name)) {
					for id, raw := range obj(room["remoteMembers"]) {
						if strings.EqualFold(str(obj(raw)["name"]), str(name)) {
							ids = append(ids, id)
						}
					}
					continue
				}
				id, err := resolve(str(name))
				if err != nil {
					return nil, err
				}
				ids = append(ids, id)
			}
			patch[strings.TrimSuffix(key, "_members")] = anys(ids)
		case "admin":
			name, ok := raw.(string)
			if !ok {
				return nil, invalid("Expected an admin name or none.")
			}
			switch normalize(name) {
			case "none", "nobody", "null", "无", "没有":
				patch[key] = nil
			case "":
			default:
				id, err := resolve(name)
				if err != nil {
					return nil, err
				}
				patch[key] = id
			}
		default:
			return nil, refusedf("Use the workbench to change %q.", key)
		}
	}
	if !main {
		next, changing := patch["admin"]
		if (changing && next == nil) || (!changing && slices.Contains(strs(patch["remove"]), self)) {
			return nil, refused("Hand the admin role to another member first.")
		}
	}
	return patch, nil
}
