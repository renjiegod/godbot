package cli

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"maps"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"sort"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/sandbox"
	"gopkg.in/yaml.v3"
)

const (
	localSkillFile    = "SKILL.md"
	localSkillMaxSize = 64 * 1024
)

var (
	localSkillNameRE  = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9._:-]{0,63}$`)
	skillFrontmatter  = regexp.MustCompile(`(?s)^\x{FEFF}?---[ \t]*\r?\n(.*?)(?m:^)---[ \t]*(?:\r?\n|$)`)
	tuiOnlySlashNames = map[string]bool{
		"agents":         true,
		"auth":           true,
		"bug":            true,
		"clear":          true,
		"commands":       true,
		"config":         true,
		"context":        true,
		"cost":           true,
		"doctor":         true,
		"effort":         true,
		"exit":           true,
		"export":         true,
		"fast":           true,
		"feedback":       true,
		"fork":           true,
		"goal":           true,
		"help":           true,
		"hooks":          true,
		"ide":            true,
		"keybindings":    true,
		"login":          true,
		"logout":         true,
		"mcp":            true,
		"memory":         true,
		"model":          true,
		"models":         true,
		"new":            true,
		"permissions":    true,
		"privacy":        true,
		"quit":           true,
		"release-notes":  true,
		"rename":         true,
		"reset":          true,
		"resume":         true,
		"scheduled-task": true,
		"sessions":       true,
		"settings":       true,
		"share":          true,
		"side":           true,
		"skills":         true,
		"stats":          true,
		"status":         true,
		"terminal-setup": true,
		"theme":          true,
		"Thinking":       true,
		"thinking":       true,
		"ultracode":      true,
		"update":         true,
		"upgrade":        true,
		"usage":          true,
		"vim":            true,
	}
)

// ACPCommand is one slash command reported by an ACP agent's available_commands_update.
type ACPCommand struct {
	Name        string
	Description string
	InputHint   string
}

// SlashItem is one skill or command discovered from a local CLI protocol or SKILL.md directory.
// SkillPath is host-only and must never be serialized to client responses.
type SlashItem struct {
	Name               string `json:"name"`
	Kind               string `json:"kind"` // "skill" or "command"
	Description        string `json:"description,omitempty"`
	InputHint          string `json:"inputHint,omitempty"`
	SkillPath          string `json:"-"`
	AcceptsAttachments bool   `json:"acceptsAttachments,omitempty"`
}

// ValidSlashName reports whether name is a safe slash command or skill identifier.
func ValidSlashName(name string) bool {
	return localSkillNameRE.MatchString(name)
}

// IsTUICommand filters interactive-terminal-only commands and native schedulers
// that Godbot replaces with its own UI or durable automation.
func IsTUICommand(kind Kind, route, name string) bool {
	clean := strings.TrimPrefix(strings.TrimSpace(name), "/")
	if clean == "" || !ValidSlashName(clean) {
		return true
	}
	lower := strings.ToLower(clean)
	if tuiOnlySlashNames[lower] {
		return true
	}
	if kind == KindClaude && (lower == "loop" || lower == "schedule") {
		return true
	}
	if route == antigravityRoute && lower == "schedule" {
		return true
	}
	return false
}

// ReadLocalSkillFile safely reads a regular SKILL.md file up to 64 KiB, following
// user-installed symlinks (e.g. npx skills) while rejecting oversized or non-regular targets.
func ReadLocalSkillFile(path string) (string, error) {
	if path == "" || !filepath.IsAbs(path) {
		return "", errors.New("an absolute SKILL.md path is required")
	}
	info, err := os.Stat(path)
	if err != nil {
		return "", err
	}
	if !info.Mode().IsRegular() {
		return "", errors.New("SKILL.md must resolve to a regular file")
	}
	if info.Size() > localSkillMaxSize {
		return "", errors.New("SKILL.md exceeds 64 KiB")
	}
	f, err := os.Open(path)
	if err != nil {
		return "", err
	}
	defer f.Close()
	if st, err := f.Stat(); err != nil || !st.Mode().IsRegular() || st.Size() > localSkillMaxSize {
		return "", errors.New("SKILL.md must resolve to a regular file within 64 KiB")
	}
	data, err := io.ReadAll(io.LimitReader(f, localSkillMaxSize+1))
	if err != nil {
		return "", err
	}
	if len(data) > localSkillMaxSize {
		return "", errors.New("SKILL.md exceeds 64 KiB")
	}
	return string(data), nil
}

func parseLocalSkillMeta(folderName, markdown string) (name, description string, ok bool) {
	m := skillFrontmatter.FindStringSubmatch(markdown)
	if m == nil {
		return "", "", false
	}
	var fields map[string]any
	if err := yaml.Unmarshal([]byte(m[1]), &fields); err != nil {
		return "", "", false
	}
	if invocable, exists := fields["user-invocable"].(bool); exists && !invocable {
		return "", "", false
	}
	rawName, _ := fields["name"].(string)
	name = strings.TrimSpace(rawName)
	if name == "" {
		name = folderName
	}
	if !ValidSlashName(name) {
		return "", "", false
	}
	rawDesc, _ := fields["description"].(string)
	description = strings.Join(strings.Fields(rawDesc), " ")
	if description == "" {
		return "", "", false
	}
	if runes := []rune(description); len(runes) > 500 {
		description = string(runes[:500])
	}
	return name, description, true
}

// workspaceAncestors walks from cwd upward to the nearest enclosing git root (if any).
// For sandbox-bound Bots it never walks above cwd.
func workspaceAncestors(cwd string, sandboxBound bool) []string {
	if cwd == "" || !filepath.IsAbs(cwd) {
		return nil
	}
	clean := filepath.Clean(cwd)
	if sandboxBound {
		return []string{clean}
	}
	var chain []string
	cur := clean
	for depth := 0; depth < 12; depth++ {
		chain = append(chain, cur)
		if _, err := os.Lstat(filepath.Join(cur, ".git")); err == nil {
			return chain
		}
		parent := filepath.Dir(cur)
		if parent == cur {
			break
		}
		cur = parent
	}
	// If no .git ancestor exists, scan only cwd so unrelated parent folders are not traversed.
	return []string{clean}
}

func normalizedBaseRoute(route string) string {
	if kind, _, _ := sandbox.RouteInfo(route); kind != "" {
		switch kind {
		case "claude":
			return RoutePrefix + "claude-code"
		case "codex":
			return RoutePrefix + "codex-cli"
		case "antigravity":
			return antigravityRoute
		case "opencode":
			return OpenCodeRoute
		}
	}
	return route
}

func workspaceSkillSubdirs(route string) []string {
	base := normalizedBaseRoute(route)
	dirs := []string{filepath.Join(".agents", "skills")}
	switch base {
	case RoutePrefix + "claude-code":
		dirs = append(dirs, filepath.Join(".claude", "skills"))
	case RoutePrefix + "codex-cli":
		dirs = append(dirs, filepath.Join(".codex", "skills"))
	case antigravityRoute, RoutePrefix + "gemini-cli":
		dirs = append(dirs, filepath.Join(".gemini", "skills"), filepath.Join(".agent", "skills"))
	case CursorRoute:
		dirs = append(dirs, filepath.Join(".cursor", "skills"))
	case OpenCodeRoute:
		dirs = append(dirs, filepath.Join(".opencode", "skills"), filepath.Join(".claude", "skills"))
	case RoutePrefix + "copilot-cli":
		dirs = append(dirs, filepath.Join(".github", "skills"), filepath.Join(".claude", "skills"))
	case RoutePrefix + "qwen-code":
		dirs = append(dirs, filepath.Join(".qwen", "skills"))
	case RoutePrefix + "cline":
		dirs = append(dirs, filepath.Join(".cline", "skills"))
	case RoutePrefix + "kilo":
		dirs = append(dirs, filepath.Join(".kilocode", "skills"))
	default:
		if id := strings.TrimPrefix(base, RoutePrefix); id != "" && id != base && !strings.ContainsAny(id, `/\`) {
			dirs = append(dirs, filepath.Join("."+id, "skills"))
		}
	}
	return dirs
}

func homeSkillDirs(route, userHome string) []string {
	if userHome == "" || !filepath.IsAbs(userHome) {
		return nil
	}
	base := normalizedBaseRoute(route)
	dirs := []string{filepath.Join(userHome, ".agents", "skills")}
	switch base {
	case RoutePrefix + "claude-code":
		dirs = append(dirs, filepath.Join(userHome, ".claude", "skills"))
	case RoutePrefix + "codex-cli":
		dirs = append(dirs,
			filepath.Join(userHome, ".codex", "skills"),
			filepath.Join(userHome, ".codex", "skills", ".system"),
		)
	case antigravityRoute:
		dirs = append(dirs,
			filepath.Join(userHome, ".gemini", "skills"),
			filepath.Join(userHome, ".gemini", "antigravity", "skills"),
			filepath.Join(userHome, ".gemini", "antigravity-cli", "skills"),
			filepath.Join(userHome, ".gemini", "antigravity-cli", "builtin", "skills"),
		)
	case RoutePrefix + "gemini-cli":
		dirs = append(dirs, filepath.Join(userHome, ".gemini", "skills"))
	case CursorRoute:
		dirs = append(dirs,
			filepath.Join(userHome, ".cursor", "skills"),
			filepath.Join(userHome, ".cursor", "skills-cursor"),
		)
	case OpenCodeRoute:
		dirs = append(dirs,
			filepath.Join(userHome, ".config", "opencode", "skills"),
			filepath.Join(userHome, ".opencode", "skills"),
			filepath.Join(userHome, ".claude", "skills"),
		)
	case RoutePrefix + "qwen-code":
		dirs = append(dirs, filepath.Join(userHome, ".qwen", "skills"))
	}
	return dirs
}

// ScanLocalSkills performs a fast filesystem scan of SKILL.md folders visible to the
// given local agent route and working folder. Sandbox-bound Bots never scan userHome
// or parent directories outside their bound workspace.
func ScanLocalSkills(route, cwd, userHome string, sandboxBound bool) []SlashItem {
	if !IsRoute(normalizedBaseRoute(route)) {
		return nil
	}
	var roots []string
	seenRoots := map[string]bool{}
	addRoot := func(dir string) {
		if dir == "" {
			return
		}
		clean := filepath.Clean(dir)
		if !seenRoots[clean] {
			seenRoots[clean] = true
			roots = append(roots, clean)
		}
	}
	subdirs := workspaceSkillSubdirs(route)
	for _, anc := range workspaceAncestors(cwd, sandboxBound) {
		for _, sub := range subdirs {
			addRoot(filepath.Join(anc, sub))
		}
	}
	if !sandboxBound {
		for _, dir := range homeSkillDirs(route, userHome) {
			addRoot(dir)
		}
	}

	seen := map[string]bool{}
	var out []SlashItem
	for _, root := range roots {
		entries, err := os.ReadDir(root)
		if err != nil {
			continue
		}
		var batch []SlashItem
		for _, entry := range entries {
			folder := entry.Name()
			if strings.HasPrefix(folder, ".") {
				continue
			}
			skillDir := filepath.Join(root, folder)
			st, err := os.Stat(skillDir)
			if err != nil || !st.IsDir() {
				continue
			}
			mdPath := filepath.Join(skillDir, localSkillFile)
			markdown, err := ReadLocalSkillFile(mdPath)
			if err != nil {
				continue
			}
			name, desc, ok := parseLocalSkillMeta(folder, markdown)
			if !ok {
				continue
			}
			key := strings.ToLower(name)
			if seen[key] {
				continue
			}
			seen[key] = true
			batch = append(batch, SlashItem{
				Name:               name,
				Kind:               "skill",
				Description:        desc,
				SkillPath:          mdPath,
				AcceptsAttachments: true,
			})
		}
		sort.Slice(batch, func(i, j int) bool { return batch[i].Name < batch[j].Name })
		out = append(out, batch...)
	}
	return out
}

// CodexBuiltinCommands returns protocol-level commands supported by Codex threads.
func CodexBuiltinCommands() []SlashItem {
	return []SlashItem{
		{
			Name:        "review",
			Kind:        "command",
			Description: "Review uncommitted changes or custom instructions",
			InputHint:   "Optional review focus or instructions",
		},
		{
			Name:        "compact",
			Kind:        "command",
			Description: "Compact conversation context",
		},
	}
}

type codexSkillEntry struct {
	Name             string `json:"name"`
	Description      string `json:"description"`
	ShortDescription string `json:"shortDescription"`
	Path             string `json:"path"`
	Enabled          *bool  `json:"enabled"`
	Interface        *struct {
		DisplayName      string `json:"displayName"`
		ShortDescription string `json:"shortDescription"`
	} `json:"interface"`
}

func listCodexSlashItems(ctx context.Context, p *peer, cwd string) ([]SlashItem, error) {
	params := map[string]any{}
	if cwd != "" {
		params["cwds"] = []string{cwd}
	}
	reply, err := p.request(ctx, "skills/list", params, 10*time.Second)
	var out []SlashItem
	seen := map[string]bool{}
	if err == nil {
		var payload struct {
			Data []struct {
				Skills []codexSkillEntry `json:"skills"`
			} `json:"data"`
			Skills []codexSkillEntry `json:"skills"`
		}
		if json.Unmarshal(reply, &payload) == nil {
			var all []codexSkillEntry
			for _, group := range payload.Data {
				all = append(all, group.Skills...)
			}
			all = append(all, payload.Skills...)
			for _, s := range all {
				if s.Enabled != nil && !*s.Enabled {
					continue
				}
				name := strings.TrimSpace(s.Name)
				if !ValidSlashName(name) {
					continue
				}
				key := strings.ToLower(name)
				if seen[key] {
					continue
				}
				seen[key] = true
				desc := firstNonEmpty(s.ShortDescription, s.Description)
				if s.Interface != nil && s.Interface.ShortDescription != "" {
					desc = s.Interface.ShortDescription
				}
				out = append(out, SlashItem{
					Name:               name,
					Kind:               "skill",
					Description:        clipText(strings.Join(strings.Fields(desc), " "), 500),
					SkillPath:          strings.TrimSpace(s.Path),
					AcceptsAttachments: true,
				})
			}
		}
	}
	out = append(out, CodexBuiltinCommands()...)
	return out, nil
}

// ListSlashItems probes a CLI engine for its protocol-advertised skills and slash commands.
func (e *Engine) ListSlashItems(ctx context.Context, cwd string) ([]SlashItem, error) {
	if cwd == "" || !filepath.IsAbs(cwd) {
		var err error
		cwd, err = os.MkdirTemp("", "godbot-slash-")
		if err != nil {
			return nil, err
		}
		defer os.RemoveAll(cwd)
	}
	switch e.Def.Kind {
	case KindCodex:
		c, ok := e.proto.(*codexProto)
		if !ok {
			return CodexBuiltinCommands(), nil
		}
		p, err := c.ensure(ctx)
		if err != nil {
			return nil, err
		}
		defer func() {
			if c.sessions() == 0 {
				_ = c.close(context.Background(), false)
			}
		}()
		return listCodexSlashItems(ctx, p, cwd)
	case KindClaude:
		return e.listClaudeSlashItems(ctx, cwd)
	case KindACP:
		return e.listACPSlashItems(ctx, cwd)
	default:
		return nil, nil
	}
}

func (e *Engine) listClaudeSlashItems(ctx context.Context, cwd string) ([]SlashItem, error) {
	probe := &Engine{Def: e.Def, Launch: e.Launch}
	if probe.Launch.Command == "" {
		probe.Def.Args = append(slices.Clone(probe.Def.Args), "--no-session-persistence")
	} else {
		probe.Launch.Args = append(slices.Clone(probe.Launch.Args), "--no-session-persistence")
	}
	proto := newClaudeProto(probe)
	opened, err := proto.open(ctx, OpenOptions{Cwd: cwd}, func(rawEvent) {})
	if err != nil {
		return nil, err
	}
	defer opened.release(context.Background(), false)
	session := opened.(*claudeSession)
	raw, err := session.control(ctx, map[string]any{"subtype": "initialize"})
	if err != nil {
		return nil, err
	}
	var meta struct {
		Commands []struct {
			Name         string `json:"name"`
			Description  string `json:"description"`
			ArgumentHint string `json:"argumentHint"`
		} `json:"commands"`
		SlashCommands []string `json:"slash_commands"`
		Skills        []string `json:"skills"`
	}
	if err := json.Unmarshal(raw, &meta); err != nil {
		return nil, err
	}
	skillSet := map[string]bool{}
	for _, s := range meta.Skills {
		clean := strings.TrimPrefix(strings.TrimSpace(s), "/")
		if clean != "" {
			skillSet[strings.ToLower(clean)] = true
		}
	}
	var out []SlashItem
	seen := map[string]bool{}
	add := func(name, desc, hint string, isSkill bool) {
		clean := strings.TrimPrefix(strings.TrimSpace(name), "/")
		if IsTUICommand(KindClaude, e.Def.Route(), clean) {
			return
		}
		key := strings.ToLower(clean)
		if seen[key] {
			return
		}
		seen[key] = true
		kind := "command"
		if isSkill || skillSet[key] {
			kind = "skill"
		}
		out = append(out, SlashItem{
			Name:               clean,
			Kind:               kind,
			Description:        clipText(strings.Join(strings.Fields(desc), " "), 500),
			InputHint:          clipText(strings.TrimSpace(hint), 200),
			AcceptsAttachments: kind == "skill",
		})
	}
	for _, cmd := range meta.Commands {
		add(cmd.Name, cmd.Description, cmd.ArgumentHint, false)
	}
	for _, s := range meta.Skills {
		add(s, "", "", true)
	}
	for _, c := range meta.SlashCommands {
		add(c, "", "", false)
	}
	return out, nil
}

func acpSlashItems(route string, cmds []ACPCommand) []SlashItem {
	var out []SlashItem
	seen := map[string]bool{}
	for _, c := range cmds {
		clean := strings.TrimPrefix(strings.TrimSpace(c.Name), "/")
		if IsTUICommand(KindACP, route, clean) {
			continue
		}
		key := strings.ToLower(clean)
		if seen[key] {
			continue
		}
		seen[key] = true
		out = append(out, SlashItem{
			Name:        clean,
			Kind:        "command",
			Description: clipText(strings.Join(strings.Fields(c.Description), " "), 500),
			InputHint:   clipText(strings.TrimSpace(c.InputHint), 200),
		})
	}
	return out
}

func (e *Engine) listACPSlashItems(ctx context.Context, cwd string) ([]SlashItem, error) {
	if err := context.Cause(ctx); err != nil {
		return nil, err
	}
	probe := &Engine{Def: e.Def, Launch: e.Launch}
	if e.Def.Route() == OpenCodeRoute {
		probe.Launch.Env = map[string]string{}
		maps.Copy(probe.Launch.Env, e.Launch.Env)
		probe.Launch.Env["OPENCODE_DB"] = ":memory:"
	}
	a := newACPProto(probe, cwd)
	a.dshCatalog = e.Def.Route() == DSHRoute
	a.cursorCatalog = e.Def.Route() == CursorRoute
	defer a.close(context.Background(), false)
	p, listed, err := a.openCatalog(ctx)
	if err != nil {
		return nil, err
	}
	defer a.closeCatalog(ctx, p, listed.SessionID)
	// Some ACP agents emit available_commands_update right after session/new resolves.
	deadline := time.Now().Add(120 * time.Millisecond)
	for {
		a.mu.Lock()
		cmds, has := a.commands[listed.SessionID]
		a.mu.Unlock()
		if has || time.Now().After(deadline) {
			return acpSlashItems(e.Def.Route(), cmds), nil
		}
		select {
		case <-ctx.Done():
			return nil, ctx.Err()
		case <-time.After(15 * time.Millisecond):
		}
	}
}

// LiveSlashItems returns commands/skills already known by an active native session without spawning a probe.
func (r *Runner) LiveSlashItems(ctx context.Context, sessionID, route, cwd string, account *Account) ([]SlashItem, bool) {
	if lv := r.get(sessionID); lv != nil {
		lv.mu.Lock()
		s := lv.session
		lv.mu.Unlock()
		if s != nil && !s.Dead() {
			switch n := s.native.(type) {
			case *acpSession:
				n.proto.mu.Lock()
				cmds, ok := n.proto.commands[n.sessionID]
				n.proto.mu.Unlock()
				if ok {
					return acpSlashItems(lv.def.Route(), slices.Clone(cmds)), true
				}
			case *claudeSession:
				if items, ok := n.liveSlashItems(); ok {
					return items, true
				}
			case *codexThread:
				if p := n.proto.currentPeer(); p != nil {
					if items, err := listCodexSlashItems(ctx, p, firstNonEmpty(cwd, n.cwd)); err == nil {
						return items, true
					}
				}
			}
		}
	}
	// If a shared codex app-server is already warm in the runner pool, read skills/list immediately.
	if def, ok := Lookup(route, r.cfg.custom()); ok && def.Kind == KindCodex {
		r.mu.Lock()
		shared := r.engines[engineKey(def.Route(), account)]
		r.mu.Unlock()
		if shared != nil {
			if c, ok := shared.proto.(*codexProto); ok {
				if p := c.currentPeer(); p != nil {
					if items, err := listCodexSlashItems(ctx, p, cwd); err == nil {
						return items, true
					}
				}
			}
		}
	}
	return nil, false
}

// ProbeSlashItems queries a CLI's protocol catalog (reusing Codex's shared app-server when possible).
func (r *Runner) ProbeSlashItems(ctx context.Context, route, cwd string, account *Account, sandboxTarget *sandbox.Target) ([]SlashItem, error) {
	if sandboxTarget != nil {
		// Sandbox VMs rely on workspace SKILL.md scanning rather than cold-booting a guest for menu typing.
		return nil, nil
	}
	def, ok := Lookup(route, r.cfg.custom())
	if !ok {
		return nil, nil
	}
	if def.Kind == KindCodex {
		engine, err := r.engineFor(def, account)
		if err != nil {
			return nil, err
		}
		if c, ok := engine.proto.(*codexProto); ok {
			p, err := c.ensure(ctx)
			if err != nil {
				return nil, err
			}
			return listCodexSlashItems(ctx, p, cwd)
		}
	}
	engine, err := r.newEngine(def, account, nil)
	if err != nil {
		return nil, err
	}
	defer engine.Close(context.Background())
	return engine.ListSlashItems(ctx, cwd)
}
