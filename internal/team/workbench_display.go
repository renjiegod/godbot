package team

import (
	"context"
	"encoding/base64"
	"regexp"
	"strings"
)

var workbenchAvatarRef = regexp.MustCompile("^[a-f0-9]{16}$")

func workbenchLabel(value any, limit int) string {
	text := []rune(strings.Join(strings.Fields(str(value)), " "))
	return string(text[:min(len(text), limit)])
}

// Return the selected display names and appearance settings, never the model catalog,
// credentials, local agent setup or unrelated preferences.
func addWorkbenchDisplay(view, state object) {
	prefs := obj(state["prefs"])
	display := object{}
	for key, allowed := range map[string][]string{
		"theme": {"deepseek", "moonlight", "mono", "paper"}, "layout": {"conversation", "flat", "bubble"},
		"effects": {"full", "reduced", "off"}, "motion": {"quiet", "lively"},
	} {
		for _, option := range allowed {
			if prefs[key] == option {
				display[key] = option
			}
		}
	}
	if color := str(prefs["accent"]); workbenchHexColor.MatchString(color) {
		display["accent"] = color
	}
	for _, key := range []string{"width", "flatWidth"} {
		if width, ok := integer(prefs[key]); ok && width >= 50 && width <= 100 {
			display[key] = width
		}
	}
	if enter, ok := prefs["enterToSend"].(bool); ok {
		display["enterToSend"] = enter
	}
	view["prefs"] = display
	view["computer"] = object{"enabled": yes(obj(state["computer"])["enabled"])}
	partActivity, emptyParts, newSessions := object{}, object{}, object{}
	models := map[string]object{}
	for _, row := range objects(state["models"]) {
		models[str(row["ref"])] = row
	}
	for _, collection := range []string{"bots", "rooms"} {
		byID := map[string]object{}
		for _, row := range objects(state[collection]) {
			byID[str(row["id"])] = row
		}
		for _, row := range objects(view[collection]) {
			entity := byID[str(row["id"])]
			if preview := workbenchLabel(entity["preview"], 120); preview != "" {
				row["preview"] = preview
			}
			if collection == "rooms" {
				continue
			}
			id := str(row["id"])
			parts := map[string]bool{id: true, str(row["sessionId"]): true}
			for _, chain := range objects(row["conversations"]) {
				for _, part := range stringsOf(chain["parts"]) {
					parts[part] = true
				}
			}
			for part := range parts {
				if at := number(obj(state["partActivity"])[part]); part != "" && at > 0 {
					partActivity[part] = at
				}
			}
			for _, part := range stringsOf(obj(state["emptyParts"])[id]) {
				if part != "" && parts[part] {
					emptyParts[id] = append(stringsOf(emptyParts[id]), part)
				}
			}
			switch flag := str(obj(state["newSessions"])[id]); flag {
			case "empty", "opening":
				newSessions[id] = flag
			}
			if role := workbenchLabel(entity["role"], 80); role != "" {
				row["role"] = role
			}
			if engine := str(entity["engine"]); nativeNames[engine] != "" {
				row["engine"] = engine
			}
			native := str(entity["engine"])
			if str(entity["accountProfileId"]) != "" {
				native = map[string]string{"claude": "local-claude-code", "codex": "local-codex-cli", "antigravity": "local-antigravity"}[str(entity["sandboxKind"])]
			}
			if str(obj(entity["agentRouting"])["mode"]) != "auto" {
				switch native {
				case "local-claude-code", "local-codex-cli", "local-antigravity", "local-opencode":
					row["nativeAgent"] = native
				}
			}
			model := models[firstString(entity["appliedModel"], entity["model"])]
			if name := workbenchLabel(model["name"], 96); name != "" {
				row["modelName"] = name
				if level := workbenchLabel(firstString(entity["appliedEffort"], entity["effort"], obj(model["reasoning"])["defaultEffort"]), 32); level != "" {
					row["effortName"] = level
				}
			}
			if ref := str(obj(entity["avatar"])["imageRef"]); workbenchAvatarRef.MatchString(ref) {
				if row["avatar"] == nil {
					row["avatar"] = object{}
				}
				obj(row["avatar"])["imageRef"] = ref
			}
		}
	}
	view["partActivity"], view["emptyParts"], view["newSessions"] = partActivity, emptyParts, newSessions
}

// Fetch one roster image by Bot ID and content revision. Restrict the payload to
// inline raster data; remote URLs, filesystem paths and arbitrary SVG are never rendered.
func workbenchAvatar(ctx context.Context, call func(context.Context, Caller, Request) Reply, fields object) Reply {
	id, ref := str(fields["botId"]), str(fields["ref"])
	if id == "" || len(id) > 160 || !workbenchAvatarRef.MatchString(ref) {
		return Failure("bot/invalid", "Invalid avatar reference.")
	}
	result := call(ctx, PhoneOwner, Request{Endpoint: "avatar", Payload: encodeJSJSON(object{"botId": id})})
	if !result.OK || result.Value == nil {
		return result
	}
	avatar := obj(*result.Value)
	out := object{"botId": id, "ref": ref}
	image := str(avatar["image"])
	if str(avatar["botId"]) == id && str(avatar["ref"]) == ref && len(image) <= 160000 {
		if data, mime, err := decodeAvatarImage(image); err == nil {
			out["image"] = "data:" + mime + ";base64," + base64.StdEncoding.EncodeToString(data)
		}
	}
	return Success(out)
}
