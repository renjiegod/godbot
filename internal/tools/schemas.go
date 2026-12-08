package tools

// The model-facing schemas of every tool, generated from the frozen references by
// testdata/gen-schemas.mjs (TestSchemasMatchTheReferences regenerates and
// compares them when Node, the dsh install and node_modules are present).

import (
	"bytes"
	_ "embed"
	"encoding/json"
	"fmt"
	"sync"

	"github.com/renjiegod/godbot/internal/llm"
)

//go:generate sh -c "node testdata/gen-schemas.mjs \"$DSH_PACKAGES\" ../.. > schemas.json.tmp && mv schemas.json.tmp schemas.json"

//go:embed schemas.json
var schemasJSON []byte

// Schema is one tool's name, description and parameter schema, as a model
// request carries them.
type Schema struct {
	Name        string          `json:"name"`
	Description string          `json:"description"`
	Parameters  json.RawMessage `json:"parameters"`
	// Package is the dsh package that registers a built-in; Module the
	// team-runtime module that adds a team tool.
	Package string `json:"package,omitempty"`
	Module  string `json:"module,omitempty"`
}

// LLM is the schema as the model gateway sends it.
func (s Schema) LLM() llm.ToolSchema {
	return llm.ToolSchema{Name: s.Name, Description: s.Description, Parameters: s.Parameters}
}

// Schemas is the generated catalog.
type Schemas struct {
	Source struct {
		Dsh string `json:"dsh"`
	} `json:"source"`
	// Dsh are dsh's built-in tools, in the order the dsh-base composition
	// registers them.
	Dsh []Schema `json:"dsh"`
	// Team are the tools every Bot gets (rt.teamTools).
	Team []Schema `json:"team"`
	// Browser are the Bot browser's tools in the web profile.
	Browser []Schema `json:"browser"`
	// LocalAgent are the tools only a Bot on a local agent CLI gets.
	LocalAgent []Schema `json:"localAgent"`
	// MCPResources join when a connector server offers resources.
	MCPResources []Schema `json:"mcpResources"`
}

var (
	schemasOnce sync.Once
	schemas     *Schemas
	byName      map[string]Schema
)

// Catalog returns the tool catalog for the Go host.
func Catalog() *Schemas {
	schemasOnce.Do(func() {
		var s Schemas
		if err := json.Unmarshal(schemasJSON, &s); err != nil {
			panic(fmt.Sprintf("tools: schemas.json: %s", err))
		}
		for i := range s.Team {
			tool := &s.Team[i]
			switch tool.Name {
			case "list_bots":
				tool.Description += " In a bot's own chat, remote bots on authorized machines are shown with their group and full messaging address."
			case "message_bot":
				tool.Parameters = bytes.Replace(tool.Parameters, []byte("Exact Bot name from list_bots"), []byte("Exact local Bot name or the full godbot://bot/ address from @mentions or list_bots"), 1)
			case "work_context":
				tool.Description = "Read the work item for this turn or a work item available to you in this chat. For an assigned review, returns the current acceptance criteria, submitted evidence and evidence revision."
			case "work_link":
				// Review follow-ups are an extension of the frozen DSH catalog.
				tool.Description = "Attach a work item you own in this chat scope. Pick up a planned item or one awaiting your update. To revise your pending review at the workspace owner's explicit request in the original direct conversation, set revise to true and pass evidence_revision from work_context."
				tool.Parameters = json.RawMessage(`{
					"type": "object",
					"properties": {
						"id": {"type": "string", "description": "The existing work item ID"},
						"revise": {"type": "boolean", "description": "Set to true when the workspace owner explicitly requests a revision in the original direct conversation."},
						"evidence_revision": {"type": "integer", "minimum": 1, "description": "Required when revise is true. Pass the current evidenceRevision from work_context."}
					},
					"required": ["id"]
				}`)
			case "work_submit":
				tool.Description = "Submit the verified result for review. The host routes routine reviews to Bots. Continue the conversation with your normal reply."
				tool.Parameters = json.RawMessage(`{
					"type": "object",
					"properties": {
						"id": {"type": "string", "description": "The work item ID. Omit it when this turn has one work item."},
						"summary": {"type": "string", "description": "Result and what you verified"},
						"requirements_revision": {"type": "number", "description": "Current requirements revision from work_context"},
						"evidence_refs": {"type": "array", "description": "References to verification evidence", "items": {"type": "string"}},
						"owner_review_reason": {"type": "string", "description": "Describe the decision or explicit approval required from the workspace owner. Omit for routine reviews."}
					},
					"required": ["summary"]
				}`)
			}
		}
		s.Team = append(s.Team, Schema{
			Name:        "work_review",
			Description: "Record the decision for a review the host assigned to this turn. Check the current evidence against the acceptance criteria before deciding. Verification should be read-only.",
			Parameters: json.RawMessage(`{
				"type": "object",
				"properties": {
					"id": {"type": "string", "description": "The assigned work item ID"},
					"evidence_revision": {"type": "integer", "minimum": 1, "description": "Current evidenceRevision from work_context"},
					"action": {"type": "string", "enum": ["approve", "request_changes", "escalate"], "description": "Approve if the evidence meets the criteria, request changes if it falls short, or escalate when the owner must decide or approve."},
					"reason": {"type": "string", "description": "What you verified, what must be revised, or the decision the owner needs to make"}
				},
				"required": ["id", "evidence_revision", "action", "reason"]
			}`),
		})
		schemas = &s
		byName = map[string]Schema{}
		for _, group := range [][]Schema{s.Dsh, s.Team, s.Browser, s.LocalAgent, s.MCPResources} {
			for _, schema := range group {
				if _, dup := byName[schema.Name]; dup {
					panic("tools: schemas.json names " + schema.Name + " twice")
				}
				byName[schema.Name] = schema
			}
		}
	})
	return schemas
}

// SchemaOf returns a tool's schema by name.
func SchemaOf(name string) (Schema, bool) {
	Catalog()
	s, ok := byName[name]
	return s, ok
}

func mustSchema(name string) Schema {
	s, ok := SchemaOf(name)
	if !ok {
		panic("tools: no schema for " + name)
	}
	return s
}

func names(group []Schema) []string {
	out := make([]string, len(group))
	for i, s := range group {
		out[i] = s.Name
	}
	return out
}
