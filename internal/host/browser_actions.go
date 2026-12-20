package host

import (
	"context"
	"encoding/base64"
	"errors"
	"fmt"
	"io"
	"mime"
	"os"
	"path/filepath"
	"regexp"
	"runtime"
	"slices"
	"strings"
	"syscall"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/browser"
	"github.com/renjiegod/godbot/internal/llm"
)

// Only the owner settings endpoint calls this. Browser input tools never
// grant themselves permission. A deadline is an absolute millisecond time.
func setBrowserGrants(live object, raw any) error {
	if raw == nil {
		delete(live, "browserGrants")
		return nil
	}
	list := objects(raw)
	if _, typed := raw.([]object); (!typed && len(list) != len(listOf(raw))) || len(list) > 256 {
		return invalid("Invalid browser grants.")
	}
	switch raw.(type) {
	case []any, []object:
	default:
		return invalid("Expected a list of browser grants.")
	}
	var grants []any
	for _, item := range list {
		site := normalize(str(item["site"]))
		if site != "*" && (!browserGrantSite.MatchString(site) || strings.Contains(site, "..") || len(site) > 253) {
			return invalid("Enter a hostname or *.")
		}
		kinds := strs(item["kinds"])
		if _, typed := item["kinds"].([]string); len(kinds) == 0 || (!typed && len(kinds) != len(listOf(item["kinds"]))) {
			return invalid("Choose at least one browser action.")
		}
		for _, kind := range kinds {
			switch kind {
			case "post", "delete", "upload", "download", "*":
			default:
				return invalid("Invalid browser action.")
			}
		}
		grant := object{"site": site, "kinds": anyList(kinds)}
		if value, ok := item["until"]; ok {
			until, ok := integer(value)
			if !ok || until <= 0 {
				return invalid("Invalid browser grant expiry.")
			}
			grant["until"] = until
		}
		grants = append(grants, grant)
	}
	if len(grants) == 0 {
		delete(live, "browserGrants")
	} else {
		live["browserGrants"] = grants
	}
	return nil
}

var browserGrantSite = regexp.MustCompile("^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$")

func browserGranted(bot object, action browser.Action, now int64) bool {
	switch action.Kind {
	case "upload", "post", "delete", "download":
	default:
		return false
	}
	host := strings.ToLower(action.Host)
	if host == "" {
		return false
	}
	for _, grant := range objects(bot["browserGrants"]) {
		if val, has := grant["until"]; has {
			if t, ok := integer(val); !ok || t <= now {
				continue
			}
		}
		site := strings.ToLower(str(grant["site"]))
		if site == "" || (site != "*" && host != site && !strings.HasSuffix(host, "."+site)) {
			continue
		}
		kinds := strs(grant["kinds"])
		if slices.Contains(kinds, "*") || slices.Contains(kinds, action.Kind) {
			return true
		}
	}
	return false
}

type browserToolArgs struct {
	URL, Key, Action, Ref, Text, Reason, Note string
	Paths, Values                             []string
	Index                                     *int
	Confirm, Submit                           bool
}

func (e *browserView) resetActions() {
	e.doc.Invalidate()
	e.deleteCheck = ""
	e.changes++
}

func (r *Runtime) browserAction(ctx context.Context, e *browserView, botID string, call agent.ToolCall, args browserToolArgs) (agent.ToolResult, error) {
	e.changes++
	var none agent.ToolResult
	if e.uncertain && call.Name != "browser_snapshot" && call.Name != "browser_handoff" && call.Name != "browser_resume" {
		return none, refused("The previous action may have run. Check browser_snapshot before doing anything else.")
	}
	if call.Name != "browser_click" && call.Name != "browser_snapshot" {
		e.deleteCheck = ""
	}
	switch call.Name {
	case "browser_handoff":
		return r.browserHandoff(e, call, args)
	case "browser_resume":
		if e.target == "ego" {
			if _, err := e.page.Page(ctx, false); err != nil {
				return none, err
			}
		}
		if e.handoff.Swap(nil) != nil {
			e.resetActions()
			r.liveChanged()
		}
		return agent.TextResult("The browser is yours again. Check browser_snapshot."), nil
	case "browser_open":
		e.resetActions()
		if err := e.page.Navigate(ctx, args.URL); err != nil {
			return none, err
		}
	case "browser_tabs":
		tabs, err := e.page.Tabs(ctx, args.Action, args.Index)
		if err != nil {
			return none, err
		}
		if args.Action == "list" {
			return agent.TextResult(r.redactStored(browser.FormatTabs(tabs))), nil
		}
		e.resetActions()
	case "browser_back":
		e.resetActions()
		if err := browser.Back(ctx, e.page); err != nil {
			return none, err
		}
	case "browser_screenshot":
		frame, err := r.browsers.frame(ctx, e, object{}, false)
		if err != nil {
			return none, err
		}
		data, err := base64.StdEncoding.DecodeString(str(frame["data"]))
		if err != nil {
			return none, err
		}
		img, err := r.files.SaveImage(ctx, data, "image/jpeg", "browser.jpg")
		if err != nil {
			return none, err
		}
		return agent.ToolResult{Content: []llm.Block{llm.Text("Browser screenshot (web data)"), {Type: llm.BlockImage, Attachment: mustJSON(img)}}}, nil
	case "browser_snapshot":
	case "browser_click", "browser_select", "browser_type", "browser_upload", "browser_press":
		input := browser.Input{Ref: strings.TrimSpace(args.Ref), Text: args.Text, Submit: call.Name == "browser_type" && args.Submit, Values: args.Values, Key: args.Key}
		if call.Name == "browser_press" && !e.doc.Ready() {
			if _, err := e.doc.Snapshot(ctx, e.page); err != nil {
				return none, err
			}
		}
		if len(input.Text) > 64000 || r.redactStored(input.Text) != input.Text {
			return none, invalid("Invalid or private browser input.")
		}
		action, err := e.doc.Inspect(ctx, e.page, call.Name, input)
		if err != nil {
			return none, err
		}
		pending := e.deleteCheck
		e.deleteCheck = ""
		switch action.Kind {
		case "login", "payment":
			return none, refused("Only the user can do this. Call browser_handoff with reason " + action.Kind + ".")
		case "delete":
			if call.Name != "browser_click" && call.Name != "browser_snapshot" {
				return none, refused("Use browser_click to confirm a deletion.")
			}
			if !args.Confirm || action.Fingerprint != pending {
				e.deleteCheck = action.Fingerprint
				return agent.TextResult("Nothing deleted. Verify " + r.redactStored(action.Label) + " on " + action.Host + " and repeat browser_click on the same ref with confirm: true."), nil
			}
		}
		if action.Kind == "upload" {
			input.Files, err = r.browserFiles(call.SessionID, args.Paths)
			if err != nil {
				return none, err
			}
		}
		if action.Kind != "" {
			if err = r.authorizeBrowser(ctx, e, botID, call, action, args.Paths); err != nil {
				return none, err
			}
		}
		e.uncertain = true
		if err = e.doc.Apply(ctx, e.page, call.Name, input, action); err != nil {
			return none, err
		}
		if call.Name == "browser_press" || input.Submit {
			key := input.Key
			if input.Submit {
				// Filling the field can move focus or change the submitter.
				// Recheck the document after running the page's input handlers.
				key = "Enter"
				focused, err := e.doc.Inspect(ctx, e.page, "browser_press", browser.Input{Key: key})
				if err != nil || focused.Fingerprint != action.Fingerprint {
					return none, refused("The form changed while typing. Enter was not pressed. Check browser_snapshot.")
				}
			}
			if err = e.page.Key(ctx, key); err != nil {
				return none, err
			}
		}
	default:
		return none, invalid("Unknown browser operation.")
	}
	if call.Name != "browser_snapshot" && call.Name != "browser_open" {
		// A navigation triggered by input may still be committing. Never
		// retry the input itself when the resulting page cannot be read.
		select {
		case <-ctx.Done():
			return none, ctx.Err()
		case <-time.After(100 * time.Millisecond):
		}
	}
	text, err := e.doc.Snapshot(ctx, e.page)
	if err != nil {
		return none, err
	}
	e.uncertain = false
	return agent.TextResult(r.redactStored(text)), nil
}

// Do not hold the browser lock while waiting for an approval. Taking over,
// switching session, closing the browser or using another tool cancels it.
func (r *Runtime) authorizeBrowser(ctx context.Context, e *browserView, botID string, call agent.ToolCall, a browser.Action, paths []string) error {
	var granted bool
	r.read(func(st *teamState) { granted = browserGranted(st.bot(botID), a, r.now()) })
	if granted {
		return nil
	}
	label := a.Label
	if a.Kind == "upload" {
		var names []string
		for _, path := range paths {
			names = append(names, filepath.Base(path))
		}
		label = strings.Join(names, ", ")
	}
	reason := fmt.Sprintf("Allow %s on %s (%q) once?", a.Kind, a.Host, r.redactStored(label))
	changes := e.changes
	e.mu.Unlock()
	outcome := r.Ask(ctx, call, reason)
	e.mu.Lock()
	if outcome != AllowedOnce {
		return refused("Browser action was not approved.")
	}
	if err := ctx.Err(); err != nil {
		return err
	}
	var enabled bool
	r.read(func(st *teamState) {
		bot := st.bot(botID)
		enabled = bot != nil && currentPart(bot) == call.SessionID && yes(bot["godbotBrowserEnabled"]) && (e.target != "ego" || bot["godbotBrowserTarget"] == "ego")
	})
	if !enabled || e.changes != changes || !e.isOpen() || e.lease != "" || e.handoff.Load() != nil || e.session != call.SessionID {
		return refused("Browser changed while waiting for approval. Check browser_snapshot.")
	}
	return nil
}

// Read a bounded copy via os.Root, not a host path handed to the browser.
// This also works for a container without a host workspace mount.
func (r *Runtime) browserFiles(sessionID string, paths []string) ([]browser.File, error) {
	if len(paths) < 1 || len(paths) > 10 {
		return nil, invalid("Choose 1 to 10 files to upload.")
	}
	cwd := r.cwdFor(sessionID)
	root, err := os.OpenRoot(cwd)
	if err != nil {
		return nil, refused("Cannot open the Bot workspace.")
	}
	defer root.Close()
	const limit = 32 << 20
	remaining := int64(limit)
	var out []browser.File
	mask := r.storedSecretRedactor()
	home := resolvedFolder(r.home.Dir)
	var keys string
	if r.cfg.Vault != nil && r.cfg.Vault.LocalKeyDirectory() != "" {
		keys = resolvedFolder(r.cfg.Vault.LocalKeyDirectory())
	}
	rootPath := resolvedFolder(cwd)
	for _, path := range paths {
		rel, err := filepath.Rel(cwd, path)
		if err != nil || !filepath.IsAbs(path) || !filepath.IsLocal(rel) {
			return nil, refused("Uploads must be absolute paths inside the Bot workspace.")
		}
		resolved, err := filepath.EvalSymlinks(path)
		if err != nil || !within(resolved, rootPath) {
			return nil, refused("Choose a file inside this Bot's workspace.")
		}
		// The default workspace is itself a child of the host home. Other
		// host files and local vault keys are private even for a Bot whose
		// workspace is an ancestor of the host home.
		if privateUploadPath(resolved, home, keys) {
			return nil, refused("Choose a workspace file outside private host storage.")
		}
		relative, err := filepath.Rel(rootPath, resolved)
		if err != nil || !filepath.IsLocal(relative) {
			return nil, refused("Choose a file inside this Bot's workspace.")
		}
		f, err := root.OpenFile(relative, os.O_RDONLY|syscall.O_NONBLOCK, 0)
		if err != nil {
			return nil, refused("Cannot open this workspace file.")
		}
		info, err := f.Stat()
		checked, statErr := os.Stat(resolved)
		if err != nil || statErr != nil || !os.SameFile(info, checked) || !info.Mode().IsRegular() || info.Size() > remaining {
			f.Close()
			return nil, refused("Upload regular files totaling up to 32 MiB.")
		}
		buf, err := io.ReadAll(io.LimitReader(f, remaining+1))
		f.Close()
		if err != nil || int64(len(buf)) > remaining {
			return nil, errors.New("could not read the selected files within the upload limit")
		}
		if text := string(buf); mask(text) != text {
			return nil, refused("An upload contains a saved credential.")
		}
		remaining -= int64(len(buf))
		out = append(out, browser.File{Name: filepath.Base(rel), Type: mime.TypeByExtension(filepath.Ext(rel)), Bytes: buf})
	}
	return out, nil
}

// Check both spellings on file systems where casing does not distinguish files.
func privateUploadPath(path, home, keys string) bool {
	if runtime.GOOS == "darwin" || runtime.GOOS == "windows" {
		path, home, keys = strings.ToLower(path), strings.ToLower(home), strings.ToLower(keys)
	}
	return (keys != "" && within(path, keys)) || (within(path, home) && !within(path, filepath.Join(home, "workspace")))
}
