// $DSH_SECRET_<NAME> placeholders and outbound redaction, ported from
// src/host/team-runtime/core/secrets.js, capabilities.js and connectors/index.js
// (Godbot 0.2.71).

package secrets

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/url"
	"regexp"
	"sort"
	"strings"
	"unicode"
	"unicode/utf8"
)

// EnvPrefix is the legacy marker for capability and web_fetch references.
const EnvPrefix = "DSH_SECRET_"

// Value limits (secrets.js). A value shorter than WholeValue is replaced only
// where it stands alone, so a PIN does not erase ordinary words.
const (
	MinValue   = 4
	WholeValue = 8
	MaxValue   = 16384
)

var (
	// NamePattern is a valid secret name.
	NamePattern = regexp.MustCompile(`^[A-Z][A-Z0-9_]{0,63}$`)
	// Reference matches a placeholder in a command, URL, header or environment value.
	Reference      = regexp.MustCompile(`\$DSH_SECRET_([A-Z][A-Z0-9_]*)`)
	namePrefix     = regexp.MustCompile(`(?i)^\$(env:)?`)
	nameEnvPrefix  = regexp.MustCompile(`(?i)^DSH_SECRET_`)
	nameSeparators = regexp.MustCompile(`[\s-]+`)
)

// NormalizeName turns what a Bot or a user typed into a secret name.
func NormalizeName(raw string) string {
	name := strings.TrimSpace(raw)
	name = namePrefix.ReplaceAllString(name, "")
	name = nameEnvPrefix.ReplaceAllString(name, "")
	name = nameSeparators.ReplaceAllString(name, "_")
	return strings.ToUpper(name)
}

// Lookup resolves a secret name to its value.
type Lookup func(name string) (string, bool)

// Expand replaces every placeholder with its value; an unknown name becomes the
// empty string, as the JS host's resolveRefs does.
func Expand(text string, lookup Lookup) string {
	return Reference.ReplaceAllStringFunc(text, func(match string) string {
		value, _ := lookup(match[len("$"+EnvPrefix):])
		return value
	})
}

// ExpandURL replaces placeholders with URL-encoded values, for a URL's path or
// query.
func ExpandURL(text string, lookup Lookup) string {
	return Reference.ReplaceAllStringFunc(text, func(match string) string {
		value, _ := lookup(match[len("$"+EnvPrefix):])
		return EncodeURLComponent(value)
	})
}

// EncodeURLComponent is encodeURIComponent with !'()* encoded too, so the URL
// sent out holds the same text the redactor looks for.
func EncodeURLComponent(value string) string {
	var out strings.Builder
	for i := 0; i < len(value); i++ {
		c := value[i]
		if (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '-' || c == '_' || c == '.' || c == '~' {
			out.WriteByte(c)
			continue
		}
		fmt.Fprintf(&out, "%%%02X", c)
	}
	return out.String()
}

// Named is a secret name and value for the redactor.
type Named struct {
	Name  string
	Value string
}

const Redacted = "[REDACTED]"

type redaction struct {
	value string
	short bool
}

// Masker is an immutable snapshot. Keep it for the lifetime of the command,
// including late output after a key has been rotated or revoked.
type Masker []redaction

func MaskValues(values map[string]string) Masker {
	entries := make([]Named, 0, len(values))
	for name, value := range values {
		entries = append(entries, Named{Name: name, Value: value})
	}
	return NewMasker(entries)
}

// Derive common browser and Python variants from the escaped component.
// Only literal punctuation differs, and percent signs are already escaped.
var (
	jsComponent   = strings.NewReplacer("%21", "!", "%27", "'", "%28", "(", "%29", ")", "%2A", "*")
	formComponent = strings.NewReplacer("%2A", "*", "~", "%7E")
)

func NewMasker(entries []Named) Masker {
	var pairs Masker
	seen := make(map[string]bool)
	for _, entry := range entries {
		value := entry.Value
		if jsLength(value) < MinValue {
			continue
		}
		add := func(form string) {
			if !seen[form] {
				pairs = append(pairs, redaction{form, jsLength(form) < WholeValue})
				seen[form] = true
			}
		}
		add(value)
		add(jsonEscaped(value))
		if escaped, err := json.Marshal(value); err == nil {
			add(string(escaped[1 : len(escaped)-1]))
		}
		component, query := EncodeURLComponent(value), url.QueryEscape(value)
		for _, encoded := range []string{
			component, query, url.PathEscape(value),
			jsComponent.Replace(component),            // encodeURIComponent
			formComponent.Replace(query),              // URLSearchParams
			strings.ReplaceAll(component, "%2F", "/"), // urllib.parse.quote
		} {
			add(encoded)
			// Lowercase only escape digits. Literal letters are case sensitive.
			if strings.Contains(encoded, "%") {
				b := []byte(encoded)
				for i := 0; i+2 < len(b); i++ {
					if b[i] == '%' {
						copy(b[i:i+3], strings.ToLower(encoded[i:i+3]))
						i += 2
					}
				}
				add(string(b))
			}
		}
		for _, encoding := range []*base64.Encoding{base64.StdEncoding, base64.URLEncoding} {
			encoded := encoding.EncodeToString([]byte(value))
			add(encoded)
			add(strings.TrimRight(encoded, "="))
		}
	}
	sort.Slice(pairs, func(i, j int) bool { return len(pairs[i].value) > len(pairs[j].value) })
	return pairs
}

func Redactor(entries []Named) func(string) string { return NewMasker(entries).Redact }

// Redact avoids masking short substrings of ordinary words in prose.
func (m Masker) Redact(text string) string {
	out, _ := m.mask(text, true, true)
	return out
}

// Command also masks a short credential embedded in a longer identifier.
func (m Masker) Command(text string) string {
	out, _ := m.mask(text, false, true)
	return out
}

// Split returns the safe part of a stream and a possible credential prefix.
// Prepend the prefix to the next chunk, then call Command at end of stream.
func (m Masker) Split(text string) (string, string) {
	return m.mask(text, false, false)
}

func (m Masker) mask(text string, wordBoundary, final bool) (string, string) {
	if len(m) == 0 || text == "" {
		return text, ""
	}
	if final {
		found := false
		for _, pair := range m {
			if strings.Contains(text, pair.value) {
				found = true
				break
			}
		}
		if !found {
			return text, ""
		}
	}
	var out strings.Builder
	start := 0
scan:
	for i := 0; i < len(text); {
		for _, pair := range m {
			if text[i] != pair.value[0] {
				continue
			}
			if !final && len(text)-i < len(pair.value) && strings.HasPrefix(pair.value, text[i:]) {
				out.WriteString(text[start:i])
				return out.String(), text[i:]
			}
			if !strings.HasPrefix(text[i:], pair.value) {
				continue
			}
			if wordBoundary && pair.short {
				before, _ := utf8.DecodeLastRuneInString(text[:i])
				after, _ := utf8.DecodeRuneInString(text[i+len(pair.value):])
				if isWordRune(before) || isWordRune(after) {
					continue
				}
			}
			out.WriteString(text[start:i])
			out.WriteString(Redacted)
			i += len(pair.value)
			start = i
			continue scan
		}
		// Preserve existing markers, but first check for a longer value that
		// itself starts with the marker.
		if strings.HasPrefix(text[i:], Redacted) {
			i += len(Redacted)
			continue
		}
		i++
	}
	if start == 0 {
		return text, ""
	}
	out.WriteString(text[start:])
	return out.String(), ""
}

func isWordRune(r rune) bool {
	return r >= 0 && (unicode.IsLetter(r) || unicode.IsNumber(r))
}

// jsonEscaped is JSON.stringify(value).slice(1, -1).
func jsonEscaped(value string) string {
	var out strings.Builder
	encoder := json.NewEncoder(&out)
	encoder.SetEscapeHTML(false)
	_ = encoder.Encode(value)
	text := strings.TrimSuffix(out.String(), "\n")
	text = strings.ReplaceAll(text, ` `, " ")
	text = strings.ReplaceAll(text, ` `, " ")
	return text[1 : len(text)-1]
}

// RedactDeep applies redact to every string in decoded JSON (maps, slices,
// strings); other values are returned as they are.
func RedactDeep(value any, redact func(string) string) any {
	switch typed := value.(type) {
	case string:
		return redact(typed)
	case json.RawMessage:
		return RedactJSON(typed, redact)
	case []string:
		out := make([]string, len(typed))
		for i, item := range typed {
			out[i] = redact(item)
		}
		return out
	case map[string]string:
		out := make(map[string]string, len(typed))
		for key, item := range typed {
			out[key] = redact(item)
		}
		return out
	case []any:
		out := make([]any, len(typed))
		for i, item := range typed {
			out[i] = RedactDeep(item, redact)
		}
		return out
	case map[string]any:
		out := make(map[string]any, len(typed))
		for key, item := range typed {
			out[key] = RedactDeep(item, redact)
		}
		return out
	}
	return value
}

// RedactJSON decodes escaped strings without changing JSON number precision.
func RedactJSON(raw json.RawMessage, redact func(string) string) json.RawMessage {
	if len(raw) == 0 {
		return nil
	}
	var value any
	decoder := json.NewDecoder(bytes.NewReader(raw))
	decoder.UseNumber()
	if !json.Valid(raw) || decoder.Decode(&value) != nil {
		return json.RawMessage(redact(string(raw)))
	}
	out, err := json.Marshal(RedactDeep(value, redact))
	if err != nil {
		return nil
	}
	return out
}

// EntryLookup resolves placeholders for one Bot: a name resolves when the Bot may
// use the secret; an imported entry's value comes from the vault.
func EntryLookup(entries []Entry, vault *Vault, botID string) Lookup {
	return func(name string) (string, bool) {
		for _, entry := range entries {
			if entry.Name != name || !entry.CanUse(botID) {
				continue
			}
			if entry.Value != "" || entry.VaultItem == "" || vault == nil {
				return entry.Value, entry.Value != ""
			}
			value, ok, err := vault.Get(entry.VaultItem)
			return value, ok && err == nil
		}
		return "", false
	}
}
