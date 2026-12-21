package connectors

import (
	"bytes"
	"encoding/json"
	"fmt"
	"strings"
)

// contentBlock is the part of an MCP content block the projection reads.
type contentBlock struct {
	Type     string  `json:"type"`
	Text     *string `json:"text"`
	MimeType string  `json:"mimeType"`
	Data     string  `json:"data"`
	Name     *string `json:"name"`
	URI      *string `json:"uri"`
}

// ResultText is the text-only projection, also used for MCP errors.
func ResultText(content []json.RawMessage, tool string) string {
	return ResultContent(content, tool, nil)
}

// ResultContent keeps binary data out of the receipt. A caller can admit
// images for immediate delivery, in the order indicated by the numbered
// markers in the text. Unsupported blocks still have a text fallback.
func ResultContent(content []json.RawMessage, tool string, admit func(mediaType, data string) bool) string {
	var lines []string
	images := 0
	for _, raw := range content {
		var block contentBlock
		if err := json.Unmarshal(raw, &block); err != nil || !bytes.HasPrefix(bytes.TrimSpace(raw), []byte("{")) {
			lines = append(lines, "[unsupported MCP content block: expected an object]")
			continue
		}
		switch block.Type {
		case "text":
			if block.Text != nil {
				lines = append(lines, *block.Text)
			}
		case "image":
			if admit != nil && admit(block.MimeType, block.Data) {
				images++
				lines = append(lines, fmt.Sprintf("[MCP image %d (%s), omitted from Godbot history]", images, block.MimeType))
				continue
			}
			media := block.MimeType
			if media == "" {
				media = "unknown media type"
			}
			lines = append(lines, "[image unavailable: "+media+"; this result was not admitted to durable model context; raw image data remains available to programmatic callers]")
		case "resource_link":
			if block.Name == nil || block.URI == nil {
				lines = append(lines, "[resource link unavailable: the MCP block is missing its name or URI]")
			} else {
				lines = append(lines, fmt.Sprintf("Resource link: %s (%s)", *block.Name, *block.URI))
			}
		case "audio":
			media := block.MimeType
			if media == "" {
				media = "unknown media type"
			}
			lines = append(lines, "[audio result unsupported: "+media+"; raw audio data remains available to programmatic callers]")
		case "resource":
			lines = append(lines, "[embedded resource unsupported; raw resource data remains available to programmatic callers]")
		default:
			lines = append(lines, "[unsupported MCP content type: "+block.Type+"]")
		}
	}
	if len(lines) == 0 {
		return "(" + tool + " returned no model-visible content)"
	}
	return strings.Join(lines, "\n")
}

// ResourceText is dsh-mcp-resources renderResourceResult: the server named, then
// the result as JSON with each binary blob described instead of included.
func ResourceText(server string, result json.RawMessage) string {
	var value any
	decoder := json.NewDecoder(strings.NewReader(string(result)))
	decoder.UseNumber()
	if decoder.Decode(&value) != nil {
		return "MCP server: " + server + "\n" + string(result)
	}
	rendered, err := json.Marshal(describeBlobs(value))
	if err != nil {
		return "MCP server: " + server + "\n" + string(result)
	}
	return "MCP server: " + server + "\n" + string(rendered)
}

func describeBlobs(value any) any {
	switch typed := value.(type) {
	case map[string]any:
		out := make(map[string]any, len(typed))
		for key, item := range typed {
			if blob, ok := item.(string); ok && key == "blob" {
				out[key] = fmt.Sprintf("[binary resource: %d base64 characters; available to programmatic callers]", len(blob))
				continue
			}
			out[key] = describeBlobs(item)
		}
		return out
	case []any:
		out := make([]any, len(typed))
		for i, item := range typed {
			out[i] = describeBlobs(item)
		}
		return out
	}
	return value
}
