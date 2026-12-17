package memory

import (
	"crypto/sha256"
	"fmt"
	"regexp"
	"slices"
	"strings"
	"time"
)

// Only normalise full preference statements. A qualifier, negation, symbol
// or different subject is enough to leave comparison to semantic review.
var (
	replyZH   = regexp.MustCompile(`^(?:用户(?:希望|偏好|喜欢)|请|默认)?(?:用|使用|以)?(中文|英文|英语|日语|法语|德语|西班牙语|简体中文|繁体中文)(?:来)?(?:回复|回答|答复|作答)$`)
	replyEN   = regexp.MustCompile(`^(?:(?:the )?user prefers (?:answers|replies|responses)|(?:please )?(?:reply|answer|respond)) in (chinese|english|japanese|french|german|spanish|simplified chinese|traditional chinese)$`)
	concise   = regexp.MustCompile(`^(?:(?:用户)?(?:喜欢|偏好|希望)(?:简短|简洁|简明)的?(?:回答|回复|答复)|(?:回答|回复|答复)(?:请|尽量)?(?:简短|简洁|简明)|(?:the )?user prefers (?:short|brief|concise) (?:replies|responses|answers)|keep (?:replies|answers|responses) (?:short|brief|concise))$`)
	languages = map[string]string{"中文": "chinese", "英文": "english", "英语": "english", "日语": "japanese", "法语": "french", "德语": "german", "西班牙语": "spanish", "简体中文": "simplified chinese", "繁体中文": "traditional chinese"}
)

func FactKey(text string) string {
	key := strings.TrimSuffix(strings.TrimSuffix(Squash(text), "。"), ".")
	if zh := replyZH.FindStringSubmatch(key); zh != nil {
		return "reply in " + languages[zh[1]]
	}
	if en := replyEN.FindStringSubmatch(key); en != nil {
		return "reply in " + en[1]
	}
	if concise.MatchString(key) {
		return "keep replies brief"
	}
	return Squash(text)
}

type ReviewNote struct {
	ID        string `json:"id"`
	Text      string `json:"text"`
	Added     string `json:"added"`
	Topic     string `json:"topic,omitempty"`
	Until     string `json:"until,omitempty"`
	Protected bool   `json:"-"`
}

// Review is an immutable snapshot. Model calls never hold the store lock.
type Review struct {
	Scope   Scope
	Day     string
	Version string
	Notes   []ReviewNote
}

func fingerprint(files []File) string {
	hash := sha256.New()
	for _, f := range files {
		fmt.Fprintf(hash, "%q:%q\n", f.Name, f.Content)
	}
	return fmt.Sprintf("%x", hash.Sum(nil))
}

func (s *Store) Review(scope Scope) (Review, error) {
	out := Review{Scope: scope, Day: s.Today()}
	err := s.Settled(func() error {
		files, err := s.Load(scope)
		if err != nil {
			return err
		}
		out.Version = fingerprint(files)
		ids := map[string]int{}
		for _, e := range All(files) {
			id := EntryID(e.Entry)
			ids[id]++
			out.Notes = append(out.Notes, ReviewNote{ID: id, Text: e.Text, Added: CleanDay(e.Meta["added"]), Topic: e.File.Topic, Until: CleanDay(e.Meta["until"]),
				Protected: IsPinned(e.Entry) || e.Meta["restored"] != "" || !shortID.MatchString(e.Meta["id"]) || CleanDay(e.Meta["added"]) == "" || LooksSecret(e.Text),
			})
		}
		for i, n := range out.Notes {
			if ids[n.ID] != 1 {
				out.Notes[i].Protected = true
			}
		}
		return nil
	})
	return out, err
}

type Decision struct {
	Retire string `json:"retire"`
	Keep   string `json:"keep"`
	Reason string `json:"reason"`
}

// CompareWrite accepts at most one complete match in the same topic. Only
// the caller's original text can be stored, never text supplied by the reviewer.
func (s *Store) CompareWrite(c Change, v Review, d Decision) (Result, error) {
	if v.Scope != c.Scope || v.Day != s.Today() || d.Keep != "new" || d.Retire == "" || (d.Reason != "duplicate" && d.Reason != "superseded") {
		return s.Add(c)
	}
	for _, n := range v.Notes {
		if n.ID != d.Retire || n.Protected || n.Expired(v.Day) || n.Topic != c.Topic || expiry(c) != n.Until {
			continue
		}
		if d.Reason == "duplicate" && !sameNumbers(n.Text, c.Text) {
			break
		}
		if d.Reason == "duplicate" {
			return s.run(c, func() (Result, error) {
				files, err := s.Load(c.Scope)
				if err != nil {
					return Result{}, err
				}
				if fingerprint(files) != v.Version {
					return s.addNow(c)
				}
				return Result{Message: fmt.Sprintf("Already saved in %s (#%s). Nothing changed.", c.Label, n.ID)}, nil
			})
		}
		c.Version, c.Match, c.Reason = v.Version, n.ID, "superseded"
		return s.Replace(c)
	}
	return s.Add(c)
}

var (
	completedTask = regexp.MustCompile(`(?i)(?:已完成|已上线|已交付|已发布|已验收|已合并|已结案|\b(?:completed|finished|shipped|deployed|merged|delivered|closed)\b)`)
	ongoingRule   = regexp.MustCompile(`(?i)(?:尚未|未完成|待办|等待|仍需|接下来|每次|今后|默认|总是|不要|必须|偏好|长期|\b(?:unconfirmed|not|pending|awaiting|always|never|default|prefer|must|next|until)\b)`)
)
var quantities = regexp.MustCompile(`[-+]?[0-9]+(?:\.[0-9]+)*|[A-Za-z]+(?:\+\+|#)`)

func expiry(c Change) string {
	for _, p := range c.Meta {
		if p.Key == "until" {
			return p.Value
		}
	}
	return ""
}

func compatible(a, b ReviewNote) bool {
	return a.Topic == b.Topic && a.Until == b.Until
}

func sameNumbers(a, b string) bool {
	return slices.Equal(quantities.FindAllString(a, -1), quantities.FindAllString(b, -1))
}

func (n ReviewNote) Expired(day string) bool { return n.Until != "" && n.Until < day }

// Plan accepts references to existing lines only. A model cannot write prose,
// replace across topics or discard a pinned, restored or newly edited fact.
func (v Review) Plan(proposed []Decision) []Decision {
	var out []Decision
	live := map[string]ReviewNote{}
	type key struct{ topic, until, fact string }
	seen := map[key]ReviewNote{}
	used := map[string]bool{}
	for _, n := range v.Notes {
		if n.Protected {
			continue
		}
		if n.Expired(v.Day) {
			out = append(out, Decision{Retire: n.ID, Reason: "expired"})
			continue
		}
		k := key{n.Topic, n.Until, FactKey(n.Text)}
		if prior, ok := seen[k]; ok {
			if prior.Added > n.Added {
				prior, n = n, prior
			}
			out = append(out, Decision{Retire: prior.ID, Keep: n.ID, Reason: "duplicate"})
			delete(live, prior.ID)
			used[n.ID] = true
		}
		seen[k] = n
		live[n.ID] = n
	}
	counts := map[string]int{}
	for _, n := range live {
		counts[n.Topic]++
	}
	today, _ := time.Parse(time.DateOnly, v.Day)
	cutoff := today.AddDate(0, 0, -14).Format(time.DateOnly)
	remaining := map[string]int{}
	for topic, n := range counts {
		remaining[topic] = n / 5
		if topic != "" && n >= 2 {
			remaining[topic] = max(1, remaining[topic])
		}
	}
	for _, d := range proposed {
		old, ok := live[d.Retire]
		if !ok || old.Added == "" || used[old.ID] || remaining[old.Topic] < 1 {
			continue
		}
		if d.Reason == "completed" {
			if d.Keep != "" || old.Added > cutoff || old.Until != "" || !completedTask.MatchString(old.Text) || ongoingRule.MatchString(old.Text) {
				continue
			}
		} else {
			keep, ok := live[d.Keep]
			if !ok || keep.ID == old.ID || used[keep.ID] || !compatible(old, keep) || keep.Added < old.Added {
				continue
			}
			switch d.Reason {
			case "duplicate":
				if !sameNumbers(old.Text, keep.Text) {
					continue
				}
			case "superseded":
				if keep.Added == old.Added {
					continue
				}
			default:
				continue
			}
			used[keep.ID] = true
		}
		used[old.ID] = true
		remaining[old.Topic]--
		out = append(out, d)
	}
	return out
}

// ApplyReview revalidates the whole inventory and journals each retired entry
// as a normal, individually reversible removal. A crash can only leave a prefix.
func (s *Store) ApplyReview(v Review, proposed []Decision, check func() error) (int, error) {
	count := 0
	c := Change{Scope: v.Scope, Check: check, Actor: Actor{ID: "upkeep", Name: "Godbot", Auto: true}}
	_, err := s.run(c, func() (Result, error) {
		files, err := s.Load(v.Scope)
		if err != nil {
			return Result{}, err
		}
		if s.Today() != v.Day || fingerprint(files) != v.Version {
			return Result{}, fail(CodeNoMatch, "Memory changed during review. Try again.")
		}
		for _, d := range v.Plan(proposed) {
			if count >= 32 {
				break
			}
			if count > 0 {
				if check != nil {
					if err := check(); err != nil {
						return Result{}, err
					}
				}
				files, err = s.Load(v.Scope)
				if err != nil {
					return Result{}, err
				}
			}
			old, err := findOne(files, "", d.Retire, "memory")
			if err != nil {
				return Result{}, err
			}
			c.Reason, c.Kept = d.Reason, d.Keep
			if _, err = s.removeNow(c, files, old); err != nil {
				return Result{}, err
			}
			count++
		}
		return Result{}, nil
	})
	return count, err
}

// WorkStatus recognises standalone card updates, not notes which merely
// mention a card. Err on the side of keeping mixed decisions and preferences.
var cardUpdate = regexp.MustCompile(`(?i)^(?:工作(?:项|单|卡)|任务|task|work item)?\s*GB-[1-9][0-9]*(:|：|\s|已|正在|完成|待|[（(])`)
var durableWords = regexp.MustCompile(`(?i)(?:要求|决定|规则|记住|原则|约定|应当|以后|需要|希望|只要|如果|不得|方案|教训|\b(?:user|preference|decision|wants?|rule|should|policy|lesson|remember|require[ds]?)\b)`)
var updateWords = regexp.MustCompile(`(?i)(?:正在|待审|已通过|已取消|已关闭|已提交|已修复|已部署|已验证|已转交|已交接|已结束|\b(?:approved|verified|submitted|cancelled|canceled|in review|in progress|accepted|fixed)\b)`)

func WorkStatus(text string) bool {
	text = strings.TrimSpace(text)
	return cardUpdate.MatchString(text) && !ongoingRule.MatchString(text) && !durableWords.MatchString(text) &&
		(completedTask.MatchString(text) || updateWords.MatchString(text))
}

// Existing agent notes remain editable and searchable through explicit recall.
// User edits, pins and restorations override the automatic context filter.
func HistoryOnly(e Entry) bool {
	return !IsPinned(e) && e.Meta["restored"] == "" && e.Meta["by"] != "user" &&
		(strings.HasPrefix(e.Meta["source"], "part ") || strings.HasPrefix(e.Meta["source"], "group ")) && WorkStatus(e.Text)
}
