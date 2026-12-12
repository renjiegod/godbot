package cli

import (
	"context"
	"encoding/json"
	"fmt"
	"maps"
	"slices"
	"strings"
	"time"
)

func (a *acpProto) modelConfigOptions(options []acpConfigOption) []acpConfigOption {
	if a.engine.Def.Route() == CursorRoute {
		cursorModelConfigOptions(options)
	}
	return options
}

func (o acpConfigOption) category() string {
	category := firstNonEmpty(o.Category, o.ID)
	switch category {
	case "thinking", "effort", "effortLevel", "reasoning_effort", "reasoningEffort":
		return "thought_level"
	}
	if o.ID == "effortLevel" && (category == "reasoning" || category == "model_config") {
		return "thought_level"
	}
	return category
}

func (o acpConfigOption) isModelSetting() bool {
	if o.ID == "" || o.ID == "mode" || o.ID == "model" || o.ID == "autopilot" {
		return false
	}
	switch o.category() {
	case "model_config", "speed":
		return o.Type == "select" || o.Type == "boolean" || (o.Type == "" && len(o.Options) > 0)
	case "thought_level":
		return o.Type == "boolean"
	}
	return false
}

const acpEmptyValue = "_acp/empty"

func acpValueID(value string) string {
	if value == "" {
		return acpEmptyValue
	}
	if strings.HasPrefix(value, "_acp/") {
		return "_acp/" + value
	}
	return value
}

func (o acpConfigOption) descriptor() ModelOption {
	modelOption := ModelOption{ID: o.ID, Name: firstNonEmpty(o.Name, o.ID), Description: clipText(o.Description, 240)}
	if o.Type == "boolean" {
		modelOption.Type = "toggle"
		if current := decode[*bool](o.CurrentValue); current != nil {
			modelOption.DefaultValue = *current
		}
		return modelOption
	}
	modelOption.Type = "select"
	seen := map[string]bool{}
	current := decode[*string](o.CurrentValue)
	for _, choice := range o.choices() {
		native := choice.nativeValue()
		id := acpValueID(native)
		if seen[id] {
			continue
		}
		seen[id] = true
		modelOption.Values = append(modelOption.Values, OptionValue{
			ID: id, Name: firstNonEmpty(choice.Name, native, "Default"),
			Description: clipText(choice.Description, 240), Native: native,
		})
		if current != nil && *current == native {
			modelOption.DefaultValue = id
		}
	}
	return modelOption
}

func (o acpConfigOption) accepts(value any) bool {
	if o.Type == "boolean" {
		_, ok := value.(bool)
		return ok
	}
	text, ok := value.(string)
	return ok && slices.ContainsFunc(o.choices(), func(choice acpOptionValue) bool {
		return choice.nativeValue() == text
	})
}

func (o acpConfigOption) matches(value any) bool {
	switch value := value.(type) {
	case string:
		current := decode[*string](o.CurrentValue)
		return current != nil && *current == value
	case bool:
		current := decode[*bool](o.CurrentValue)
		return current != nil && *current == value
	}
	return false
}

func acpConfigByID(options []acpConfigOption, id string) *acpConfigOption {
	idx := slices.IndexFunc(options, func(option acpConfigOption) bool { return option.ID == id })
	if idx < 0 {
		return nil
	}
	return &options[idx]
}

// Some agents acknowledge set_config_option before sending the new values in
// config_option_update. Wait for the exact value, with the turn's cancellation.
func (s *acpSession) awaitConfigOption(ctx context.Context, id string, value any) bool {
	ctx, cancel := context.WithTimeout(ctx, 2*time.Second)
	defer cancel()
	a := s.proto
	for {
		a.mu.Lock()
		if option := acpConfigByID(s.configOptions, id); option != nil && option.matches(value) {
			a.mu.Unlock()
			return true
		}
		if s.configChanged == nil {
			s.configChanged = make(chan struct{})
		}
		changed := s.configChanged
		a.mu.Unlock()
		select {
		case <-changed:
		case <-ctx.Done():
			return false
		}
	}
}

// configureTurn confirms model settings before the runner records the input as sent.
// Missing picks leave the agent's own defaults in effect.
func (s *acpSession) configureTurn(ctx context.Context, effort string, options map[string]any) error {
	if err := s.applyEffort(ctx, effort); err != nil {
		return err
	}
	for _, id := range slices.Sorted(maps.Keys(options)) {
		if value := options[id]; value != nil {
			if err := s.configureModelOption(ctx, id, value); err != nil {
				return err
			}
		}
	}
	a := s.proto
	a.mu.Lock()
	defer a.mu.Unlock()
	if effort != "" {
		if option := configOptionOf(s.configOptions, "thought_level"); option == nil || !option.matches(effort) {
			return coded(CodeModel, "the ACP agent did not retain the selected thinking level")
		}
	}
	for id, value := range options {
		if value != nil {
			if option := acpConfigByID(s.configOptions, id); option == nil || !option.matches(value) {
				return coded(CodeModel, fmt.Sprintf("the ACP agent did not retain the selected %s option", id))
			}
		}
	}
	return nil
}

func (s *acpSession) configureModelOption(ctx context.Context, id string, value any) error {
	a := s.proto
	a.mu.Lock()
	option := acpConfigByID(s.configOptions, id)
	p, session := a.peer, s.sessionID
	a.mu.Unlock()
	if p == nil {
		return coded(CodeExit, "the ACP agent disconnected during configuration")
	}
	if option == nil || !option.isModelSetting() || !option.accepts(value) {
		return coded(CodeModel, fmt.Sprintf("the ACP agent does not offer the selected %s option", id))
	}
	if option.matches(value) {
		return nil
	}
	raw, err := p.request(ctx, "session/set_config_option", map[string]any{
		"sessionId": session, "configId": id, "value": value,
	}, 15*time.Second)
	if err != nil {
		return fmt.Errorf("the ACP agent refused the selected %s option: %w", id, mapACPError(err))
	}
	var reply acpSessionInfo
	if err := json.Unmarshal(raw, &reply); err != nil {
		return err
	}
	if reply.ConfigOptions == nil && s.awaitConfigOption(ctx, id, value) {
		return nil
	}
	a.mu.Lock()
	defer a.mu.Unlock()
	if reply.ConfigOptions != nil {
		s.configOptions = a.modelConfigOptions(reply.ConfigOptions)
	}
	if current := acpConfigByID(s.configOptions, id); current == nil || !current.matches(value) {
		return coded(CodeModel, fmt.Sprintf("the ACP agent did not confirm the selected %s option", id))
	}
	return nil
}
