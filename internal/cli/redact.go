package cli

import (
	"encoding/json"
	"slices"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/secrets"
)

// emit runs under the session lock. Keep only a possible credential prefix
// between deltas. Usage and progress notifications may interleave the text.
func (r *redactor) emit(e Event, send func(Event)) {
	if len(r.mask) != 0 {
		text := e.Type == EventText || e.Type == EventThought
		bg := e.Background != nil && e.Background.Of == "text"
		last := r.pending
		if last.Type != "" && (text || bg || e.Type == EventDone || e.Type == EventDisconnected || e.Type == EventRequest || e.Background != nil) {
			r.pending = Event{}
			switch {
			case text && e.Type == last.Type && e.TextKey == last.TextKey:
				e.Text = last.Text + e.Text
			case bg && last.Background != nil:
				copy := *e.Background
				copy.Text = last.Background.Text + copy.Text
				e.Background = &copy
			default:
				send(r.event(last))
			}
		}
		if text {
			safe, tail := r.mask.Split(e.Text)
			if tail != "" {
				r.pending = Event{Type: e.Type, TurnID: e.TurnID, NativeTurnID: e.NativeTurnID, TextKey: e.TextKey, Text: tail}
			}
			e.Text = safe
		} else if bg {
			copy := *e.Background
			safe, tail := r.mask.Split(copy.Text)
			if tail != "" {
				r.pending = Event{Type: e.Type, TurnID: e.TurnID, NativeTurnID: e.NativeTurnID, Background: &BackgroundOutput{Of: "text", Text: tail}}
			}
			copy.Text = safe
			e.Background = &copy
		}
	}
	send(r.event(e))
}

func (r *redactor) tool(source *ToolEvent) *ToolEvent {
	if source == nil {
		return nil
	}
	// Summary is deliberately absent from the JSON wire representation.
	tool := maskObject(r.mask, source)
	// Identifiers and state drive the protocol even if a short credential
	// happens to match part of their spelling.
	tool.ID, tool.Status, tool.Kind = source.ID, source.Status, source.Kind
	tool.Summary = r.mask.Redact(source.Summary)
	id := source.ID
	delta := r.tools[id] + source.OutputDelta
	delete(r.tools, id)
	if delta != "" {
		switch source.Status {
		case "running", "started", "updated", "pending":
			safe, tail := r.mask.Split(delta)
			tool.OutputDelta = safe
			if tail != "" {
				if r.tools == nil {
					r.tools = map[string]string{}
				}
				r.tools[id] = tail
			}
		default:
			tool.OutputDelta = r.mask.Command(delta)
		}
	}
	return tool
}

// Decode escaped strings in native tool arguments and results before masking.
func maskObject[T any](m secrets.Masker, src *T) *T {
	raw, err := json.Marshal(src)
	var v T
	if err == nil && json.Unmarshal(secrets.RedactJSON(raw, m.Command), &v) == nil {
		return &v
	}
	return new(T)
}

func (r *redactor) tasks(tasks []BackgroundTask) []BackgroundTask {
	if len(r.mask) == 0 {
		return tasks
	}
	out := slices.Clone(tasks)
	for i, task := range out {
		out[i].Title = r.mask.Command(task.Title)
		out[i].Command = r.mask.Command(task.Command)
		out[i].Agent = r.mask.Command(task.Agent)
	}
	return out
}

func maskFailure(mask secrets.Masker, failure *llm.Failure) *llm.Failure {
	if failure == nil {
		return nil
	}
	copy := *failure
	copy.Message = mask.Command(copy.Message)
	copy.RequestID = mask.Command(copy.RequestID)
	return &copy
}

func maskedError(mask secrets.Masker, err error) error {
	if err == nil || len(mask) == 0 || mask.Command(err.Error()) == err.Error() {
		return err
	}
	return maskFailure(mask, Classify(err, ""))
}
