package cli

import (
	"context"
	"time"
)

// OpenCodeRoute is the registered route for the OpenCode ACP agent.
const OpenCodeRoute = "local-opencode"

func listOpenCodeEfforts(ctx context.Context, p *peer, listed acpSessionInfo, models []Model) error {
	modelOption := configOptionOf(listed.ConfigOptions, "model")
	if modelOption == nil || listed.SessionID == "" {
		return nil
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
				return err
			}
			continue
		}
		options := decode[acpSessionInfo](raw).ConfigOptions
		if selected := configOptionOf(options, "model"); selected != nil && decode[string](selected.CurrentValue) == models[i].ID {
			models[i].Efforts = openCodeEfforts(options)
		}
	}
	return context.Cause(ctx)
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
