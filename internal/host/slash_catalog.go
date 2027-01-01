package host

import (
	"context"
	"encoding/json"
	"path/filepath"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/sandbox"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

const (
	slashCatalogTTL = 60 * time.Second
	maxSendSkills   = 6
)

// HasSlashCatalog advertises slash-skills-v1 in the team channel hello handshake.
func (*Runtime) HasSlashCatalog() {}

type slashCatalogCache struct {
	mu      sync.Mutex
	entries map[string]slashCacheEntry
	probes  map[string]*slashProbe
}

type slashCacheEntry struct {
	items   []cli.SlashItem
	expires time.Time
}

type slashProbe struct {
	done  chan struct{}
	items []cli.SlashItem
	err   error
}

type slashRef struct {
	Source string `json:"source"`
	Name   string `json:"name"`
}

type resolvedSlashSend struct {
	blocks  []llm.Block
	skills  []slashRef
	command *slashRef
}

func (s resolvedSlashSend) active() bool {
	return len(s.skills) > 0 || s.command != nil
}

type slashTarget struct {
	botID        string
	sessionID    string
	route        string
	agentName    string
	cwd          string
	sandboxBound bool
	sandbox      *sandbox.Target
	disabled     []string
	remoteAgent  bool
	isLocalCLI   bool
}

func (r *Runtime) resolveSlashTarget(ctx context.Context, botID, sessionID string) (slashTarget, bool) {
	part := strings.TrimSpace(sessionID)
	if part == "" && botID != "" {
		part = teamView{r}.ChatOf(botID)
	}
	if part == "" {
		return slashTarget{}, false
	}
	var t slashTarget
	var bot, record object
	var ref string
	r.read(func(st *teamState) {
		owner := st.idx.owners[part]
		if owner.Kind != turns.PrivateChat {
			if botID != "" {
				if candidate := st.bot(botID); candidate != nil {
					part = currentPart(candidate)
					owner = st.idx.owners[part]
				}
			}
		}
		if owner.Kind != turns.PrivateChat {
			return
		}
		bot = st.bot(owner.BotID)
		if bot == nil {
			return
		}
		t.botID = owner.BotID
		t.sessionID = part
		t.disabled = strs(bot["disabledSkills"])
		ref = firstString(bot["model"], bot["appliedModel"], st.fields["defaultModel"])
		t.sandboxBound = sandboxBound(bot)
		record = obj(obj(obj(st.fields["localAgents"])["sessions"])[part])
	})
	if t.botID == "" {
		return slashTarget{}, false
	}
	if routed, err := r.readAgentRoute(ctx, t.sessionID); err == nil {
		if routed.Model != "" {
			ref = routed.Model
		} else if routed.Record.Route != "" {
			ref = routed.Record.Route + "/default"
		}
	}
	t.remoteAgent = remoteRef(ref)
	route, _ := splitRef(ref)
	t.cwd = r.cwdFor(t.sessionID)
	if t.sandboxBound || strings.HasPrefix(route, "local-sandbox-") {
		t.sandboxBound = true
		if target, err := r.local.sandboxTurnTarget(ctx, t.sessionID, route, bot, record); err == nil && target != nil {
			t.sandbox = target
			t.cwd = target.Binding.HostCwd
		}
	}
	if isLocalRef(ref) || strings.HasPrefix(route, "local-sandbox-") {
		t.route = route
		t.isLocalCLI = true
		if def, ok := r.local.lookup(route); ok {
			t.agentName = def.Name
		} else if kind, _, _ := sandbox.RouteInfo(route); kind != "" {
			for _, entry := range accountKinds {
				if entry.kind == kind {
					if def, ok := r.local.lookup(entry.route); ok {
						t.agentName = def.Name
					}
					break
				}
			}
		}
		if t.agentName == "" {
			t.agentName = strings.TrimPrefix(route, cli.RoutePrefix)
		}
	}
	return t, true
}

func (l *localAgents) clearSlashCache() {
	c := &l.slash
	c.mu.Lock()
	c.entries = nil
	c.probes = nil
	c.mu.Unlock()
}

func slashCacheKey(route, cwd string, sandboxBound bool) string {
	tag := "host"
	if sandboxBound {
		tag = "sandbox"
	}
	return route + "\x00" + filepath.Clean(cwd) + "\x00" + tag
}

func (l *localAgents) cachedSlashItems(key string, now time.Time) ([]cli.SlashItem, bool) {
	c := &l.slash
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.entries == nil {
		return nil, false
	}
	entry, ok := c.entries[key]
	if !ok || !now.Before(entry.expires) {
		return nil, false
	}
	return slices.Clone(entry.items), true
}

func (l *localAgents) storeSlashItems(key string, items []cli.SlashItem, now time.Time) {
	c := &l.slash
	c.mu.Lock()
	if c.entries == nil {
		c.entries = map[string]slashCacheEntry{}
	}
	c.entries[key] = slashCacheEntry{items: slices.Clone(items), expires: now.Add(slashCatalogTTL)}
	c.mu.Unlock()
}

func (l *localAgents) probeSlashItems(ctx context.Context, t slashTarget) ([]cli.SlashItem, error) {
	if !t.isLocalCLI || t.sandboxBound {
		return nil, nil
	}
	now := l.r.cfg.Now()
	key := slashCacheKey(t.route, t.cwd, t.sandboxBound)
	if items, ok := l.cachedSlashItems(key, now); ok {
		return items, nil
	}
	if items, ok := l.exec.Runner().LiveSlashItems(ctx, t.sessionID, t.route, t.cwd, nil); ok {
		l.storeSlashItems(key, items, now)
		return items, nil
	}
	c := &l.slash
	c.mu.Lock()
	if c.probes == nil {
		c.probes = map[string]*slashProbe{}
	}
	if existing := c.probes[key]; existing != nil {
		c.mu.Unlock()
		select {
		case <-existing.done:
			return slices.Clone(existing.items), existing.err
		case <-ctx.Done():
			return nil, ctx.Err()
		}
	}
	probe := &slashProbe{done: make(chan struct{})}
	c.probes[key] = probe
	c.mu.Unlock()

	probeCtx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	items, err := l.exec.Runner().ProbeSlashItems(probeCtx, t.route, t.cwd, nil, t.sandbox)
	if err == nil {
		l.storeSlashItems(key, items, l.r.cfg.Now())
	}
	c.mu.Lock()
	if c.probes[key] == probe {
		delete(c.probes, key)
	}
	probe.items, probe.err = items, err
	close(probe.done)
	c.mu.Unlock()
	return slices.Clone(items), err
}

func (r *Runtime) phoneSessionActive(sessionID string) bool {
	if r.cfg.mobileDevice != "" {
		return false
	}
	b := r.phoneBinding(sessionID)
	return b.grant != nil && !b.paused && b.turn != 0
}

// collectCLISlash returns merged CLI skills & commands (protocol + filesystem SKILL.md scan) and whether a protocol probe is still pending.
func (r *Runtime) collectCLISlash(ctx context.Context, t slashTarget, probe bool) (skills, commands []cli.SlashItem, probePending bool) {
	if !t.isLocalCLI {
		return nil, nil, false
	}
	var protoItems []cli.SlashItem
	hasProto := false
	key := slashCacheKey(t.route, t.cwd, t.sandboxBound)
	if cached, ok := r.local.cachedSlashItems(key, r.cfg.Now()); ok {
		protoItems, hasProto = cached, true
	} else if live, ok := r.local.exec.Runner().LiveSlashItems(ctx, t.sessionID, t.route, t.cwd, nil); ok {
		r.local.storeSlashItems(key, live, r.cfg.Now())
		protoItems, hasProto = live, true
	} else if probe && !t.sandboxBound {
		if probed, err := r.local.probeSlashItems(ctx, t); err == nil {
			protoItems, hasProto = probed, true
		}
	} else if !t.sandboxBound {
		probePending = true
		if t.route == cli.RoutePrefix+"codex-cli" {
			// Codex's protocol-level review and compact commands are always available without waiting for app-server boot.
			protoItems = cli.CodexBuiltinCommands()
		}
	}

	diskSkills := cli.ScanLocalSkills(t.route, t.cwd, r.cfg.UserHome, t.sandboxBound)
	seenSkills := map[string]int{}
	addSkill := func(item cli.SlashItem) {
		k := strings.ToLower(item.Name)
		if idx, exists := seenSkills[k]; exists {
			if skills[idx].Description == "" && item.Description != "" {
				skills[idx].Description = item.Description
			}
			if skills[idx].SkillPath == "" && item.SkillPath != "" {
				skills[idx].SkillPath = item.SkillPath
			}
			return
		}
		seenSkills[k] = len(skills)
		item.Kind = "skill"
		item.AcceptsAttachments = true
		skills = append(skills, item)
	}
	// Disk scan provides exact SKILL.md paths and immediate descriptions; protocol items enrich or add plugin-defined skills.
	for _, s := range diskSkills {
		addSkill(s)
	}
	for _, item := range protoItems {
		if item.Kind == "skill" {
			addSkill(item)
		}
	}
	seenCommands := map[string]bool{}
	for _, item := range protoItems {
		if item.Kind != "command" {
			continue
		}
		k := strings.ToLower(item.Name)
		if _, isSkill := seenSkills[k]; isSkill || seenCommands[k] {
			continue
		}
		seenCommands[k] = true
		commands = append(commands, item)
	}
	_ = hasProto
	return skills, commands, probePending
}

// slashCatalogEndpoint serves team endpoint `slash-catalog`.
// Response items never contain host filesystem paths.
func (r *Runtime) slashCatalogEndpoint(ctx context.Context, caller team.Caller, body map[string]any) team.Reply {
	if !caller.IsOwner() {
		return team.Failure("bot/refused", "Slash commands require the profile owner.")
	}
	t, ok := r.resolveSlashTarget(ctx, str(body["botId"]), str(body["sessionId"]))
	if !ok || r.phoneSessionActive(t.sessionID) {
		return team.Success(object{"items": []any{}, "route": "", "agentName": "", "probePending": false})
	}
	probe := yes(body["probe"])
	cliSkills, cliCommands, probePending := r.collectCLISlash(ctx, t, probe)

	items := []any{}
	appendItem := func(source, sourceLabel, kind, name, desc, hint string, attachments bool) {
		row := object{
			"id":                 source + ":" + name,
			"name":               name,
			"kind":               kind,
			"source":             source,
			"sourceLabel":        sourceLabel,
			"description":        desc,
			"acceptsAttachments": attachments,
		}
		if hint != "" {
			row["inputHint"] = hint
		}
		items = append(items, row)
	}

	for _, s := range cliSkills {
		appendItem("cli-skill", t.agentName, "skill", s.Name, s.Description, s.InputHint, true)
	}
	if !t.remoteAgent {
		if own, err := r.skillsOf(t.botID); err == nil {
			for _, s := range own {
				if !slices.Contains(t.disabled, s.Name) {
					appendItem("bot-skill", "Bot", "skill", s.Name, s.Description, "", true)
				}
			}
		}
	}
	for _, capSkill := range r.capabilitySkills(t.sessionID) {
		name := str(capSkill["name"])
		if name != "" {
			appendItem("team-skill", "Team", "skill", name, str(capSkill["description"]), "", true)
		}
	}
	for _, c := range cliCommands {
		appendItem("cli-command", t.agentName, "command", c.Name, c.Description, c.InputHint, c.AcceptsAttachments)
	}

	return team.Success(object{
		"route":        t.route,
		"agentName":    t.agentName,
		"probePending": probePending,
		"items":        items,
	})
}

// resolveCLISkillPath is RunnerConfig.ResolveSkillPath: looks up a server-validated cli-skill's SKILL.md path at turn execution time.
func (r *Runtime) resolveCLISkillPath(sessionID, route, cwd, name string) string {
	if !cli.ValidSlashName(name) {
		return ""
	}
	t, ok := r.resolveSlashTarget(r.ctx, "", sessionID)
	if !ok {
		t = slashTarget{sessionID: sessionID, route: route, cwd: cwd, isLocalCLI: true}
	}
	if route != "" {
		t.route = route
	}
	if cwd != "" {
		t.cwd = cwd
	}
	skills, _, _ := r.collectCLISlash(r.ctx, t, false)
	for _, s := range skills {
		if strings.EqualFold(s.Name, name) && s.SkillPath != "" {
			return s.SkillPath
		}
	}
	return ""
}

func parseSlashRefs(raw any) ([]slashRef, error) {
	if raw == nil {
		return nil, nil
	}
	list, ok := raw.([]any)
	if !ok {
		return nil, invalid("Skills must be a list.")
	}
	if len(list) > maxSendSkills {
		return nil, invalid("A message can activate up to six skills.")
	}
	out := make([]slashRef, 0, len(list))
	seen := map[string]bool{}
	for _, entry := range list {
		m := obj(entry)
		if m == nil {
			return nil, invalid("Invalid skill selection.")
		}
		source := strings.TrimSpace(str(m["source"]))
		name := strings.TrimSpace(str(m["name"]))
		if !slices.Contains([]string{"cli-skill", "bot-skill", "team-skill"}, source) || !cli.ValidSlashName(name) {
			return nil, invalid("Invalid skill selection.")
		}
		key := source + ":" + strings.ToLower(name)
		if seen[key] {
			continue
		}
		seen[key] = true
		out = append(out, slashRef{Source: source, Name: name})
	}
	return out, nil
}

func parseSlashCommandRef(raw any) (*slashRef, error) {
	if raw == nil {
		return nil, nil
	}
	m := obj(raw)
	if m == nil {
		return nil, invalid("Invalid slash command.")
	}
	source := strings.TrimSpace(str(m["source"]))
	name := strings.TrimPrefix(strings.TrimSpace(str(m["name"])), "/")
	if source != "cli-command" || !cli.ValidSlashName(name) {
		return nil, invalid("Invalid slash command.")
	}
	return &slashRef{Source: source, Name: name}, nil
}

func sandboxVisiblePath(t slashTarget, hostPath string) string {
	if !t.sandboxBound || t.sandbox == nil || t.sandbox.Binding.HostCwd == "" || t.sandbox.Binding.GuestCwd == "" {
		return hostPath
	}
	rel, err := filepath.Rel(t.sandbox.Binding.HostCwd, hostPath)
	if err != nil || strings.HasPrefix(rel, "..") {
		return ""
	}
	return filepath.ToSlash(filepath.Join(t.sandbox.Binding.GuestCwd, rel))
}

// resolveSlashSend validates structured `skills` and `slashCommand` fields on `send`,
// builds clean visible chat blocks with expanded model-only ConversationContext,
// and returns the verified references to stamp into message Principal.
func (r *Runtime) resolveSlashSend(ctx context.Context, sessionID, text string, body map[string]any, hasAttachments, hasReferences bool) (resolvedSlashSend, error) {
	skills, err := parseSlashRefs(body["skills"])
	if err != nil {
		return resolvedSlashSend{}, err
	}
	cmd, err := parseSlashCommandRef(body["slashCommand"])
	if err != nil {
		return resolvedSlashSend{}, err
	}
	if len(skills) == 0 && cmd == nil {
		return resolvedSlashSend{}, nil
	}
	if !team.RPCCaller(ctx).IsOwner() {
		return resolvedSlashSend{}, refused("Slash commands and skills require the profile owner.")
	}
	if cmd != nil && (len(skills) > 0 || hasAttachments || hasReferences) {
		return resolvedSlashSend{}, invalid("Send native slash commands separately from skills, attachments and references.")
	}
	t, ok := r.resolveSlashTarget(ctx, "", sessionID)
	if !ok {
		return resolvedSlashSend{}, invalid("Skills and slash commands are available in Bot conversations.")
	}

	if cmd != nil {
		if !t.isLocalCLI {
			return resolvedSlashSend{}, refused("This Bot is no longer using a local Agent CLI.")
		}
		visible := "/" + cmd.Name
		if text != "" {
			if strings.HasPrefix(text, visible+" ") || text == visible {
				visible = text
			} else {
				visible += " " + text
			}
		}
		return resolvedSlashSend{
			blocks:  []llm.Block{llm.Text(visible)},
			command: cmd,
		}, nil
	}

	// Resolve each selected skill against the Bot's current catalog.
	var cliSkills []cli.SlashItem
	needCLI := slices.ContainsFunc(skills, func(ref slashRef) bool { return ref.Source == "cli-skill" })
	if needCLI {
		if !t.isLocalCLI {
			return resolvedSlashSend{}, refused("This Bot no longer runs on the local Agent that owns the selected skill.")
		}
		cliSkills, _, _ = r.collectCLISlash(ctx, t, true)
	}
	sharedSkills := r.capabilitySkills(sessionID)
	isCodex := t.route == cli.RoutePrefix+"codex-cli"

	var visibleTags []string
	var contextParts []string
	var resolvedRefs []slashRef

	for _, ref := range skills {
		switch ref.Source {
		case "bot-skill":
			if t.remoteAgent || !validSkillName(ref.Name) || slices.Contains(t.disabled, ref.Name) {
				return resolvedSlashSend{}, refusedf("Skill %q is unavailable for this Bot.", ref.Name)
			}
			dir, err := checkedDir(r.home.Dir, append(r.skillFolders(t.botID), ref.Name), false)
			if err != nil {
				return resolvedSlashSend{}, refusedf("Skill %q is no longer available.", ref.Name)
			}
			markdown, err := readSkillFile(filepath.Join(dir, skillFile))
			if err != nil {
				return resolvedSlashSend{}, refusedf("Skill %q could not be read.", ref.Name)
			}
			if _, err := skillMeta(ref.Name, markdown); err != nil {
				return resolvedSlashSend{}, refusedf("Skill %q is invalid.", ref.Name)
			}
			visibleTags = append(visibleTags, "/"+ref.Name)
			contextParts = append(contextParts,
				"<skill_content name=\""+ref.Name+"\" source=\"bot-skill\">\n"+
					"The user explicitly selected this personal Bot skill for this turn. If it references supporting files, read them with `read_bot_skill` (name: \""+ref.Name+"\").\n\n"+
					strings.TrimSpace(markdown)+"\n</skill_content>")
			resolvedRefs = append(resolvedRefs, ref)

		case "team-skill":
			var found object
			for _, candidate := range sharedSkills {
				if str(candidate["name"]) == ref.Name {
					found = candidate
					break
				}
			}
			if found == nil {
				return resolvedSlashSend{}, refusedf("Shared skill %q is not attached to this Bot.", ref.Name)
			}
			visibleTags = append(visibleTags, "/"+ref.Name)
			contextParts = append(contextParts,
				"<skill_content name=\""+ref.Name+"\">\n"+strings.TrimSpace(str(found["content"]))+"\n</skill_content>")
			resolvedRefs = append(resolvedRefs, ref)

		case "cli-skill":
			var matched *cli.SlashItem
			for i := range cliSkills {
				if strings.EqualFold(cliSkills[i].Name, ref.Name) {
					matched = &cliSkills[i]
					break
				}
			}
			if matched == nil {
				return resolvedSlashSend{}, refusedf("Agent skill %q is no longer available in this workspace.", ref.Name)
			}
			canonical := slashRef{Source: "cli-skill", Name: matched.Name}
			visibleTags = append(visibleTags, "/"+matched.Name)
			if isCodex && matched.SkillPath != "" {
				// Codex receives structured {"type":"skill","name":...,"path":...} plus the $name mention.
				contextParts = append(contextParts, "$"+matched.Name)
			} else if matched.SkillPath != "" {
				markdown, err := cli.ReadLocalSkillFile(matched.SkillPath)
				if err != nil {
					return resolvedSlashSend{}, refusedf("Agent skill %q could not be read.", matched.Name)
				}
				attrs := `name="` + matched.Name + `"`
				if fileAttr := sandboxVisiblePath(t, matched.SkillPath); fileAttr != "" {
					dirAttr := filepath.Dir(fileAttr)
					attrs += ` dir="` + dirAttr + `" file="` + fileAttr + `"`
				}
				contextParts = append(contextParts,
					"<skill_content "+attrs+">\n"+
						"The user explicitly invoked this local Agent skill for this turn. Resolve any relative file or script references inside this skill against its `dir`.\n\n"+
						strings.TrimSpace(markdown)+"\n</skill_content>")
			} else {
				// Claude/CLI plugin skill without a direct SKILL.md path on disk: invoke by slash name.
				contextParts = append(contextParts, "/"+matched.Name)
			}
			resolvedRefs = append(resolvedRefs, canonical)
		}
	}

	skillBlock := llm.Block{
		Type:                llm.BlockText,
		Text:                strings.Join(visibleTags, " "),
		ConversationContext: strings.Join(contextParts, "\n\n"),
	}
	blocks := []llm.Block{skillBlock}
	if text != "" {
		blocks = append(blocks, llm.Text(text))
	}
	return resolvedSlashSend{
		blocks: blocks,
		skills: resolvedRefs,
	}, nil
}

// hasNativeSlashCommand reports whether turn input carries an explicit native CLI slash command.
func hasNativeSlashCommand(input []turns.Message) bool {
	for _, m := range input {
		if m.Role != llm.RoleUser || len(m.Source) == 0 {
			continue
		}
		var src struct {
			Principal struct {
				SlashCommand *slashRef `json:"slashCommand"`
			} `json:"principal"`
		}
		if json.Unmarshal(m.Source, &src) == nil && src.Principal.SlashCommand != nil && src.Principal.SlashCommand.Source == "cli-command" {
			return true
		}
	}
	return false
}
