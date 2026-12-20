package host

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/tools"
	"github.com/renjiegod/godbot/internal/turns"
)

// Keep the tool's authority separate from owner-only fields of create/update-bot.
// The same check runs before a folder prompt and inside the final team write.
type botToolEdit struct {
	permission                    string
	caller, session, target, name string
	section, image, dir           *string
}

func (e *botToolEdit) check(st *teamState) error {
	owner := st.idx.owners[e.session]
	if owner.BotID != e.caller || st.bot(e.caller) == nil || (owner.Kind != turns.PrivateChat && owner.Kind != turns.GroupMember) {
		return refused("Only an active team Bot may edit Bot settings.")
	}
	if e.permission != presetForPlace(st, st.idx.places[e.session]) {
		return refused("The caller's permissions changed. Try again.")
	}
	if e.target == "" && sandboxBound(st.bot(e.caller)) {
		return refused("Create Bots in the workbench for this runtime.")
	}
	if (e.target != e.caller || e.section != nil) && !st.isMain(e.caller) {
		return refused("Only a Main Bot can create Bots, move them between sections or edit another Bot.")
	}
	if e.target != "" {
		live := st.bot(e.target)
		if live == nil || str(live["name"]) != e.name {
			return refused("The selected Bot changed. List the team again.")
		}
		if e.target != e.caller && yes(live["private"]) {
			return refused("Only the owner or the private Bot itself may change its settings.")
		}
		if e.dir != nil && sandboxBound(live) {
			return refused("Change a sandbox folder in runtime settings.")
		}
	}
	return nil
}
func (e *botToolEdit) apply(r *Runtime, st *teamState, bot object) error {
	if e.target == "" {
		if err := e.check(st); err != nil {
			return err
		}
	}
	if e.dir != nil {
		dir, err := r.cleanWorkFolder(st, *e.dir, e.target)
		if err != nil {
			return err
		}
		if dir != *e.dir || str(bot["workDir"]) != dir {
			return refused("The selected folder changed. Choose it again.")
		}
	}
	if e.section != nil {
		id, err := r.resolveToolSection(st, *e.section)
		if err != nil {
			return err
		}
		if id == "" {
			delete(bot, "sectionId")
		} else {
			bot["sectionId"] = id
		}
	}
	if e.image != nil {
		avatar := obj(bot["avatar"])
		if avatar == nil {
			avatar = object{}
		}
		if *e.image == "" {
			delete(avatar, "image")
		} else {
			avatar["image"] = *e.image
		}
		if len(avatar) == 0 {
			delete(bot, "avatar")
		} else {
			bot["avatar"] = avatar
		}
	}
	return nil
}

func (r *Runtime) approveToolFolder(ctx context.Context, call agent.ToolCall, dir string) error {
	if r.sandboxConversation(call.SessionID) || r.cfg.mobileDevice != "" {
		return refused("Change this folder in the Bot's runtime settings.")
	}
	mode, _, err := r.set.Presets().Effective(ctx, call.SessionID)
	if err != nil {
		return err
	}
	if mode == tools.DangerFullAccess {
		return nil
	}
	if dir == "" {
		dir = "the team workspace"
	}
	if r.Ask(ctx, call, "Change the working folder to "+dir+" for future turns?") != AllowedOnce {
		return refused("Working folder change was not approved.")
	}
	return nil
}

func (r *Runtime) toolAvatar(sid, input string) (string, error) {
	if input == "" {
		return "", nil
	}
	var data []byte
	const limit = 119970
	if strings.HasPrefix(input, "data:") {
		_, encoded, ok := strings.Cut(input, ";base64,")
		if !ok || len(input) > 160000 {
			return "", invalid("Invalid avatar data URL.")
		}
		var err error
		data, err = base64.StdEncoding.DecodeString(encoded)
		if err != nil {
			return "", invalid("Invalid avatar data.")
		}
	} else {
		cwd := r.cwdFor(sid)
		if r.sandboxConversation(sid) || cwd == "" {
			return "", refused("Supply the avatar as image data.")
		}
		if filepath.IsAbs(input) {
			rel, err := filepath.Rel(cwd, input)
			if err != nil {
				return "", invalid("Choose an image in your workspace.")
			}
			input = rel
		}
		root, err := os.OpenRoot(cwd)
		if err != nil {
			return "", err
		}
		defer root.Close()
		info, err := root.Stat(input)
		if err != nil || !info.Mode().IsRegular() || info.Size() > limit {
			return "", invalid("Choose an image under 120 KB in your workspace.")
		}
		f, err := root.Open(input)
		if err != nil {
			return "", err
		}
		defer f.Close()
		data, err = io.ReadAll(io.LimitReader(f, limit+1))
		if err != nil {
			return "", err
		}
	}
	if len(data) > limit {
		return "", invalid("Avatar too large.")
	}
	mime := http.DetectContentType(data)
	switch mime {
	case "image/png", "image/jpeg", "image/gif", "image/webp":
		return "data:" + mime + ";base64," + base64.StdEncoding.EncodeToString(data), nil
	}
	return "", invalid("Use a PNG, JPEG, GIF or WebP image.")
}

func (r *Runtime) botManagementTool(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	var args map[string]string
	if json.Unmarshal(call.Arguments, &args) != nil {
		return botMessageError(invalid("Invalid Bot settings."))
	}
	view := teamView{r}
	owner := view.Owner(call.SessionID)
	self, ok := view.Bot(owner.BotID)
	if !ok || (owner.Kind != turns.PrivateChat && owner.Kind != turns.GroupMember) {
		return botMessageError(refused("Only a team Bot can use this tool."))
	}
	if r.engine.CurrentOrigin(call.SessionID).RemoteBot {
		return botMessageError(refused("A remote request cannot manage local Bots."))
	}
	if call.Name == "list_bot_models" {
		return r.listBotModels(ctx)
	}
	if call.Name == "stop_bot" {
		msg, err := r.engine.StopBot(ctx, turns.StopBotRequest{CallerSession: call.SessionID, Bot: args["bot"], Reason: r.redactStored(args["reason"])})
		if err != nil {
			return botMessageError(err)
		}
		return agent.TextResult(msg), nil
	}
	edit := &botToolEdit{caller: self.ID, session: call.SessionID}
	if call.Name == "update_bot" {
		target := self
		if name := strings.TrimSpace(args["bot"]); name != "" {
			target, ok = view.FindBot(name)
			if !ok {
				return botMessageError(refused("No Bot named " + name))
			}
		}
		edit.target, edit.name = target.ID, target.Name
	}
	if section, set := args["section"]; set {
		edit.section = &section
	}
	if _, set := args["work_dir"]; set {
		dir := args["work_dir"]
		edit.dir = &dir
	}
	var problem error
	var model string
	r.read(func(st *teamState) {
		edit.permission = presetForPlace(st, st.idx.places[call.SessionID])
		problem = edit.check(st)
		model = str(obj(st.fields["prefs"])["defaultBotModel"])
	})
	if problem != nil {
		return botMessageError(problem)
	}
	if input, set := args["avatar"]; set {
		image, err := r.toolAvatar(call.SessionID, strings.TrimSpace(input))
		if err != nil {
			return botMessageError(err)
		}
		edit.image = &image
	}
	if edit.dir != nil {
		dir, err := r.cleanBotFolder(*edit.dir, edit.target)
		if err != nil {
			return botMessageError(err)
		}
		if err := r.approveToolFolder(ctx, call, dir); err != nil {
			return botMessageError(err)
		}
		edit.dir = &dir
	}
	if call.Name == "create_bot" {
		if self.Sandboxed || r.cfg.mobileDevice != "" {
			return botMessageError(refused("Create Bots in the workbench for this runtime."))
		}
		if args["model"] != "" {
			model = args["model"]
		} else {
			model = r.newBotModel(ctx, model, self.Model)
		}
		if strings.HasPrefix(model, "local-sandbox-") {
			return botMessageError(refused("Select a sandbox account in the workbench."))
		}
		opts := botOptions{name: args["name"], role: args["role"], instructions: args["instructions"], brief: args["brief"], model: model, effort: args["effort"], toolEdit: edit, permission: view.PermissionPreset(call.SessionID)}
		if edit.dir != nil {
			opts.workDir = *edit.dir
		}
		bot, err := r.createBot(ctx, opts)
		if err != nil {
			return botMessageError(err)
		}
		return agent.TextResult("Created " + str(bot["name"]) + "."), nil
	}
	body := object{"id": edit.target}
	for _, key := range []string{"name", "role", "instructions", "color", "model", "effort"} {
		if v, set := args[key]; set {
			body[key] = v
		}
	}
	if speed, set := args["speed"]; set {
		body["modelOptions"] = object{"speed": speed}
	}
	if edit.dir != nil {
		body["workDir"] = *edit.dir
	}
	bot, err := r.updateBotChecked(ctx, body, botUpdateOptions{toolEdit: edit})
	if err != nil {
		return botMessageError(err)
	}
	return agent.TextResult("Updated " + str(bot["name"]) + "."), nil
}

type botToolCatalog struct {
	Models       []object
	DefaultModel string
}

func (r *Runtime) newBotModel(ctx context.Context, refs ...string) string {
	if !slices.ContainsFunc(refs, func(ref string) bool { return engineOf(ref) == "model" }) {
		return ""
	}
	data, err := r.botToolCatalog(ctx)
	if err != nil {
		return ""
	}
	for _, ref := range refs {
		if engineOf(ref) != "model" {
			continue
		}
		for _, m := range data.Models {
			if m["ref"] == ref && !yes(m["needsKey"]) {
				return ref
			}
		}
	}
	return ""
}

func (r *Runtime) botToolCatalog(ctx context.Context) (botToolCatalog, error) {
	var data botToolCatalog
	if r.teamService == nil {
		return data, refused("The team model catalog is unavailable.")
	}
	reply := r.teamService.Call(ctx, team.BrowserOwner, team.Request{Endpoint: "models", Payload: jsonText(object{"includeModels": true})})
	if !reply.OK {
		return data, refused("Could not load the model catalog.")
	}
	err := decode(mustJSON(reply.Value), &data)
	return data, err
}
func (r *Runtime) listBotModels(ctx context.Context) (agent.ToolResult, error) {
	data, err := r.botToolCatalog(ctx)
	if err != nil {
		return botMessageError(err)
	}
	var out strings.Builder
	for _, m := range data.Models {
		ref := str(m["ref"])
		if ref == "" {
			continue
		}
		fmt.Fprintf(&out, "- %s", ref)
		if name := str(m["name"]); name != "" && name != str(m["id"]) {
			fmt.Fprintf(&out, " (%s)", name)
		}
		if ref == data.DefaultModel {
			out.WriteString(", default")
		}
		if yes(m["needsKey"]) {
			out.WriteString(", needs key")
		}
		if containsID(strs(m["input"]), "image") {
			out.WriteString(", reads images")
		}
		levels := func(label string, values any, def string) {
			var ids []string
			for _, v := range objects(values) {
				if id := str(v["id"]); id != "" {
					ids = append(ids, id)
				}
			}
			if len(ids) > 0 {
				fmt.Fprintf(&out, ", %s: %s", label, strings.Join(ids, ", "))
				if def != "" {
					fmt.Fprintf(&out, " (default: %s)", def)
				}
			}
		}
		reason := obj(m["reasoning"])
		levels("thinking", reason["efforts"], str(reason["defaultEffort"]))
		for _, o := range objects(m["options"]) {
			if o["id"] == "speed" {
				levels("speed", o["values"], str(o["defaultValue"]))
			}
		}
		out.WriteByte('\n')
	}
	if out.Len() == 0 {
		return agent.TextResult("No models configured."), nil
	}
	return agent.TextResult(out.String()), nil
}
