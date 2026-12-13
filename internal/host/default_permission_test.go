package host

import (
	"os"
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/tools"
)

func TestNewBotsStartWithFullAccess(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	service := team.NewService(team.NewRepository(r.home, nil), team.Config{Writer: r})
	r.SetTeam(service)
	call := func(caller team.Caller, endpoint string, body object) object {
		t.Helper()
		result := service.Call(ctx, caller, team.Request{Endpoint: endpoint, Payload: mustJSON(body)})
		if !result.OK || result.Value == nil {
			t.Fatalf("%s failed: %+v", endpoint, result.Error)
		}
		return obj(*result.Value)
	}

	unauthorized := service.Call(ctx, team.RemotePeer, team.Request{
		Endpoint: "create-bot", Payload: mustJSON(object{"name": "Remote peer"}),
	})
	if unauthorized.OK || unauthorized.Error == nil || unauthorized.Error.Code != "bot/refused" {
		t.Fatalf("a peer could create a Bot: %+v", unauthorized)
	}
	existing := call(team.BrowserOwner, "create-bot", object{"name": "Restricted"})
	existingID := str(existing["id"])
	call(team.BrowserOwner, "update-bot", object{"id": existingID, "permission": string(tools.ReadOnly)})
	web := call(team.BrowserOwner, "create-bot", object{"name": "Browser Bot"})
	phone := call(team.PhoneOwner, "create-bot", object{"name": "Phone Bot"})
	copy := call(team.BrowserOwner, "duplicate-bot", object{"id": existingID})

	state, err := loadState(ctx, r.home)
	if err != nil {
		t.Fatal(err)
	}
	if len(state.mainBotIDs()) != 1 {
		t.Fatalf("expected one Main Bot, got %v", state.mainBotIDs())
	}
	if got := str(state.bot(existingID)["permission"]); got != string(tools.ReadOnly) {
		t.Fatalf("existing Bot permission = %q, want read-only", got)
	}
	if got := r.defaultPreset(); got != string(tools.WorkspaceWrite) {
		t.Fatalf("profile default = %q, want workspace-write", got)
	}
	for _, id := range []string{state.mainBotIDs()[0], str(web["id"]), str(phone["id"]), str(copy["id"])} {
		if got := str(state.bot(id)["permission"]); got != string(tools.DangerFullAccess) {
			t.Errorf("Bot %q stored permission = %q, want full access", id, got)
		}
		mode, policy, err := r.set.Presets().Effective(ctx, id)
		if err != nil || mode != tools.DangerFullAccess || policy != tools.PolicyNever {
			t.Errorf("Bot %q first session permission = (%q, %q, %v), want full access", id, mode, policy, err)
		}
	}
}

func TestMigratedDefaultPermissionForNewCodexConversations(t *testing.T) {
	const legacyDefault = "(process.env.DSH_PERMISSION_MODE ?? 'danger-full-access') === 'danger-full-access' ? 'danger-full-access' : 'workspace-write'"
	for _, tt := range []struct {
		name       string
		configured string
		env        string
		sandbox    tools.SandboxMode
		policy     tools.Policy
	}{
		{"legacy default", legacyDefault, "", tools.DangerFullAccess, tools.PolicyNever},
		{"legacy restricted mode", legacyDefault, "workspace-write", tools.WorkspaceWrite, tools.PolicyAsk},
		{"explicit restricted preset", "read-only", "danger-full-access", tools.ReadOnly, tools.PolicyAsk},
	} {
		t.Run(tt.name, func(t *testing.T) {
			t.Setenv("DSH_PERMISSION_MODE", tt.env)
			if tt.env == "" {
				if err := os.Unsetenv("DSH_PERMISSION_MODE"); err != nil {
					t.Fatal(err)
				}
			}
			ctx := t.Context()
			home, err := store.OpenHome(ctx, t.TempDir())
			if err != nil {
				t.Fatal(err)
			}
			defer home.Close()
			if err := home.Write(ctx, func(tx *store.WriteTx) error {
				if err := tx.PutModelConfig("permission", mustJSON(object{"config": object{"defaultPreset": tt.configured}})); err != nil {
					return err
				}
				return tx.PutEntity("bots", "bot", mustJSON(object{"id": "bot", "name": "Codex", "model": "local-codex-cli/default"}))
			}); err != nil {
				t.Fatal(err)
			}
			r, err := Open(ctx, Config{Home: home})
			if err != nil {
				t.Fatal(err)
			}
			defer r.Close()
			service := team.NewService(team.NewRepository(home, nil), team.Config{Writer: r})
			r.SetTeam(service)

			state := service.Call(ctx, team.BrowserOwner, team.Request{Endpoint: "state"})
			if !state.OK {
				t.Fatalf("read team state: %+v", state.Error)
			}
			var view struct {
				Permissions struct{ DefaultPreset string }
			}
			if err := decode(mustJSON(*state.Value), &view); err != nil {
				t.Fatal(err)
			}
			if got := view.Permissions.DefaultPreset; got != string(tt.sandbox) {
				t.Errorf("team default = %q, want %q", got, tt.sandbox)
			}

			part, err := (teamView{r}).NewConversation(ctx, "bot", "")
			if err != nil {
				t.Fatal(err)
			}
			events, err := r.db.Read(ctx, part, 0)
			if err != nil {
				t.Fatal(err)
			}
			permission := (tools.Knobs{}).Fold(events)
			if permission.Preset == nil || *permission.Preset != string(tt.sandbox) ||
				permission.Sandbox == nil || *permission.Sandbox != tt.sandbox ||
				permission.Approval == nil || *permission.Approval != tt.policy {
				t.Errorf("new conversation did not record preset %q, sandbox %q and policy %q", tt.sandbox, tt.sandbox, tt.policy)
			}
			binding, ok := r.local.bind(ctx, part)
			if !ok || binding.Route != "local-codex-cli" || binding.Preset != cli.Preset(tt.sandbox) {
				t.Errorf("Codex binding route = %q, preset = %q, want local-codex-cli and %q", binding.Route, binding.Preset, tt.sandbox)
			}
		})
	}
}
