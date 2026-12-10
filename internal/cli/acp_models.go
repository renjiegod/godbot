package cli

import (
	"context"
	"encoding/json"
	"maps"
	"path/filepath"
)

// ACP agents advertise the models available to their current configuration in
// session/new. Probe in a separate process without sending a prompt.
func (e *Engine) listACPModels(ctx context.Context, cwd string) ([]Model, error) {
	if !filepath.IsAbs(cwd) {
		return nil, coded(CodeError, "a local workspace directory is required to list "+e.Def.Name+" models")
	}
	if err := context.Cause(ctx); err != nil {
		return nil, err
	}
	openCode := e.Def.Route() == OpenCodeRoute
	probe := &Engine{Def: e.Def, Launch: e.Launch}
	if openCode {
		// Keep the catalog session out of OpenCode's persisted history.
		probe.Launch.Env = map[string]string{}
		maps.Copy(probe.Launch.Env, e.Launch.Env)
		probe.Launch.Env["OPENCODE_DB"] = ":memory:"
	}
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
	models := acpModels(listed)
	if openCode {
		if err := listOpenCodeEfforts(ctx, p, listed, models); err != nil {
			return nil, err
		}
	}
	return models, nil
}

func acpModels(listed acpSessionInfo) []Model {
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
