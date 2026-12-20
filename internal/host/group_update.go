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

// resolveToolSection runs inside the same write as the new or moved item.
// A failed edit must never leave a new, empty section behind.
func (r *Runtime) resolveToolSection(st *teamState, name string) (string, error) {
	if strings.TrimSpace(name) == "" {
		return "", nil
	}
	name = runesPrefix(spaces.ReplaceAllString(unquote(name), " "), sectionNameMax)
	if name == "" {
		return "", refused("Enter a section name")
	}
	for _, section := range objects(st.fields["sections"]) {
		if normalize(str(section["name"])) == normalize(name) {
			return str(section["id"]), nil
		}
	}
	id := "sec-" + r.cfg.NewID()[:8]
	st.fields["sections"] = append(listOf(st.fields["sections"]), object{"id": id, "name": name})
	st.touch("sections")
	return id, nil
}

// Only translate the tool's named fields. Never forward arbitrary owner API fields.
func (r *Runtime) updateGroupTool(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	var args object
	if err := json.Unmarshal(call.Arguments, &args); err != nil || str(args["group"]) == "" {
		return agent.TextResult("Supply the group chat name."), nil
	}
	resolve := func(st *teamState) (object, error) { return groupToolPatch(st, call.SessionID, args) }
	var initial object
	remote := len(remoteGroupTargets(object{"add": args["add_members"]})) > 0
	_, moving := args["work_dir"]
	var approved string
	if moving || remote {
		if remote && !r.canInviteRemote(call.SessionID) {
			return agent.TextResult("Invite remote group members from your own local conversation."), nil
		}
		// Authorize before looking up any remote address, then check again
		// under the write lock after the network call.
		var err error
		r.read(func(st *teamState) {
			initial, err = resolve(st)
			if err == nil && moving {
				approved, err = r.cleanWorkFolder(st, str(initial["workDir"]), "")
			}
		})
		if err == nil && moving {
			if err = r.approveToolFolder(ctx, call, approved); err != nil {
				return agent.ToolResult{}, err
			}
		}
		if err != nil {
			return agent.TextResult("Could not update the group: " + err.Error()), nil
		}
	}
	out, err := r.applyRoomUpdate(ctx, initial, func(st *teamState) (object, error) {
		patch, err := resolve(st)
		if err == nil && initial != nil && patch["id"] != initial["id"] {
			return nil, refused("The group changed. Choose it again.")
		}
		if err == nil && moving {
			dir, e := r.cleanWorkFolder(st, str(patch["workDir"]), "")
			if e != nil {
				return nil, e
			}
			if dir != approved {
				return nil, refused("The working folder changed. Choose it again.")
			}
			patch["workDir"] = approved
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
		case "work_dir", "section":
			if !main {
				return nil, refused("Only a Main Bot can change the group folder or section.")
			}
			if _, ok := raw.(string); !ok {
				return nil, invalid("Expected text for " + key)
			}
			if key == "work_dir" {
				patch["workDir"] = raw
			} else {
				patch[key] = raw
			}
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
