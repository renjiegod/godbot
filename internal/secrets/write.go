package secrets

import (
	"encoding/json"
	"regexp"
	"strings"

	"github.com/renjiegod/godbot/internal/memory"
)

// WriteRequest is the complete argument list. No caller-supplied value,
// file, command, Bot ID or scope is ever accepted by save_secret.
type WriteRequest struct {
	Name    string `json:"name"`
	Purpose string `json:"purpose"`
	Source  string `json:"source"`
	Receipt string `json:"receipt,omitempty"`
}

var writeReceipt = regexp.MustCompile(`^[0-9a-f]{64}$`)

// ParseWrite only admits non-sensitive metadata and a helper receipt.
// Re-encode the validated fields before logging, never the original JSON.
func ParseWrite(raw string) (WriteRequest, bool) {
	var args WriteRequest
	var fields map[string]string
	if json.Unmarshal([]byte(raw), &fields) != nil {
		return WriteRequest{}, false
	}
	for k, v := range fields {
		switch k {
		case "name":
			args.Name = NormalizeName(v)
		case "purpose":
			args.Purpose = strings.TrimSpace(v)
		case "source":
			args.Source = v
		case "receipt":
			if !writeReceipt.MatchString(v) {
				return WriteRequest{}, false
			}
			args.Receipt = v
		default:
			return WriteRequest{}, false
		}
	}
	if EnvName(args.Name) == "" || memory.LooksSecret(args.Name) || args.Purpose == "" ||
		jsLength(args.Purpose) > 300 || strings.ContainsRune(args.Purpose, 0) || memory.LooksSecret(args.Purpose) ||
		(args.Source != "generate" && args.Source != "stdin") ||
		(args.Receipt != "" && args.Source != "stdin") {
		return WriteRequest{}, false
	}
	return args, true
}
