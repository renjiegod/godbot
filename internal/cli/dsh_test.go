package cli

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"testing"
)

const (
	dshFlash    = `["deepseek-official","deepseek-v4-flash"]`
	dshReasoner = `["custom-proxy","reasoner/primary"]`
)

func TestDSHCatalogDiscoversModelEfforts(t *testing.T) {
	cwd := t.TempDir()
	launch := fakeLaunch(t, "fake-dsh-acp.mjs")
	engine, err := NewEngine(definition(t, DSHRoute), launch)
	must(t, err)
	t.Cleanup(func() { _ = engine.Close(context.Background()) })
	models, err := engine.ListModels(context.Background(), cwd)
	must(t, err)
	mustEqual(t, "model count", len(models), 3)
	mustEqual(t, "default model", models[0].ID, "default")
	mustEqual(t, "default effort", models[0].DefaultEffort, "high")
	mustEqual(t, "Flash model ID", models[1].ID, dshFlash)
	mustEqual(t, "Flash effort count", len(models[1].Efforts), 4)
	mustEqual(t, "Flash max effort", models[1].Efforts[3].ID, "max")
	mustEqual(t, "Reasoner model ID", models[2].ID, dshReasoner)
	mustEqual(t, "Reasoner default effort", models[2].DefaultEffort, "medium")
	mustEqual(t, "Reasoner effort count", len(models[2].Efforts), 2)
	if _, err := os.Stat(filepath.Join(cwd, ".fixture-dsh")); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("catalog persisted a session in the regular store: %v", err)
	}
}

func TestDSHResumeKeepsNativeModelEffort(t *testing.T) {
	ctx := context.Background()
	cwd := t.TempDir()
	launch := fakeLaunch(t, "fake-dsh-acp.mjs")
	s, r := open(t, DSHRoute, launch, OpenOptions{Cwd: cwd, Model: dshReasoner, Effort: "high", Preset: ReadOnly})
	id := s.NativeID()
	mustEqual(t, "ACP resume capability", s.Capabilities().Resume, true)
	want := dshTestSession{Model: dshReasoner, Effort: "high", Preset: ReadOnly}
	assertDSHTestSession(t, s, r, "fresh", want)
	must(t, s.Close(ctx))

	resumed, r := open(t, DSHRoute, launch, OpenOptions{Cwd: cwd, ResumeID: id, Preset: ReadOnly})
	mustEqual(t, "resumed native session", resumed.NativeID(), id)
	assertDSHTestSession(t, resumed, r, "resumed", want)
}

func TestDSHWorkersKeepPermissionPresetsSeparate(t *testing.T) {
	ctx := context.Background()
	cwd := t.TempDir()
	engine, err := NewEngine(definition(t, DSHRoute), fakeLaunch(t, "fake-dsh-acp.mjs"))
	must(t, err)
	t.Cleanup(func() { _ = engine.Close(ctx) })
	for _, preset := range []Preset{ReadOnly, WorkspaceWrite} {
		r := newRecorder()
		session, err := engine.Open(ctx, OpenOptions{Cwd: cwd, Preset: preset}, r.add)
		must(t, err)
		t.Cleanup(func() { _ = session.Close(ctx) })
		assertDSHTestSession(t, session, r, string(preset), dshTestSession{Model: dshFlash, Effort: "high", Preset: preset})
	}
}

type dshTestSession struct {
	Model  string
	Effort string
	Preset Preset
}

func assertDSHTestSession(t *testing.T, s *Session, r *recorder, turn string, want dshTestSession) {
	t.Helper()
	start(t, s, turn, "Report your model and session configuration.")
	r.wait(t, turn+" completed", is(EventDone, turn))
	var got dshTestSession
	must(t, json.Unmarshal([]byte(turnText(r, turn)), &got))
	mustEqual(t, turn+" native configuration", got, want)
}
