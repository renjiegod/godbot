package secrets

import (
	"bytes"
	"strings"
	"testing"
	"time"
)

func intakeFixture() IntakeScope {
	return IntakeScope{Bot: "a", Session: "first", Turn: 7, Name: "APP_TOKEN", Purpose: "Fixture"}
}

func stageFixture(t *testing.T, pool *Intakes, scope IntakeScope, value string) string {
	t.Helper()
	ticket, err := pool.Begin(scope)
	if err != nil {
		t.Fatal(err)
	}
	receipt, err := StageInput(ticket, strings.NewReader(value+"\n"))
	if err != nil || !writeReceipt.MatchString(receipt) || strings.Contains(ticket+receipt, value) {
		t.Fatal("unexpected helper output")
	}
	pool.mu.Lock()
	defer pool.mu.Unlock()
	if p := pool.pending[scope.Session]; p == nil || len(p.sealed) == 0 || bytes.Contains(p.sealed, []byte(value)) {
		t.Fatal("the intake must hold only sealed data")
	}
	return receipt
}

func TestSecretIntakeScopeAndOneTimeReceipt(t *testing.T) {
	var pool Intakes
	defer pool.Close()
	scope := intakeFixture()
	const synthetic = "issuer/fixture-not-a-key"
	receipt := stageFixture(t, &pool, scope, synthetic)
	for _, change := range []func(*IntakeScope){
		func(s *IntakeScope) { s.Bot = "b" },
		func(s *IntakeScope) { s.Session = "different" },
		func(s *IntakeScope) { s.Turn++ },
		func(s *IntakeScope) { s.Name = "OTHER_TOKEN" },
		func(s *IntakeScope) { s.Purpose = "Other" },
	} {
		wrong := scope
		change(&wrong)
		if value, err := pool.Take(wrong, receipt); err == nil || value != "" {
			t.Fatal("accepted a different scope")
		}
	}
	if _, err := pool.Take(scope, strings.Repeat("f", 64)); err == nil {
		t.Fatal("accepted a different receipt")
	}
	pool.End(scope.Session, scope.Turn-1)
	if v, err := pool.Take(scope, receipt); err != nil || v != synthetic {
		t.Fatal("expected a single exact credential")
	}
	if _, err := pool.Take(scope, receipt); err == nil {
		t.Fatal("replayed consumed receipt")
	}
	next := stageFixture(t, &pool, scope, synthetic)
	if next == receipt {
		t.Fatal("same input produced a reusable identifier")
	}
	pool.End(scope.Session, scope.Turn)
	if _, err := pool.Take(scope, next); err == nil {
		t.Fatal("accepted receipt after end of turn")
	}
}

func TestSecretIntakeAbandonedAndInvalidInput(t *testing.T) {
	var pool Intakes
	defer pool.Close()
	scope := intakeFixture()
	bad := scope
	bad.Turn = 0
	if _, err := pool.Begin(bad); err == nil {
		t.Fatal("started an unscoped intake")
	}
	ticket, err := pool.Begin(scope)
	if err != nil {
		t.Fatal(err)
	}
	for _, raw := range []string{"", "  a ", "abc\x00def", "abcd\xff", strings.Repeat("a", MaxValue+1), strings.Repeat("😀", MaxValue/2+1), strings.Repeat(" ", maxInputBytes) + "abcde"} {
		if receipt, err := StageInput(ticket, strings.NewReader(raw)); err == nil || receipt != "" {
			t.Fatal("accepted invalid key")
		}
	}
	for _, bad := range []string{"", "localhost:100", "../file", "65536.x", "1.wrong"} {
		if _, err := StageInput(bad, strings.NewReader("synthetic")); err == nil {
			t.Fatal("accepted invalid ticket")
		}
	}
	r1 := stageFixture(t, &pool, scope, "synthetic-one")
	r2 := stageFixture(t, &pool, scope, "synthetic-two")
	if _, err := pool.Take(scope, r1); err == nil {
		t.Fatal("accepted replaced intake")
	}
	pool.mu.Lock()
	pool.pending[scope.Session].expires = time.Now().Add(-time.Second)
	pool.mu.Unlock()
	if _, err := pool.Take(scope, r2); err == nil {
		t.Fatal("accepted expired intake")
	}
	r3 := stageFixture(t, &pool, scope, "synthetic-three")
	pool.Close()
	if _, err := pool.Take(scope, r3); err == nil {
		t.Fatal("accepted a closed intake")
	}
	if _, err := pool.Begin(scope); err == nil {
		t.Fatal("reopened intake after shutdown")
	}
}

func TestSecretWriteSchema(t *testing.T) {
	for _, bad := range []string{
		`{"name":"APP_TOKEN","source":"generate","purpose":"build","value":"synthetic"}`,
		`{"name":"APP_TOKEN","source":"generate","purpose":"build","scope":"all"}`,
		`{"name":"APP_TOKEN","source":"generate","purpose":"build","command":"fixture"}`,
		`{"name":"APP_TOKEN","source":"stdin","purpose":"build","receipt":"bad"}`,
		`{"name":"APP_TOKEN","source":"stdin","purpose":"build","receipt":null}`,
		`{"name":"APP_TOKEN","source":"stdin","purpose":"build","Receipt":"bad"}`,
		`{"name":"APP_TOKEN","source":"file","purpose":"build"}`,
		`{"name":"APP_TOKEN","source":"generate","purpose":"password: synthetic123"}`,
		`{"name":"APP_TOKEN","source":"generate","purpose":" "}`,
		`{"name":"HOME","source":"generate","purpose":"build"}`,
		`{"name":"APP_TOKEN","source":"generate","purpose":"build"}{}`,
	} {
		if _, ok := ParseWrite(bad); ok {
			t.Errorf("invalid metadata accepted: %s", bad)
		}
	}
	if req, ok := ParseWrite(`{"name":"$app-token","source":"stdin","purpose":" tenant "}`); !ok || req.Purpose != "tenant" || req.Name != "APP_TOKEN" {
		t.Fatal("expected a normalized request")
	}
}
