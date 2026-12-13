package host

import (
	"context"
	"encoding/json"
	"os/exec"
	"regexp"
	"slices"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/cli"
)

var openCodeSessionID = regexp.MustCompile(`^ses_[A-Za-z0-9]{1,128}$`)

func validTerminalNativeID(route, id string) bool {
	if route == cli.OpenCodeRoute {
		return openCodeSessionID.MatchString(id)
	}
	return nativeUUID.MatchString(id)
}

func openCodeTerminalArgs(ctx context.Context, lease *terminalLease, path string, env []string) ([]string, error) {
	if !validTerminalNativeID(lease.route, lease.nativeID) {
		return nil, refused("恢复 OpenCode 原生会话需要此 Bot 绑定的有效会话 ID。")
	}
	model, err := terminalOption(lease.model)
	if err != nil {
		return nil, err
	}
	effort, err := terminalOption(lease.effort)
	if err != nil {
		return nil, err
	}
	ctx, cancel := context.WithTimeout(ctx, 8*time.Second)
	defer cancel()
	run := func(args ...string) ([]byte, error) {
		cmd := exec.CommandContext(ctx, path, args...)
		cmd.Dir, cmd.Env = lease.cwd, env
		return cmd.Output()
	}
	version, err := run("--version")
	if err != nil {
		return nil, refused("无法确认 OpenCode CLI 版本。")
	}
	major, _, _ := strings.Cut(strings.TrimPrefix(strings.TrimSpace(string(version)), "opencode v"), ".")
	args := []string{"--session", lease.nativeID}
	type sessionInfo struct {
		ID        string `json:"id"`
		Directory string `json:"directory"`
	}
	var directory string
	switch major {
	case "1":
		raw, err := run("session", "list", "--format", "json")
		var sessions []sessionInfo
		if err == nil && json.Unmarshal(raw, &sessions) == nil {
			if i := slices.IndexFunc(sessions, func(s sessionInfo) bool { return s.ID == lease.nativeID }); i >= 0 {
				directory = sessions[i].Directory
			}
		}
	case "2":
		// V2 can create an ID passed to --session that does not exist.
		// Check the saved session first and give the terminal a private server.
		raw, err := run("--standalone", "api", "session.get", "--param", "sessionID="+lease.nativeID)
		var result struct {
			Data struct {
				ID       string      `json:"id"`
				Location sessionInfo `json:"location"`
			} `json:"data"`
		}
		if err == nil && json.Unmarshal(raw, &result) == nil && result.Data.ID == lease.nativeID {
			directory = result.Data.Location.Directory
		}
		args = append([]string{"--standalone", "mini"}, args...)
		if model != "" && effort != "" {
			model += "#" + effort
		}
	default:
		return nil, refused("当前 OpenCode CLI 版本不支持原生终端接管。")
	}
	if nativeDir, err := realDir(directory); err != nil || nativeDir != lease.cwd {
		return nil, refused("无法在 Bot 当前工作目录中确认已绑定的 OpenCode 会话。")
	}
	if model != "" {
		args = append(args, "--model", model)
	}
	return args, nil
}
