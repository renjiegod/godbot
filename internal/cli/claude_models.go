package cli

import (
	"context"
	"encoding/json"
	"slices"
	"strings"
)

const (
	claudeThinkingOption  = "thinking"
	claudeUltracodeOption = "ultracode"
)

type claudeModelInfo struct {
	Value                 string   `json:"value"`
	DisplayName           string   `json:"displayName"`
	ResolvedModel         string   `json:"resolvedModel"`
	Description           string   `json:"description"`
	SupportedEffortLevels []string `json:"supportedEffortLevels"`
	SupportsEffort        *bool    `json:"supportsEffort"`
	SupportsFastMode      bool     `json:"supportsFastMode"`
	SupportsThinkingOff   bool     `json:"supportsThinkingOff"`
}

type claudeSettings struct {
	Applied struct {
		Model              string `json:"model"`
		Effort             string `json:"effort"`
		Ultracode          bool   `json:"ultracode"`
		UltracodeAvailable bool   `json:"ultracodeAvailable"`
		UltracodeRequested bool   `json:"ultracodeRequested"`
	} `json:"applied"`
	Effective struct {
		FastMode              bool  `json:"fastMode"`
		AlwaysThinkingEnabled *bool `json:"alwaysThinkingEnabled"`
	} `json:"effective"`
}

func (e *Engine) listClaudeModels(ctx context.Context, cwd string) ([]Model, error) {
	probe := &Engine{Def: e.Def, Launch: e.Launch}
	if probe.Launch.Command == "" {
		probe.Def.Args = append(slices.Clone(probe.Def.Args), "--no-session-persistence")
	} else {
		probe.Launch.Args = append(slices.Clone(probe.Launch.Args), "--no-session-persistence")
	}
	proto := newClaudeProto(probe)
	opened, err := proto.open(ctx, OpenOptions{Cwd: cwd}, func(rawEvent) {})
	if err != nil {
		return nil, err
	}
	defer opened.release(context.Background(), false)
	session := opened.(*claudeSession)
	raw, err := session.control(ctx, map[string]any{"subtype": "initialize"})
	if err != nil {
		return nil, err
	}
	var metadata struct {
		Models []claudeModelInfo `json:"models"`
	}
	if err := json.Unmarshal(raw, &metadata); err != nil {
		return nil, err
	}
	// Older CLIs can return an empty catalog while loading their account.
	if len(metadata.Models) == 0 {
		return nil, coded(CodeModel, "Claude Code did not return its model catalog")
	}
	applied, settingsErr := session.readSettings(ctx)
	defaultSettings := applied
	seen := map[string]bool{"": true}
	models := make([]Model, 0, len(metadata.Models))
	for _, entry := range metadata.Models {
		if seen[entry.Value] {
			continue
		}
		seen[entry.Value] = true
		if entry.Value == "default" {
			if model := defaultSettings.Applied.Model; model != "" && !strings.EqualFold(model, entry.ResolvedModel) {
				for _, reported := range metadata.Models {
					if strings.EqualFold(model, firstNonEmpty(reported.ResolvedModel, reported.Value)) {
						entry = reported
						break
					}
				}
				entry.Value = "default"
				entry.Description = "Use Claude Code's current default (" + model + ")"
			}
			models = append(models, claudeCatalogModel(entry, defaultSettings))
			continue
		}
		// Claude supplies capability flags with each model. Applied defaults
		// come from the running CLI, after selecting that model in this probe.
		matches := strings.EqualFold(applied.Applied.Model, firstNonEmpty(entry.ResolvedModel, entry.Value))
		if !matches && settingsErr == nil {
			if err := session.retune(ctx, entry.Value); err == nil {
				applied, _ = session.readSettings(ctx)
			}
		}
		models = append(models, claudeCatalogModel(entry, applied))
	}
	return models, nil
}

func claudeCatalogModel(entry claudeModelInfo, settings claudeSettings) Model {
	model := Model{ID: entry.Value, Name: firstNonEmpty(entry.DisplayName, entry.Value), Description: clipText(entry.Description, 240)}
	if entry.Value == "default" {
		model.Name = "CLI default"
	}
	same := entry.Value == "default" || strings.EqualFold(settings.Applied.Model, firstNonEmpty(entry.ResolvedModel, entry.Value))
	if entry.SupportsEffort == nil || *entry.SupportsEffort {
		seen := map[string]bool{"": true, "default": true}
		for _, level := range entry.SupportedEffortLevels {
			if seen[level] {
				continue
			}
			seen[level] = true
			model.Efforts = append(model.Efforts, Effort{ID: level, Name: claudeEffortName(level)})
			if same && settings.Applied.Effort == level {
				model.DefaultEffort = level
			}
		}
	}
	if entry.SupportsFastMode {
		speed := "standard"
		if same && settings.Effective.FastMode {
			speed = "fast"
		}
		model.Options = append(model.Options, ModelOption{ID: SpeedOption, Type: "select", Name: "Speed", DefaultValue: speed, Values: []OptionValue{
			{ID: "standard", Name: "Standard", Native: false},
			{ID: "fast", Name: "Fast", Description: "Faster output with higher usage costs", Native: true},
		}})
	}
	if entry.SupportsThinkingOff {
		enabled := !same || settings.Effective.AlwaysThinkingEnabled == nil || *settings.Effective.AlwaysThinkingEnabled
		model.Options = append(model.Options, ModelOption{ID: claudeThinkingOption, Type: "toggle", Name: "Thinking", DefaultValue: enabled})
	}
	if same && settings.Applied.UltracodeAvailable {
		model.Options = append(model.Options, ModelOption{ID: claudeUltracodeOption, Type: "toggle", Name: "Ultracode", DefaultValue: settings.Applied.UltracodeRequested})
	}
	return model
}

func claudeEffortName(level string) string {
	switch level {
	case "low":
		return "Low"
	case "medium":
		return "Medium"
	case "high":
		return "High"
	case "xhigh":
		return "Extra High"
	case "max":
		return "Max"
	}
	return level
}

func (s *claudeSession) readSettings(ctx context.Context) (claudeSettings, error) {
	var settings claudeSettings
	raw, err := s.control(ctx, map[string]any{"subtype": "get_settings"})
	if err == nil {
		err = json.Unmarshal(raw, &settings)
	}
	return settings, err
}
