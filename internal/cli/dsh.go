package cli

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"slices"
)

// DSH snapshots its permission preset when a native session is created. Give
// each workspace and preset combination its own process so that concurrent
// Bot sessions cannot inherit one another's policy.
func (a *acpProto) startDSHACP() (*process, error) {
	preset := a.dshPreset
	if a.dshCatalog {
		preset = ReadOnly
	}
	approval := "ask"
	switch preset {
	case WorkspaceWrite:
	case ReadOnly, DangerFullAccess:
		approval = "never"
	default:
		return nil, coded(CodeError, fmt.Sprintf("DeepSeek Harness has no permission preset %q", preset))
	}

	scratch, err := os.MkdirTemp("", "godbot-dsh-acp-")
	if err != nil {
		return nil, err
	}
	patch := []map[string]any{
		{"id": "sandbox-policy", "disabled": false, "config": map[string]any{
			"mode": preset, "workspaceRoot": a.cwd, "additionalWritableRoots": []string{},
		}},
		{"id": "approval", "disabled": false, "config": map[string]any{"policy": approval}},
		{"id": "permission", "disabled": false, "config": map[string]any{
			"defaultPreset": preset,
			"presets":       map[Preset]any{preset: map[string]string{"sandbox": string(preset), "approval": approval}},
		}},
	}
	if a.dshCatalog {
		// Keep the configured providers and account. Redirect the ACP probe's
		// session data without changing the user's DSH home.
		patch = append(patch,
			map[string]any{"id": "session-persistence-jsonl", "config": map[string]any{"root": filepath.Join(scratch, "sessions")}},
			map[string]any{"id": "session-projection-cache", "disabled": true},
			map[string]any{"id": "session-query-sqlite", "config": map[string]any{"path": ":memory:", "openAt": "never"}},
		)
	}
	path := filepath.Join(scratch, "patch.json")
	data, err := json.Marshal(patch)
	if err == nil {
		err = os.WriteFile(path, data, 0o600)
	}
	if err != nil {
		_ = os.RemoveAll(scratch)
		return nil, err
	}
	launch := &Engine{Def: a.engine.Def, Launch: a.engine.Launch}
	if launch.Launch.Command == "" {
		launch.Def.Args = append(slices.Clone(launch.Def.Args), "--patch", path)
	} else {
		launch.Launch.Args = append(slices.Clone(launch.Launch.Args), "--patch", path)
	}
	proc, err := launch.startACP(a.cwd)
	if err != nil {
		_ = os.RemoveAll(scratch)
		return nil, err
	}
	go func() {
		<-proc.done
		_ = os.RemoveAll(scratch)
	}()
	return proc, nil
}
