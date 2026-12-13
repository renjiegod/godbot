package cli

import (
	"context"
	"encoding/json"
	"maps"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
)

// ErrModelCatalogUnavailable means Antigravity returned a mode selector
// without its model catalog. A failed lookup should not replace cached models.
var ErrModelCatalogUnavailable = coded(llm.CodeTransport, "Antigravity could not load its model list. Check the connection and try again.")

// Only retry before a prompt can be dispatched. Reopen with the same options:
// an idle per-folder process exits on release, clearing its failed lookup.
// Other sessions sharing that process must be left alone.
func retryMissingCatalog[T any](ctx context.Context, diagnostic func(string, map[string]any), open func() (T, error)) (T, error) {
	result, err := open()
	for i, delay := range [...]time.Duration{time.Second, 3 * time.Second} {
		if err != ErrModelCatalogUnavailable {
			break
		}
		if cause := context.Cause(ctx); cause != nil {
			return result, cause
		}
		if diagnostic != nil {
			diagnostic("Antigravity model list unavailable, retrying", map[string]any{"retry": i + 1, "delayMs": delay.Milliseconds()})
		}
		agent.ReportRetry(ctx)
		select {
		case <-ctx.Done():
			return result, context.Cause(ctx)
		case <-time.After(delay):
		}
		if cause := context.Cause(ctx); cause != nil {
			return result, cause
		}
		result, err = open()
	}
	return result, err
}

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
	a.dshCatalog = e.Def.Route() == DSHRoute
	defer a.close(context.Background(), false)
	p, listed, err := a.openCatalog(ctx)
	if err != nil {
		return nil, err
	}
	defer a.closeCatalog(ctx, p, listed.SessionID)
	models := acpModels(listed)
	if e.Def.Route() == antigravityRoute && len(models) == 0 {
		return nil, ErrModelCatalogUnavailable
	}
	current := Model{ID: "default", Name: "CLI default"}
	setACPModelSettings(&current, listed.ConfigOptions)
	applyACPModelCatalogSettings(listed, models)
	if e.Def.ID == "antigravity" && !e.Def.Custom && configOptionOf(listed.ConfigOptions, "model") != nil {
		applyAntigravityVariantEfforts(listed, models)
		e.probeAntigravityModelSettings(ctx, cwd, listed.modelID(), models)
	}
	if openCode || a.dshCatalog {
		a.listACPModelSettings(ctx, p, listed, models)
	}
	if len(current.Efforts) > 0 || len(current.Options) > 0 {
		models = append([]Model{current}, models...)
	}
	return models, nil
}

func (a *acpProto) openCatalog(ctx context.Context) (*peer, acpSessionInfo, error) {
	var listed acpSessionInfo
	p, err := a.startPeer(ctx)
	if err != nil {
		return nil, listed, err
	}
	raw, err := a.newSession(ctx, p, OpenOptions{Cwd: a.cwd})
	if err != nil {
		return nil, listed, err
	}
	err = json.Unmarshal(raw, &listed)
	return p, listed, err
}

func (a *acpProto) closeCatalog(ctx context.Context, p *peer, sessionID string) {
	a.mu.Lock()
	closeSupported := a.caps.close
	a.mu.Unlock()
	if closeSupported && sessionID != "" {
		_, _ = p.request(ctx, "session/close", map[string]any{"sessionId": sessionID}, time.Second)
	}
}

func (listed acpSessionInfo) modelID() string {
	if option := configOptionOf(listed.ConfigOptions, "model"); option != nil {
		if value := decode[string](option.CurrentValue); value != "" {
			return value
		}
	}
	if listed.Models != nil {
		return listed.Models.CurrentModelID
	}
	return ""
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
		for _, value := range option.choices() {
			add(value.nativeValue(), value.Name, value.Description)
		}
	}
	if len(models) == 0 && listed.Models != nil {
		for _, model := range listed.Models.AvailableModels {
			add(model.ModelID, model.Name, model.Description)
		}
	}
	return models
}

func setACPModelSettings(model *Model, options []acpConfigOption) {
	model.Efforts = []Effort{}
	model.DefaultEffort = ""
	model.Options = nil
	if thought := configOptionOf(options, "thought_level"); thought != nil && thought.Type != "boolean" {
		seen := map[string]bool{"": true, "default": true}
		for _, choice := range thought.choices() {
			id := choice.nativeValue()
			if seen[id] {
				continue
			}
			seen[id] = true
			model.Efforts = append(model.Efforts, Effort{ID: id, Name: firstNonEmpty(choice.Name, id), Description: clipText(choice.Description, 240)})
			if thought.matches(id) {
				model.DefaultEffort = id
			}
		}
	}
	seen := map[string]bool{}
	for _, option := range options {
		if !option.isModelSetting() || seen[option.ID] {
			continue
		}
		setting := option.descriptor()
		if setting.Type == "select" && len(setting.Values) == 0 {
			continue
		}
		seen[option.ID] = true
		model.Options = append(model.Options, setting)
	}
}

func applyACPModelCatalogSettings(listed acpSessionInfo, models []Model) {
	current := listed.modelID()
	indices := make(map[string]int, len(models))
	for i := range models {
		if models[i].ID == current {
			setACPModelSettings(&models[i], listed.ConfigOptions)
		} else {
			indices[models[i].ID] = i
		}
	}
	if listed.Models == nil || configOptionOf(listed.ConfigOptions, "thought_level") == nil {
		return
	}
	// Some ACP agents include reasoning choices with the legacy model list.
	for _, entry := range listed.Models.AvailableModels {
		i, ok := indices[entry.ModelID]
		if !ok {
			continue
		}
		meta := entry.Meta
		if meta.SupportsReasoningEffort != nil && !*meta.SupportsReasoningEffort {
			models[i].Efforts = []Effort{}
			continue
		}
		seen := map[string]bool{"": true, "default": true}
		for _, level := range meta.ReasoningEfforts {
			if seen[level.Value] {
				continue
			}
			seen[level.Value] = true
			models[i].Efforts = append(models[i].Efforts, Effort{ID: level.Value, Name: firstNonEmpty(level.Label, level.Value)})
			if meta.ReasoningEffort == level.Value {
				models[i].DefaultEffort = level.Value
			}
		}
	}
}

// Antigravity lists its model families in the model select and the explicitly
// supported model/effort pairs in its backwards-compatible native catalog.
// Reading both avoids changing the account's model while building the picker.
func applyAntigravityVariantEfforts(listed acpSessionInfo, models []Model) {
	if listed.Models == nil || configOptionOf(listed.ConfigOptions, "model") == nil {
		return
	}
	levels := map[string]string{"none": "None", "low": "Low", "medium": "Medium", "high": "High", "xhigh": "Extra High", "max": "Max"}
	indices := make(map[string]int, len(models))
	for i, model := range models {
		indices[model.ID] = i
	}
	byFamily := make(map[string][]Effort, len(models))
	for _, entry := range listed.Models.AvailableModels {
		if _, exact := indices[entry.ModelID]; exact {
			continue
		}
		part := strings.LastIndexByte(entry.ModelID, '-')
		if part < 0 {
			continue
		}
		family, effort := entry.ModelID[:part], entry.ModelID[part+1:]
		if label := levels[effort]; label != "" {
			if !slices.ContainsFunc(byFamily[family], func(choice Effort) bool { return choice.ID == effort }) {
				byFamily[family] = append(byFamily[family], Effort{ID: effort, Name: label})
			}
		}
	}
	for family, efforts := range byFamily {
		if index, ok := indices[family]; ok && models[index].Efforts == nil {
			models[index].Efforts = efforts
		}
	}
}

func (e *Engine) probeAntigravityModelSettings(ctx context.Context, cwd, current string, models []Model) {
	// A temporary directory can use the signed-in keychain account while keeping
	// model switches and conversation files out of the normal CLI profile.
	if len(models) < 2 || e.Launch.Account != nil || e.Launch.guest != nil {
		return
	}
	profile, err := os.MkdirTemp("", "godbot-agy-options-")
	if err != nil {
		return
	}
	defer os.RemoveAll(profile)
	probe := &Engine{Def: e.Def, Launch: e.Launch}
	probe.Def.Args = append(slices.Clone(probe.Def.Args), "--gemini-dir", profile, "--app-data-dir", "antigravity-cli")
	a := newACPProto(probe, cwd)
	defer a.close(context.Background(), false)
	p, listed, err := a.openCatalog(ctx)
	if err != nil {
		return
	}
	defer a.closeCatalog(ctx, p, listed.SessionID)
	discovered := acpModels(listed)
	indices := make(map[string]int, len(models))
	for i := range models {
		indices[models[i].ID] = i
	}
	if len(discovered) != len(models) {
		return
	}
	for _, model := range discovered {
		if _, ok := indices[model.ID]; !ok {
			return
		}
	}
	applyACPModelCatalogSettings(listed, discovered)
	a.listACPModelSettings(ctx, p, listed, discovered)
	for _, model := range discovered {
		if model.ID == current {
			continue
		}
		i := indices[model.ID]
		if model.Efforts != nil && compatibleACPEfforts(models[i].Efforts, model.Efforts) {
			models[i].Efforts = model.Efforts
		}
		models[i].Options = model.Options
	}
}

func compatibleACPEfforts(account, probe []Effort) bool {
	if account == nil {
		return true
	}
	if len(account) != len(probe) {
		return false
	}
	for _, effort := range account {
		if !slices.ContainsFunc(probe, func(candidate Effort) bool { return candidate.ID == effort.ID }) {
			return false
		}
	}
	return true
}

// Used only with a disposable CLI profile. Model switches read their options
// without sending a conversation prompt.
func (a *acpProto) listACPModelSettings(ctx context.Context, p *peer, listed acpSessionInfo, models []Model) {
	option := configOptionOf(listed.ConfigOptions, "model")
	if option == nil || listed.SessionID == "" {
		return
	}
	current := listed.modelID()
	for i := range models {
		if models[i].ID == current {
			continue
		}
		raw, err := p.request(ctx, "session/set_config_option", map[string]any{
			"sessionId": listed.SessionID, "configId": option.ID, "value": models[i].ID,
		}, 5*time.Second)
		if err != nil {
			if ctx.Err() != nil || DeliveryUnknown(err) {
				return
			}
			continue
		}
		reply := decode[acpSessionInfo](raw)
		if reply.modelID() == models[i].ID {
			setACPModelSettings(&models[i], a.modelConfigOptions(reply.ConfigOptions))
		}
	}
}
