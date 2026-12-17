package cli

import (
	"context"
	"errors"
	"fmt"

	"github.com/renjiegod/godbot/internal/sandbox"
)

// sandboxDefinition translates a persisted account route only when the host
// supplied a validated binding. It never probes or launches a host executable.
func sandboxDefinition(route string, target *sandbox.Target) (Definition, bool) {
	kind, account, tag := sandbox.RouteInfo(route)
	if target == nil || !sandbox.SupportsACP(kind) || kind != target.Kind || account != target.Account.ID ||
		(tag != "" && tag != target.Binding.Tag()) {
		return Definition{}, false
	}
	return Lookup(sandbox.BaseRoute(kind), nil)
}

func openSandbox(ctx context.Context, def Definition, target sandbox.Target, o OpenOptions, onEvent func(Event)) (*Session, error) {
	if o.MCP == nil {
		return nil, errors.New("sandbox conversation requires a private team tool endpoint")
	}
	execution, err := target.Open(ctx, o.MCP.URL, o.MCP.Token)
	if err != nil {
		return nil, err
	}
	mcp := *o.MCP
	mcp.StdioCommand = execution.StdioMCP()
	o.MCP = &mcp
	o.Cwd = target.Binding.GuestCwd
	return Open(ctx, def, Launch{guest: execution}, o, onEvent)
}

// ListSandboxModels probes the selected CLI inside the owner-approved account.
func ListSandboxModels(ctx context.Context, route string, target sandbox.Target) (_ []Model, err error) {
	def, ok := sandboxDefinition(route, &target)
	if !ok {
		return nil, ErrNoCatalog
	}
	execution, err := target.OpenCatalog(ctx)
	if err != nil {
		return nil, err
	}
	defer func() { err = errors.Join(err, execution.Close()) }()
	engine, err := NewEngine(def, Launch{guest: execution})
	if err != nil {
		return nil, err
	}
	return engine.ListModels(ctx, target.Binding.GuestCwd)
}

func (e *Engine) startACP(cwd string) (*process, error) {
	var spec procSpec
	if e.Launch.guest != nil {
		args := e.Def.Args
		if e.Def.Route() == OpenCodeRoute {
			args = append([]string{"--godbot-opencode-profile", e.Launch.Env["OPENCODE_CONFIG_CONTENT"], e.Launch.Env["OPENCODE_DB"]}, args...)
		}
		command, err := e.Launch.guest.Command(args)
		if err != nil {
			return nil, err
		}
		spec = procSpec{Path: command.Path, Args: command.Args[1:], Env: command.Env, Dir: command.Dir, DiscardStderr: true}
	} else {
		bin, args, err := e.executable()
		if err != nil {
			return nil, err
		}
		env, err := e.env(nil)
		if err != nil {
			return nil, err
		}
		spec = procSpec{Path: bin, Args: args, Env: env, Dir: cwd}
	}
	proc, err := startProcess(spec)
	if err != nil {
		return nil, coded(CodeExit, fmt.Sprintf("%s could not start: %v", e.Def.Name, err))
	}
	return proc, nil
}
