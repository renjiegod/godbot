package host

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/team"
)

func TestWorkbenchUsageOnlySelectedBotAndAccount(t *testing.T) {
	// Stand in for both the local CLI and the packaged quota probe. No
	// installed account or real provider is involved, even on refresh.
	bin := t.TempDir()
	for name, script := range map[string]string{
		"codex": "exit 1",
		"python3": `[ "$4" = codex ] || exit 1
echo '{"status":"available","email":"test@example.test","accountKey":"private-key","plan":"Test plan","windows":[{"id":"5h","usedPercent":25}]}'`,
	} {
		if err := os.WriteFile(filepath.Join(bin, name), []byte("#!/bin/sh\n"+script+"\n"), 0700); err != nil {
			t.Fatal(err)
		}
	}
	t.Setenv("PATH", bin+string(os.PathListSeparator)+os.Getenv("PATH"))
	t.Setenv("HOME", bin)
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	if err := r.change(ctx, func(st *teamState) error {
		for _, id := range []string{"one", "two"} {
			st.objectField("bots")[id] = object{"id": id, "name": "Bot " + id, "sessionId": id + "-part", "model": "local-codex-cli/default"}
			st.touchEntity("bots", id)
		}
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	if _, err := r.home.Main.ExecContext(ctx, `INSERT INTO calls VALUES
 ('one-part#1:0:0','one-part',?1,'local-codex-cli','first-model sk-privatefixture','turn',0,10,0,0,2),
 ('two-part#1:0:0','two-part',?1,'local-codex-cli','other-model','turn',0,90,0,0,1)`, time.Now().Add(-time.Minute).UnixMilli()); err != nil {
		t.Fatal(err)
	}
	s := team.NewService(team.NewRepository(r.home, nil), team.Config{Context: r.ctx, Writer: r})
	r.SetTeam(s)
	call := func(endpoint string, fields object) object {
		result := team.ServeWorkbench(ctx, s.Call, team.Request{Endpoint: endpoint, Payload: mustJSON(fields)})
		if !result.OK || result.Value == nil {
			t.Fatalf("%s rejected: %+v", endpoint, result.Error)
		}
		var view object
		if err := decode(mustJSON(result.Value), &view); err != nil {
			t.Fatal(err)
		}
		return view
	}
	usage := call("local-agent-usage", object{"botId": "one", "refreshHistory": true})
	data := string(mustJSON(usage))
	if obj(usage["agent"])["route"] != "local-codex-cli" || obj(usage["bot"])["id"] != "one" ||
		!strings.Contains(data, "first-model sk-[hidden]") || strings.Contains(data, "other-model") ||
		strings.Contains(data, "configuredAccounts") || strings.Contains(data, "identity") {
		t.Fatalf("unexpected workbench usage response: %s", data)
	}
	fields := object{"botId": "one", "kind": "codex", "accountId": nil, "action": "provider-usage-refresh"}
	quota := call("workbench-bot-quota", fields)
	if quota["status"] != "unchecked" || quota["kind"] != "codex" || quota["accountId"] != nil {
		t.Fatalf("a passive read probed the account or selected the wrong account: %+v", quota)
	}
	fields["refresh"] = true
	quota = call("workbench-bot-quota", fields)
	if quota["status"] != "available" || quota["plan"] != "Test plan" || len(objects(quota["windows"])) != 1 ||
		strings.Contains(string(mustJSON(quota)), "private-key") || strings.Contains(string(mustJSON(quota)), "@example.test") {
		t.Fatalf("invalid refreshed quota: %+v", quota)
	}
	if result := s.Call(ctx, team.PhoneOwner, team.Request{Endpoint: "workbench-bot-quota", Payload: mustJSON(fields)}); result.OK || result.Error == nil || result.Error.Code != "bot/forbidden" {
		t.Fatal("an unscoped caller could use a workbench-only quota request")
	}
	for _, endpoint := range []string{"local-agent-quota", "provider-usage", "provider-usage-refresh", "dispatch"} {
		if result := team.ServeWorkbench(ctx, s.Call, team.Request{Endpoint: endpoint, Payload: mustJSON(fields)}); result.OK || result.Error == nil || result.Error.Code != "bot/forbidden" {
			t.Fatalf("an unrestricted %s request reached the target", endpoint)
		}
	}
}
