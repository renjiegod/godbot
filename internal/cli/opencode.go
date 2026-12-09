package cli

import (
	"context"
	"encoding/json"
	"maps"
	"path/filepath"
)

const openCodeRoute = "local-opencode"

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
	return openCodeModels(listed), nil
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
