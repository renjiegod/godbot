package cli

import (
	"context"
	"encoding/json"
	"maps"
	"path/filepath"
	"time"
)

// OpenCodeRoute is the registered route for the OpenCode ACP agent.
const OpenCodeRoute = "local-opencode"

// Like DS-Bot's ACP catalog probe, open an unprompted session to read the
// models OpenCode actually offers. Use a disposable database so the probe
// leaves no empty session in OpenCode's history.
func (e *Engine) listOpenCodeModels(ctx context.Context, cwd string) ([]Model, error) {
	if !filepath.IsAbs(cwd) {
		return nil, coded(CodeError, "a local workspace directory is required to list OpenCode models")
	}
	if err := context.Cause(ctx); err != nil {
		return nil, err
	}
	probe := &Engine{Def: e.Def, Launch: e.Launch}
	probe.Launch.Env = map[string]string{}
	maps.Copy(probe.Launch.Env, e.Launch.Env)
	probe.Launch.Env["OPENCODE_DB"] = ":memory:"
	a := newACPProto(probe, cwd)
	defer a.close(context.Background(), false)
	p, err := a.startPeer(ctx)
	if err != nil {
		return nil, err
	}
	raw, err := a.newSession(ctx, p, OpenOptions{Cwd: cwd})
	if err != nil {
		return nil, err
	}
	var listed acpSessionInfo
	if err := json.Unmarshal(raw, &listed); err != nil {
		return nil, err
	}
	models := openCodeModels(listed)
	modelOption := configOptionOf(listed.ConfigOptions, "model")
	if modelOption == nil || listed.SessionID == "" {
		return models, nil
	}
	current := decode[string](modelOption.CurrentValue)
	for i := range models {
		if models[i].ID == current {
			models[i].Efforts = openCodeEfforts(listed.ConfigOptions)
			continue
		}
		// ACP lists thought levels for the selected model only. Change models
		// in the disposable session, without sending any prompts.
		raw, err := p.request(ctx, "session/set_config_option", map[string]any{
			"sessionId": listed.SessionID, "configId": modelOption.ID, "value": models[i].ID,
		}, 5*time.Second)
		if err != nil {
			if DeliveryUnknown(err) {
				return nil, err
			}
			continue
		}
		options := decode[acpSessionInfo](raw).ConfigOptions
		if selected := configOptionOf(options, "model"); selected != nil && decode[string](selected.CurrentValue) == models[i].ID {
			models[i].Efforts = openCodeEfforts(options)
		}
	}
	return models, context.Cause(ctx)
}

func openCodeModels(listed acpSessionInfo) []Model {
	var models []Model
	seen := map[string]bool{"": true, "default": true}
	add := func(id, name, description string) {
		if seen[id] {
			return
		}
		seen[id] = true
		models = append(models, Model{ID: id, Name: firstNonEmpty(name, id), Description: clipText(description, 240)})
	}
	if option := configOptionOf(listed.ConfigOptions, "model"); option != nil {
		for _, value := range option.Options {
			add(firstNonEmpty(value.ID, value.Value), value.Name, value.Description)
		}
	}
	if len(models) == 0 && listed.Models != nil {
		for _, model := range listed.Models.AvailableModels {
			add(model.ModelID, model.Name, model.Description)
		}
	}
	return models
}

func openCodeEfforts(options []acpConfigOption) []Effort {
	// An empty list records that the CLI confirmed this model has no variants.
	efforts := []Effort{}
	option := configOptionOf(options, "thought_level")
	if option == nil {
		return efforts
	}
	seen := map[string]bool{"": true, "default": true}
	for _, choice := range option.Options {
		id := firstNonEmpty(choice.ID, choice.Value)
		if !seen[id] {
			seen[id] = true
			efforts = append(efforts, Effort{ID: id, Name: firstNonEmpty(choice.Name, id), Description: clipText(choice.Description, 240)})
		}
	}
	return efforts
}

func openCodeRestoreDefault(turn Turn, previous Record) bool {
	if turn.Route != OpenCodeRoute || turn.ACPProfileKey != "" {
		return false
	}
	useCLIModel := turn.Model == "" || turn.Model == "default"
	hadExplicitModel := previous.Model != "" && previous.Model != "default"
	clearedEffort := turn.Model == previous.Model && previous.Effort != "" && turn.Effort == ""
	return (useCLIModel && hadExplicitModel) || clearedEffort
}
