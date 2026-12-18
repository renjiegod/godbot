package team

import (
	"strings"

	"github.com/renjiegod/godbot/internal/cli"
)

// Use the same registry as discovery. An installed or offline CLI remains
// recognizable, but a saved Bot cannot re-register a removed built-in.
var nativeNames = func() map[string]string {
	names := map[string]string{}
	for _, def := range cli.Builtin() {
		names[def.Route()] = def.Name
	}
	return names
}()

// Older workspaces may have cached discovery or model rows for removed CLIs.
// Keep the original Bot and conversation bindings for history and engine changes.
func unknownBuiltin(ref string) bool {
	route, _, _ := strings.Cut(ref, "/")
	return strings.HasPrefix(route, cli.RoutePrefix) && nativeNames[route] == "" &&
		!strings.HasPrefix(route, cli.CustomPrefix) && !strings.HasPrefix(route, "local-sandbox-")
}

func detectedAgents(stored object) []object {
	detected := []object{}
	for _, agent := range objects(stored["detected"]) {
		if !unknownBuiltin(str(agent["route"])) {
			detected = append(detected, agent)
		}
	}
	return detected
}

type nativeRoute struct {
	id, name string
	models   []any
	seen     map[string]bool
}

func (v *readView) nativeCatalog() []*nativeRoute {
	ws := v.workspace()
	stored := obj(ws.fields["localAgents"])
	routes := []*nativeRoute{}
	byRoute := map[string]*nativeRoute{}
	register := func(id, name string) {
		if id != "" && name != "" && byRoute[id] == nil {
			entry := &nativeRoute{id: id, name: name, models: []any{}, seen: map[string]bool{}}
			byRoute[id] = entry
			routes = append(routes, entry)
		}
	}
	for _, agent := range detectedAgents(stored) {
		id := str(agent["route"])
		register(id, firstString(agent["name"], nativeNames[id]))
	}
	for _, agent := range objects(stored["custom"]) {
		if id := str(agent["id"]); id != "" {
			register("local-acp-"+id, str(agent["name"]))
		}
	}
	var used []string
	for _, bot := range ws.all("bots") {
		refs := append([]string{str(bot["model"]), str(bot["appliedModel"])}, stringsOf(obj(bot["failover"])["agents"])...)
		for _, profile := range objects(obj(bot["agentRouting"])["profiles"]) {
			refs = append(refs, str(profile["model"]))
		}
		for _, ref := range refs {
			id, model, ok := strings.Cut(ref, "/")
			if !ok || model == "" {
				continue
			}
			name := nativeNames[id]
			if name == "" && (strings.HasPrefix(id, "local-acp-") || strings.HasPrefix(id, "local-sandbox-")) {
				name = id
			}
			register(id, name)
			if byRoute[id] != nil {
				used = append(used, ref)
			}
		}
	}
	for _, route := range routes {
		catalog := nonNull(obj(stored["models"])[route.id], obj(stored["catalogs"])[route.id])
		known := map[string]object{}
		for _, model := range objects(catalog) {
			if id := str(model["id"]); id != "" {
				known[id] = model
			}
		}
		base := known["default"]
		if base == nil {
			base = object{"id": "default", "name": "CLI default"}
		}
		route.addModel(base)
		for _, model := range objects(catalog) {
			route.addModel(model)
		}
	}
	for _, ref := range used {
		id, model, _ := strings.Cut(ref, "/")
		byRoute[id].addModel(object{"id": model, "name": model})
	}
	return routes
}

func (r *nativeRoute) addModel(row object) {
	if id := str(row["id"]); id != "" && !r.seen[id] {
		r.seen[id] = true
		r.models = append(r.models, row)
	}
}
