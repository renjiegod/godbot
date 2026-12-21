package githublogin

import "testing"

func TestOptionalGitHubConfiguration(t *testing.T) {
	if p, err := New(Settings{}, nil); p != nil || err != nil {
		t.Fatal("unconfigured GitHub login should be disabled")
	}
	base := Settings{ClientID: "fixture", ClientSecret: "test-secret", CallbackURL: "https://relay.test" + CallbackPath}
	if p, err := New(base, nil); p == nil || err != nil {
		t.Fatalf("valid settings: %v", err)
	}
	for _, bad := range []Settings{
		{ClientID: base.ClientID},
		{ClientID: base.ClientID, ClientSecret: base.ClientSecret, CallbackURL: "http://relay.test" + CallbackPath},
		{ClientID: base.ClientID, ClientSecret: base.ClientSecret, CallbackURL: base.CallbackURL + "?next=/"},
		{ClientID: base.ClientID, ClientSecret: base.ClientSecret, CallbackURL: base.CallbackURL + "#end"},
		{ClientID: base.ClientID, ClientSecret: base.ClientSecret, CallbackURL: "https://relay.test/path"},
	} {
		if p, err := New(bad, nil); p != nil || err == nil {
			t.Fatal("invalid provider configuration enabled GitHub login")
		}
	}
}
