package secrets

import "strings"

// EnvName is the native credential name. Never let saved values configure the
// launcher, interpreter, account directories or Godbot's control channels.
// Existing entries with reserved names remain usable as MCP placeholders.
func EnvName(name string) string {
	if !NamePattern.MatchString(name) {
		return ""
	}
	for _, prefix := range []string{"DSH_", "GODBOT_", "LD_", "DYLD_", "BASH_FUNC_", "XDG_", "LC_"} {
		if strings.HasPrefix(name, prefix) {
			return ""
		}
	}
	switch name {
	case "PATH", "HOME", "USER", "LOGNAME", "SHELL", "TERM", "TZ", "LANG", "LANGUAGE", "TMPDIR", "PWD", "OLDPWD", "CDPATH",
		"ENV", "BASH_ENV", "IFS", "SHELLOPTS", "BASHOPTS", "PS4", "ZDOTDIR",
		"NODE_OPTIONS", "NODE_PATH", "PYTHONPATH", "PYTHONHOME", "PYTHONSTARTUP", "RUBYOPT", "PERL5OPT",
		"CODEX_HOME", "CLAUDE_CONFIG_DIR", "CURSOR_CONFIG_DIR", "CURSOR_DATA_DIR", "OPENCODE_CONFIG_CONTENT", "OPENCODE_DB":
		return ""
	}
	return name
}

// Environment projects the current grants into a fresh process environment.
// Never modify a caller's map or the host's own environment.
func Environment(grants []Named) map[string]string {
	env := make(map[string]string, len(grants))
	for _, grant := range grants {
		if key := EnvName(grant.Name); key != "" && grant.Value != "" && !strings.ContainsRune(grant.Value, 0) {
			env[key] = grant.Value
		}
	}
	return env
}
