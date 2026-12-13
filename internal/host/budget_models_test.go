package host

import (
	"context"
	"errors"
	"slices"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

type budgetTestModelFunc func(context.Context, llm.Request) (llm.Stream, error)

func (fn budgetTestModelFunc) Stream(ctx context.Context, req llm.Request) (llm.Stream, error) {
	return fn(ctx, req)
}

func TestBudgetModelKeepsPrivateToolImagesOnTheirRoute(t *testing.T) {
	ctx := t.Context()
	r, _ := openConnectorRuntime(t)
	bot, err := r.createBot(ctx, botOptions{name: "Quota fixture"})
	if err != nil {
		t.Fatal(err)
	}
	botID := str(bot["id"])
	const primary, backup, model = "primary", "backup", "model"
	if err := r.budgets.configure(botID, object{"backup": object{"provider": backup, "model": model}}); err != nil {
		t.Fatal(err)
	}
	quotaErr := &llm.Failure{Code: llm.CodeQuota, Message: "test quota exceeded"}
	backupErr := errors.New("backup model called")
	var routes []string
	models := budgetModels{r: r, models: budgetTestModelFunc(func(_ context.Context, req llm.Request) (llm.Stream, error) {
		routes = append(routes, req.Provider+"/"+req.Model)
		if req.Provider == primary {
			return nil, quotaErr
		}
		return nil, backupErr
	})}
	// Ordinary requests can advertise a private tool without carrying its image.
	req := llm.Request{SessionID: (teamView{r}).ChatOf(botID), Provider: primary, Model: model, PinModel: true}
	check := func(privateImage bool, wantErr error, wantRoutes ...string) {
		t.Helper()
		routes = nil
		req.PrivateToolImage = privateImage
		_, err := models.Stream(ctx, req)
		if !errors.Is(err, wantErr) || !slices.Equal(routes, wantRoutes) {
			t.Fatalf("private image %v: called %v, got %v, want %v, %v", privateImage, routes, err, wantRoutes, wantErr)
		}
	}
	check(true, quotaErr, primary+"/"+model)
	check(false, backupErr, primary+"/"+model, backup+"/"+model)
	// A quota hold can route future ordinary requests straight to the backup.
	check(true, quotaErr, primary+"/"+model)
	r.budgets.mu.Lock()
	_, billedToBackup := r.budgets.selected[req.SessionID]
	r.budgets.mu.Unlock()
	if billedToBackup {
		t.Fatal("a private image request was billed to the backup route")
	}
	check(false, backupErr, backup+"/"+model)
}
