package cli

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"maps"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"time"
)

const cursorModelCatalog = "cursor/list_available_models"

// Cursor applies model controls to the entire ACP process and saves them as CLI
// defaults. Give each Godbot conversation its own preferences while leaving its
// real native conversation store accessible for session/load.
func (e *Engine) startCursorACP(cwd string, catalog bool) (_ *process, _ func(), err error) {
	env, err := e.env(nil)
	if err != nil {
		return nil, nil, err
	}
	values := make(map[string]string, len(env))
	for _, entry := range env {
		key, value, _ := strings.Cut(entry, "=")
		values[key] = value
	}
	source := strings.TrimSpace(values["CURSOR_CONFIG_DIR"])
	if source == "" {
		if xdg := strings.TrimSpace(values["XDG_CONFIG_HOME"]); xdg != "" {
			source = filepath.Join(xdg, "cursor")
		} else {
			source = filepath.Join(values["HOME"], ".cursor")
		}
	}
	if !filepath.IsAbs(source) {
		return nil, nil, errors.New("the Cursor configuration directory must be an absolute path")
	}
	profile, err := os.MkdirTemp("", "godbot-cursor-")
	if err != nil {
		return nil, nil, err
	}
	clean := func() { _ = os.RemoveAll(profile) }
	defer func() {
		if err != nil {
			clean()
		}
	}()
	config := filepath.Join(profile, "config")
	if err := os.Mkdir(config, 0o700); err != nil {
		return nil, nil, err
	}
	files := []string{"cli-config.json", "acp-config.json"}
	if !catalog {
		files = append(files, "hooks.json", "mcp.json", "mcp-auth.json", "mcp-approvals.json", "mcp-disabled.json", "mcp-inline-auth.json")
	}
	for _, name := range files {
		data, err := os.ReadFile(filepath.Join(source, name))
		if errors.Is(err, os.ErrNotExist) {
			continue
		}
		if err != nil {
			return nil, nil, fmt.Errorf("read Cursor %s: %w", name, err)
		}
		if err := os.WriteFile(filepath.Join(config, name), data, 0o600); err != nil {
			return nil, nil, err
		}
	}
	launch := e.Launch
	launch.Env = make(map[string]string, len(e.Launch.Env)+2)
	maps.Copy(launch.Env, e.Launch.Env)
	launch.Env["CURSOR_CONFIG_DIR"] = config
	if catalog {
		// Older agents require session/new to list models. Keep that probe out
		// of both native conversation stores, without starting an inference.
		launch.Env["CURSOR_DATA_DIR"] = filepath.Join(profile, "data")
	} else {
		sessions := filepath.Join(source, "acp-sessions")
		if err := os.MkdirAll(sessions, 0o700); err != nil {
			return nil, nil, err
		}
		if err := os.Symlink(sessions, filepath.Join(config, "acp-sessions")); err != nil {
			return nil, nil, err
		}
	}
	// User-authored ACP agents and skills still resolve in the same profile,
	// including read-only catalog/command discovery probes.
	for _, name := range []string{"agents", "plugins", "skills", "skills-cursor"} {
		path := filepath.Join(source, name)
		if _, err := os.Stat(path); errors.Is(err, os.ErrNotExist) {
			continue
		} else if err != nil {
			return nil, nil, err
		}
		if err := os.Symlink(path, filepath.Join(config, name)); err != nil {
			return nil, nil, err
		}
	}
	probe := &Engine{Def: e.Def, Launch: launch}
	proc, err := probe.startACP(cwd)
	if err != nil {
		return nil, nil, err
	}
	return proc, clean, nil
}

// Use the CLI's complete parameterized catalog. Older Cursor builds can still
// advertise their available models through the standard session/new reply.
func (e *Engine) listCursorModels(ctx context.Context, cwd string) ([]Model, error) {
	if !filepath.IsAbs(cwd) {
		return nil, coded(CodeError, "a local workspace directory is required to list Cursor CLI models")
	}
	if err := context.Cause(ctx); err != nil {
		return nil, err
	}
	a := newACPProto(e, cwd)
	a.cursorCatalog = true
	defer a.close(context.Background(), false)
	p, err := a.startPeer(ctx)
	if err != nil {
		return nil, err
	}
	raw, _ := p.request(ctx, cursorModelCatalog, map[string]any{}, 15*time.Second)
	catalog := decode[struct {
		Models []struct {
			Value   string            `json:"value"`
			Name    string            `json:"name"`
			Options []acpConfigOption `json:"configOptions"`
		} `json:"models"`
	}](raw)
	models := make([]Model, 0, len(catalog.Models)+1)
	seen := map[string]bool{"": true, "default": true}
	for _, entry := range catalog.Models {
		if seen[entry.Value] {
			continue
		}
		seen[entry.Value] = true
		model := Model{ID: entry.Value, Name: firstNonEmpty(entry.Name, entry.Value)}
		setACPModelSettings(&model, a.modelConfigOptions(entry.Options))
		models = append(models, model)
	}
	raw, err = a.newSession(ctx, p, OpenOptions{Cwd: cwd})
	if err != nil {
		if len(models) > 0 {
			return models, nil
		}
		return nil, err
	}
	var listed acpSessionInfo
	if err := json.Unmarshal(raw, &listed); err != nil {
		if len(models) > 0 {
			return models, nil
		}
		return nil, err
	}
	defer a.closeCatalog(ctx, p, listed.SessionID)
	listed.ConfigOptions = a.modelConfigOptions(listed.ConfigOptions)
	if len(models) == 0 {
		models = acpModels(listed)
		applyACPModelCatalogSettings(listed, models)
		a.listACPModelSettings(ctx, p, listed, models)
	} else {
		current := listed.modelID()
		for i := range models {
			if models[i].ID == current {
				setACPModelSettings(&models[i], listed.ConfigOptions)
				break
			}
		}
	}
	current := Model{ID: "default", Name: "CLI default"}
	setACPModelSettings(&current, listed.ConfigOptions)
	if len(current.Efforts) > 0 || len(current.Options) > 0 {
		models = append([]Model{current}, models...)
	}
	return models, nil
}

// Cursor labels both the independent On/Off Thinking control and the named
// effort selector thought_level on some families. Keep both controls distinct.
func cursorModelConfigOptions(options []acpConfigOption) {
	thinking := acpConfigByID(options, "thinking")
	if thinking == nil || thinking.Type != "select" || thinking.category() != "thought_level" ||
		len(thinking.choices()) != 2 || !thinking.accepts("false") || !thinking.accepts("true") {
		return
	}
	for _, option := range options {
		if option.ID != thinking.ID && option.Type == "select" && option.category() == "thought_level" {
			thinking.Category = "model_config"
			return
		}
	}
}

// The legacy picker stored a single native variant id. When the agent now
// advertises the family and separate controls, restore that exact combination.
func (s *acpSession) cursorVariant(model string) (string, map[string]string) {
	family, suffix, hasParams := strings.Cut(model, "[")
	if !hasParams || !strings.HasSuffix(suffix, "]") {
		return model, nil
	}
	s.proto.mu.Lock()
	choice := configOptionOf(s.configOptions, "model")
	s.proto.mu.Unlock()
	if choice == nil || choice.accepts(model) || !choice.accepts(family) {
		return model, nil
	}
	params := map[string]string{}
	body := strings.TrimSuffix(suffix, "]")
	if body == "" {
		return family, params
	}
	for pair := range strings.SplitSeq(body, ",") {
		id, value, ok := strings.Cut(pair, "=")
		if !ok || id == "" || value == "" || params[id] != "" {
			return model, nil
		}
		params[id] = value
	}
	return family, params
}

func (s *acpSession) configureCursorVariant(ctx context.Context, params map[string]string, explicitEffort string) error {
	for _, id := range slices.Sorted(maps.Keys(params)) {
		s.proto.mu.Lock()
		option := acpConfigByID(s.configOptions, id)
		s.proto.mu.Unlock()
		value := params[id]
		if option != nil && option.category() == "thought_level" {
			if explicitEffort == "" {
				if err := s.applyEffort(ctx, value); err != nil {
					return err
				}
			}
			continue
		}
		if err := s.configureModelOption(ctx, id, value); err != nil {
			return err
		}
	}
	return nil
}
