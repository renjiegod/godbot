package team

import (
	"context"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"reflect"
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/secrets"
)

func workbenchSessionFixture(t *testing.T) object {
	t.Helper()
	var state object
	if err := json.Unmarshal([]byte(`{
		"bots":[
			{"id":"bot","sessionId":"part","model":"p/m","workDir":"host-only",
			 "conversations":[{"id":"old","head":"old","parts":["old"]},{"id":"part","head":"part","parts":["part"]}]},
			{"id":"other","sessionId":"other-part"}
		],
		"rooms":[{"id":"room","sessionId":"room-part","parts":["room-member"],"ownParts":["room-old"]}],
		"models":[{"id":"m","ref":"p/m","apiKey":"credential"}],
		"questions":{"part":{"id":"question","question":"Choose","secret":"private"},"unlisted":{"id":"ghost"}},
		"views":{"part":{"id":"view","title":"A view","view":{"type":"text","text":"hello"}}},
		"secretRequests":{
			"bot":[
				{"id":"pending-fill","sessionId":"part","name":"API_KEY","purpose":"Deploy","kind":"fill","status":"pending","askedAt":10},
				{"id":"settled-card","sessionId":"part","name":"OLD_KEY","purpose":"Old","kind":"fill","status":"saved","askedAt":9}
			],
			"unlisted":[{"id":"ghost-secret","sessionId":"ghost","name":"GHOST_KEY","kind":"fill","status":"pending"}]
		},
		"work":{"approvals":[{"id":"answerable","sessionId":"part"},{"id":"different","sessionId":"other-part"},
			{"id":"not-answerable","sessionId":"part","answerable":false}]},
		"secrets":[{"name":"private"}]
	}`), &state); err != nil {
		t.Fatal(err)
	}
	return state
}

func TestWorkbenchSessionGatewayScopesOperations(t *testing.T) {
	state := workbenchSessionFixture(t)
	objects(state["bots"])[0]["model"] = "local-codex-cli/default"
	objects(state["bots"])[1]["model"] = "local-sandbox-claude-alpha_w_0123456789abcdef/default"
	for _, tc := range []struct {
		endpoint, input, want string
	}{
		{"local-agent-usage", `{"botId":"bot","refreshHistory":true,"journalOnly":true}`, `{"botId":"bot","refreshHistory":true}`},
		{"local-agent-usage", `{}`, ""},
		{"local-agent-usage", `{"botId":null}`, ""},
		{"local-agent-usage", `{"botId":"unknown"}`, ""},
		{"workbench-bot-quota", `{"botId":"bot","kind":"codex","accountId":null,"action":"provider-usage-refresh"}`, `{"botId":"bot","kind":"codex","accountId":null}`},
		{"workbench-bot-quota", `{"botId":"bot","kind":"claude","refresh":true}`, ""},
		{"workbench-bot-quota", `{"botId":"bot","kind":"codex","accountId":"alpha"}`, ""},
		{"workbench-bot-quota", `{"botId":"other","kind":"claude","accountId":"alpha","refresh":true}`, `{"botId":"other","kind":"claude","accountId":"alpha","refresh":true}`},
		{"workbench-bot-quota", `{"botId":"other","kind":"claude","accountId":"beta","refresh":true}`, ""},
		{"workbench-bot-quota", `{"botId":"other","kind":"claude"}`, ""},
		{"workbench-bot-quota", `{"kind":"codex"}`, ""},
		{"group-search", `{"roomId":"room","query":"word","before":9,"offset":5,"path":"private"}`, `{"roomId":"room","query":"word","before":9,"offset":5}`},
		{"group-search", `{"roomId":"room-member","query":"word"}`, ""},
		{"group-search", `{"roomId":"part","query":"word"}`, ""},
		{"bot-new-part", `{"botId":"bot","workspaceId":"other"}`, `{"botId":"bot"}`},
		{"bot-new-part", `{"botId":"unlisted"}`, ""},
		{"bot-open-part", `{"botId":"bot","sessionId":"old"}`, `{"botId":"bot","sessionId":"old"}`},
		{"bot-open-part", `{"botId":"other","sessionId":"old"}`, ""},
		{"stop-chat", `{"botId":"bot","sessionId":"part"}`, `{"botId":"bot","sessionId":"part"}`},
		{"stop-chat", `{"botId":"other","sessionId":"part"}`, ""},
		{"stop-chat", `{"botId":"bot","sessionId":"old"}`, ""},
		{"update-bot", `{"id":"bot","model":"p/m","changeEngine":true,"permission":"admin","instructions":"host-only"}`, `{"id":"bot","model":"p/m"}`},
		{"answer-question", `{"sessionId":"part","questionId":"question","answer":{"selected":["One"]}}`, `{"sessionId":"part","questionId":"question","answer":{"selected":["One"]}}`},
		{"answer-question", `{"sessionId":"unlisted","questionId":"ghost"}`, ""},
		{"approval-answer", `{"sessionId":"part","id":"answerable","choice":"reject"}`, `{"sessionId":"part","id":"answerable","choice":"reject"}`},
		{"approval-answer", `{"sessionId":"part","id":"different","choice":"reject"}`, ""},
		{"approval-answer", `{"sessionId":"part","id":"not-answerable","choice":"allow-once"}`, ""},
		{"secret-set", `{"requestId":"pending-fill","value":"fixture-secret","scope":"bot","name":"SPOOF","purpose":"bad"}`, `{"requestId":"pending-fill","scope":"bot","value":"fixture-secret"}`},
		{"secret-set", `{"requestId":"pending-fill","value":"fixture-secret"}`, `{"requestId":"pending-fill","value":"fixture-secret"}`},
		{"secret-set", `{"requestId":"pending-fill","value":"fixture-secret","scope":"all"}`, `{"requestId":"pending-fill","scope":"all","value":"fixture-secret"}`},
		{"secret-set", `{"name":"API_KEY","value":"fixture-secret"}`, ""},
		{"secret-set", `{"requestId":"settled-card","value":"fixture-secret","scope":"bot"}`, ""},
		{"secret-set", `{"requestId":"ghost-secret","value":"fixture-secret","scope":"bot"}`, ""},
		{"secret-set", `{"requestId":"pending-fill","value":"fixture-secret","scope":["bot"]}`, ""},
		{"secret-set", `{"requestId":"pending-fill","scope":"bot"}`, ""},
		{"secret-allow", `{"requestId":"pending-fill","botId":"other"}`, `{"requestId":"pending-fill"}`},
		{"secret-allow", `{"requestId":"settled-card"}`, ""},
		{"secret-allow", `{"requestId":"ghost-secret"}`, ""},
		{"secret-cancel", `{"requestId":"pending-fill","botId":"other"}`, `{"requestId":"pending-fill"}`},
		{"secret-cancel", `{"requestId":"settled-card"}`, ""},
		{"secret-cancel", `{"requestId":"ghost-secret"}`, ""},
		{"exchange-text", `{"a":"bot","b":"other","sessionId":"part","id":"message"}`, `{"a":"bot","b":"other","sessionId":"part","id":"message"}`},
		{"exchange-text", `{"a":"bot","b":"other","sessionId":"room-part","id":"message"}`, ""},
		{"file-text", `{"sessionId":"room-old","attachmentId":"attachment","path":"/arbitrary"}`, `{"sessionId":"room-old","attachmentId":"attachment"}`},
		{"file-text", `{"sessionId":"room-member","attachmentId":"attachment"}`, ""},
		{"file-text", `{"sessionId":"room-part","attachmentId":"attachment","path":"/arbitrary"}`, `{"sessionId":"room-part","attachmentId":"attachment"}`},
		{"stage-file", `{"name":"readme.txt","data":"","path":"/arbitrary"}`, `{"name":"readme.txt","data":""}`},
		{"stage-file", `{"name":"readme.txt","data":"AAAA"}`, `{"name":"readme.txt","data":"AAAA"}`},
		{"stage-file-upload", `{"op":"start","name":"big.bin","size":4096,"path":"/arbitrary"}`, `{"op":"start","name":"big.bin","size":4096}`},
		{"stage-file-upload", `{"op":"start","name":"","size":4096}`, ""},
		{"stage-file-upload", `{"op":"start","name":"big.bin","size":-1}`, ""},
		{"stage-file-upload", `{"op":"start","name":"huge.bin","size":268435457}`, ""},
		{"stage-file-upload", `{"op":"chunk","uploadId":"u1","offset":0,"data":"AAAA","extra":"drop"}`, `{"op":"chunk","uploadId":"u1","offset":0,"data":"AAAA"}`},
		{"stage-file-upload", `{"op":"chunk","uploadId":"u1","offset":0,"data":""}`, ""},
		{"stage-file-upload", `{"op":"chunk","uploadId":"u1","offset":-1,"data":"AAAA"}`, ""},
		{"stage-file-upload", `{"op":"finish","uploadId":"u1","extra":"drop"}`, `{"op":"finish","uploadId":"u1"}`},
		{"stage-file-upload", `{"op":"abort","uploadId":"u1"}`, `{"op":"abort","uploadId":"u1"}`},
		{"stage-file-upload", `{"op":"unknown","uploadId":"u1"}`, ""},
		{"chat-input-status", `{"sessionId":"old","requestId":"request-1","extra":"hidden"}`, `{"sessionId":"old","requestId":"request-1"}`},
		{"chat-input-status", `{"sessionId":"room-member","requestId":"request-1"}`, ""},
		{"chat-input-status", `{"sessionId":"old","requestId":"invalid req"}`, ""},
		{"automation-view", `{}`, ""},
		{"automation-view", `{"conversation":{"id":"bot","sessionId":"part"},"id":"other"}`, `{"conversation":{"id":"bot","sessionId":"part"}}`},
		{"automation-create", `{"conversation":{"id":"bot","sessionId":"part"},"target":{"kind":"task","id":"bot"},"trigger":{"kind":"github"}}`, ""},
		{"automation-history", `{"conversation":{"id":"bot","sessionId":"part"},"source":"message","sessionId":"other-part"}`, ""},
		{"automation-change", `{"conversation":{"id":"bot","sessionId":"part"},"source":"message","sessionId":"part","id":"schedule","target":{"kind":"message","id":"other"}}`, ""},
		{"automation-change", `{"conversation":{"id":"bot","sessionId":"part"},"source":"message","sessionId":"part","id":"schedule","target":{"kind":"message","id":"bot"}}`, `{"conversation":{"id":"bot","sessionId":"part"},"source":"message","sessionId":"part","id":"schedule"}`},
	} {
		t.Run(tc.endpoint+tc.input, func(t *testing.T) {
			called := false
			call := func(ctx context.Context, caller Caller, req Request) Reply {
				if caller != PhoneOwner || !WorkbenchSession(ctx) {
					t.Fatalf("unexpected host caller: %v", caller)
				}
				if req.Endpoint == "state" {
					return Success(state)
				}
				called = true
				var payload, want object
				_ = json.Unmarshal(req.Payload, &payload)
				_ = json.Unmarshal([]byte(tc.want), &want)
				if req.Endpoint != tc.endpoint || !reflect.DeepEqual(payload, want) {
					t.Fatalf("forwarded %s %s, want %s %s", req.Endpoint, req.Payload, tc.endpoint, tc.want)
				}
				return Success(true)
			}
			reply := ServeWorkbench(t.Context(), call, Request{Endpoint: tc.endpoint, Payload: json.RawMessage(tc.input)})
			if tc.want == "" {
				fault(t, reply, "bot/refused")
				if called {
					t.Fatal("out-of-scope request was forwarded")
				}
			} else if !reply.OK || !called {
				t.Fatalf("valid request was rejected: %+v", reply.Error)
			}
		})
	}
}

func TestWorkbenchSessionDoesNotExposeRawAttachmentDownloads(t *testing.T) {
	for _, endpoint := range []string{"image", "file-download"} {
		call := func(context.Context, Caller, Request) Reply {
			t.Fatalf("%s was forwarded", endpoint)
			return Reply{}
		}
		fault(t, ServeWorkbench(t.Context(), call, Request{Endpoint: endpoint}), "bot/forbidden")
	}
}

type workbenchControlsWriter struct{ recordingWriter }

func (*workbenchControlsWriter) WorkbenchTextRedactor() func(string) string {
	return func(text string) string { return strings.ReplaceAll(text, "team-test-key", "[hidden]") }
}

func TestWorkbenchSessionFileTextOnlyReadsVisiblePartAttachment(t *testing.T) {
	home, root := storeFixture(t)
	const content = "A long message with team-test-key."
	digest := fmt.Sprintf("%x", sha256.Sum256([]byte(content)))
	dir := "files/file-objects/" + digest[:2]
	if err := root.MkdirAll(dir, 0700); err != nil {
		t.Fatal(err)
	}
	if err := root.WriteFile(dir+"/"+digest, []byte(content), 0600); err != nil {
		t.Fatal(err)
	}
	seed(t, home,
		`INSERT INTO entities(kind,id,position,data) VALUES
			('rooms','room',0,'{"id":"room","sessionId":"part"}'),
			('bots','other',0,'{"id":"other","sessionId":"other-part"}')`)
	event := `INSERT INTO session_events(session_id,seq,type,time,line) VALUES(?,0,'user/message',1,?)`
	for _, part := range []string{"part", "other-part"} {
		source := object{"kind": "bot", "role": "post", "length": len(content)}
		if part == "other-part" {
			source["role"] = "request"
		}
		line, _ := json.Marshal(object{"seq": 0, "time": 1, "type": "user/message", "data": object{
			"source":  source,
			"content": []object{{"type": "text", "text": "Visible head"}, {"type": "file", "attachment": object{"attachmentId": digest}}},
		}})
		if _, err := home.Main.ExecContext(t.Context(), event, part, string(line)); err != nil {
			t.Fatal(err)
		}
	}
	s := NewService(NewRepository(home, root), Config{Context: t.Context(), Writer: &workbenchControlsWriter{}})
	read := func(part string) Reply {
		payload, _ := json.Marshal(object{"sessionId": part, "attachmentId": digest})
		return ServeWorkbench(t.Context(), s.Call, Request{Endpoint: "file-text", Payload: payload})
	}
	if row := obj(value(t, read("part"))); row["text"] != "A long message with [hidden]." || row["whole"] != true {
		t.Fatalf("incorrect text read: %+v", row)
	}
	fault(t, read("other-part"), "bot/not-found")
	fault(t, read("unlisted"), "bot/refused")
}

func TestWorkbenchSessionControlCardsRedactCredentials(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home,
		`INSERT INTO entities(kind,id,position,data) VALUES ('bots','bot',0,'{"id":"bot","sessionId":"part"}')`,
		`INSERT INTO team_fields(name,value) VALUES
			('questions','{"part":{"id":"question","question":"Use team-test-key?","options":[{"label":"Continue"}]}}'),
			('views','{"part":{"id":"view","view":{"type":"text","text":"content team-test-key"}}}')`)
	s := NewService(NewRepository(home, root), Config{Context: t.Context(), Writer: &workbenchControlsWriter{}})
	reply := ServeWorkbench(t.Context(), s.Call, Request{
		Endpoint: "state", Payload: json.RawMessage(`{"liveStatus":true,"display":true,"controls":true}`),
	})
	view := obj(value(t, reply))
	question := obj(obj(view["questions"])["part"])
	card := obj(obj(view["views"])["part"])
	if question["id"] != "question" || question["question"] != "Use [hidden]?" ||
		obj(card["view"])["text"] != "content [hidden]" {
		t.Fatalf("incorrect live cards: %+v %+v", question, card)
	}
}

func TestWorkbenchExchangeTextCannotFallBackToAnotherPair(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home,
		`INSERT INTO entities(kind,id,position,data) VALUES
			('bots','bot',0,'{"id":"bot","sessionId":"part"}'),
			('bots','other',1,'{"id":"other","sessionId":"other-part"}'),
			('bots','third',2,'{"id":"third","sessionId":"third-part"}'),
			('exchanges','one',0,'{"id":"one","from":"bot","to":"other","text":"message team-test-key"}'),
			('exchanges','two',1,'{"id":"two","from":"other","to":"third","text":"unrelated message"}')`)
	s := NewService(NewRepository(home, root), Config{Context: t.Context(), Writer: &workbenchControlsWriter{}})
	read := func(id string) Reply {
		payload, _ := json.Marshal(object{"sessionId": "part", "a": "bot", "b": "other", "id": id})
		return ServeWorkbench(t.Context(), s.Call, Request{Endpoint: "exchange-text", Payload: payload})
	}
	if row := obj(value(t, read("one"))); row["text"] != "message [hidden]" || row["whole"] != true {
		t.Fatalf("unexpected text read: %+v", row)
	}
	fault(t, read("two"), "bot/stale")
}

func TestWorkbenchExchangePagingRetainsOrderAndHonorsExactCursor(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES
		('bots','bot',0,'{"id":"bot","sessionId":"part"}'),
		('bots','other',1,'{"id":"other","sessionId":"other-part"}')`)
	if err := root.Mkdir("ledger", 0700); err != nil {
		t.Fatal(err)
	}
	var records strings.Builder
	const count = 800
	for i := range count {
		fmt.Fprintf(&records, "{\"id\":\"item-%d\",\"from\":\"bot\",\"to\":\"other\",\"time\":%d,\"delivered\":true,\"text\":\"team-test-key %s\"}\n",
			i, i+1, strings.Repeat("文", 1800))
	}
	if err := root.WriteFile("ledger/pair-bot-other.jsonl", []byte(records.String()), 0600); err != nil {
		t.Fatal(err)
	}
	s := NewService(NewRepository(home, root), Config{Context: t.Context(), Writer: &workbenchControlsWriter{}})
	read := func(fields object) Reply {
		fields["a"], fields["b"], fields["sessionId"] = "bot", "other", "part"
		payload, _ := json.Marshal(fields)
		return ServeWorkbench(t.Context(), s.Call, Request{Endpoint: "exchange", Payload: payload})
	}
	latest := obj(value(t, read(object{"page": true})))
	newer := objects(latest["items"])
	cursor := str(latest["before"])
	if len(newer) == 0 || cursor == "" || cursor != newer[0]["id"] || newer[len(newer)-1]["id"] != "item-799" {
		t.Fatalf("unexpected last page: %d items; cursor %q", len(newer), cursor)
	}
	previous := obj(value(t, read(object{"page": true, "before": cursor})))
	older := objects(previous["items"])
	if previous["before"] != nil || len(older)+len(newer) != count {
		t.Fatalf("incomplete history: %d earlier and %d latest items", len(older), len(newer))
	}
	for i, row := range append(older, newer...) {
		if row["id"] != fmt.Sprintf("item-%d", i) || !strings.HasPrefix(str(row["text"]), "[hidden] ") {
			t.Fatalf("incorrect or unredacted exchange row %d", i)
		}
	}
	for _, page := range []object{latest, previous} {
		bytes, _ := json.Marshal(page)
		if len(bytes) > workbenchPageBytes+1024 {
			t.Fatalf("page exceeds link budget: %d bytes", len(bytes))
		}
	}
	fault(t, read(object{"page": true, "before": "missing"}), "bot/stale")
	fault(t, read(object{"page": true, "before": 7}), "bot/invalid")
	fault(t, read(object{"before": cursor}), "bot/invalid")
}

func TestWorkbenchUsageAvailableForSandboxAndCustomAgents(t *testing.T) {
	state := workbenchSessionFixture(t)
	objects(state["bots"])[0]["model"] = "local-sandbox-codex-alpha_w_0123456789abcdef/default"
	objects(state["bots"])[1]["model"] = "local-acp-example/default"
	for _, controls := range []bool{false, true} {
		call := func(context.Context, Caller, Request) Reply { return Success(state) }
		view := obj(value(t, ServeWorkbench(t.Context(), call, Request{Endpoint: "state", Payload: encodeJSJSON(object{"liveStatus": true, "display": true, "controls": controls})})))
		bots := objects(view["bots"])
		if controls {
			if bots[0]["engine"] != "local-codex-cli" || bots[1]["engine"] != "local-acp-example" {
				t.Fatalf("missing usage button routes: %+v", bots)
			}
		} else if bots[0]["engine"] != nil || bots[1]["engine"] != nil {
			t.Fatalf("restricted view leaked control routes: %+v", bots)
		}
	}
}

func TestWorkbenchSessionControlsNegotiatedOnlyWhenWritable(t *testing.T) {
	state := workbenchSessionFixture(t)
	called := false
	call := func(_ context.Context, _ Caller, req Request) Reply {
		switch req.Endpoint {
		case "hello", "state":
			return Success(state)
		}
		called = true
		return Success(nil)
	}
	for _, readOnly := range []bool{false, true} {
		if readOnly {
			state["readOnly"] = ReadOnlyReason
		}
		hello := obj(value(t, ServeWorkbench(t.Context(), call, Request{Endpoint: "hello"})))
		view := obj(value(t, ServeWorkbench(t.Context(), call, Request{
			Endpoint: "state", Payload: json.RawMessage(`{"liveStatus":true,"display":true,"controls":true}`),
		})))
		for _, surface := range []object{hello, view} {
			caps := stringsOf(surface["capabilities"])
			if slices.Contains(caps, workbenchSessionCapability) == readOnly ||
				slices.Contains(caps, workbenchChatInputCapability) == readOnly ||
				slices.Contains(caps, workbenchChatFilesCapability) == readOnly ||
				slices.Contains(caps, workbenchChatFileChunksCapability) == readOnly ||
				slices.Contains(caps, workbenchBotUsageCapability) == readOnly ||
				slices.Contains(caps, workbenchGroupSearchCapability) == readOnly ||
				slices.Contains(caps, workbenchSecretsCapability) == readOnly {
				t.Fatalf("unexpected negotiation for read-only = %v: %+v", readOnly, surface)
			}
		}
		if readOnly {
			for _, endpoint := range []string{"bot-new-part", "local-agent-usage", "workbench-bot-quota", "group-search", "secret-set", "secret-allow", "secret-cancel"} {
				fault(t, ServeWorkbench(t.Context(), call, Request{Endpoint: endpoint, Payload: json.RawMessage(`{"botId":"bot","roomId":"room","requestId":"pending-fill","value":"fixture-secret"}`)}), "bot/read-only")
			}
			if called || view["questions"] != nil || view["models"] != nil || view["secretRequests"] != nil {
				t.Fatal("unavailable workbench permissions were exposed")
			}
			continue
		}
		questions := obj(view["questions"])
		question := obj(questions["part"])
		model := first(objects(view["models"]))
		approval := first(objects(obj(view["work"])["approvals"]))
		secretReqs := objects(obj(view["secretRequests"])["bot"])
		if question["id"] != "question" || len(questions) != 1 || question["secret"] != nil ||
			model["ref"] != "p/m" || model["apiKey"] != nil || view["secrets"] != nil ||
			len(secretReqs) != 1 || secretReqs[0]["id"] != "pending-fill" ||
			len(obj(view["secretRequests"])) != 1 ||
			approval["id"] != "answerable" || first(objects(view["bots"]))["workDir"] != nil {
			t.Fatalf("incorrectly scoped controls: %+v", view)
		}
	}
}

func TestWorkbenchSendUsesAttachmentCapability(t *testing.T) {
	for _, tc := range []struct{ input, want string }{
		{`{"sessionId":"part","text":"text"}`, "send"},
		{`{"sessionId":"part","images":["image"]}`, workbenchSessionCapability},
		{`{"sessionId":"part","files":["file"]}`, workbenchChatFilesCapability},
		{`{"sessionId":"part","images":["image"],"files":["file"]}`, workbenchChatFilesCapability},
	} {
		got := WorkbenchRequestCapability(Request{Endpoint: "send", Payload: json.RawMessage(tc.input)})
		if got != tc.want {
			t.Fatalf("capability for %s = %q, want %q", tc.input, got, tc.want)
		}
	}
}

func TestWorkbenchSendForwardsFileIDs(t *testing.T) {
	state := workbenchSessionFixture(t)
	call := func(ctx context.Context, caller Caller, req Request) Reply {
		if req.Endpoint == "state" {
			return Success(state)
		}
		const want = `{"files":["file"],"requestId":"send-file","sessionId":"part"}`
		if req.Endpoint != "send" || caller != PhoneOwner || !WorkbenchSession(ctx) || string(req.Payload) != want {
			t.Fatalf("unexpected workbench request: %s %s", req.Endpoint, req.Payload)
		}
		return Success(true)
	}
	reply := ServeWorkbench(t.Context(), call, Request{Endpoint: "send", Payload: json.RawMessage(
		`{"files":["file"],"requestId":"send-file","sessionId":"part","path":"/arbitrary"}`)})
	if !reply.OK {
		t.Fatalf("could not send a file through the workbench: %+v", reply.Error)
	}
}

func TestWorkbenchSendRetryOnHistoricalPart(t *testing.T) {
	state := workbenchSessionFixture(t)
	for _, tc := range []struct{ status, fault string }{
		{"unknown", "bot/not-found"},
		{"completed", ""},
	} {
		t.Run(tc.status, func(t *testing.T) {
			call := func(ctx context.Context, caller Caller, req Request) Reply {
				switch req.Endpoint {
				case "state":
					return Success(state)
				case "chat-input-status":
					if caller != PhoneOwner || !WorkbenchSession(ctx) || string(req.Payload) != `{"requestId":"retry","sessionId":"old"}` {
						t.Fatalf("invalid receipt query: %+v", req)
					}
					return Success(object{"requestId": "retry", "sessionId": "part", "status": tc.status})
				default:
					t.Fatalf("historical send reached %s", req.Endpoint)
					return Reply{}
				}
			}
			reply := ServeWorkbench(t.Context(), call, Request{Endpoint: "send",
				Payload: json.RawMessage(`{"sessionId":"old","requestId":"retry","text":"the same input"}`)})
			if tc.fault != "" {
				fault(t, reply, tc.fault)
			} else if ack := value(t, reply); ack != true {
				t.Fatalf("receipt replay returned %v", ack)
			}
		})
	}
}

func TestWorkbenchSessionSecretRequestsProjectionAndRedaction(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home,
		`INSERT INTO entities(kind,id,position,data) VALUES
			('bots','bot',0,'{"id":"bot","sessionId":"part"}'),
			('bots','other',1,'{"id":"other","sessionId":"other-part"}')`,
		`INSERT INTO team_fields(name,value) VALUES
			('secretRequests','{"bot":[{"id":"fill-1","sessionId":"part","callId":"c1","name":"DEPLOY_KEY","purpose":"Need team-test-key for deploy","kind":"fill","status":"pending","askedAt":11,"extra":"drop"},{"id":"allow-1","sessionId":"hidden-part","name":"SHARED_KEY","purpose":"Reuse key","kind":"allow","status":"pending","askedAt":12},{"id":"done-1","sessionId":"part","name":"DONE_KEY","kind":"fill","status":"saved"}],"ghost":[{"id":"ghost-1","name":"GHOST","kind":"fill","status":"pending"}],"legacy-1":{"botId":"other","name":"LEGACY_KEY","purpose":"Legacy team-test-key","status":"pending"}}')`,
		`INSERT INTO settings(name,data) VALUES
			('secrets','{"version":1,"secrets":[{"name":"SHARED_KEY","scope":["other","ghost-bot"]},{"name":"UNRELATED_KEY","scope":"all"}]}')`)
	s := NewService(NewRepository(home, root), Config{Context: t.Context(), Writer: &workbenchControlsWriter{}})
	reply := ServeWorkbench(t.Context(), s.Call, Request{
		Endpoint: "state", Payload: json.RawMessage(`{"liveStatus":true,"display":true,"controls":true}`),
	})
	view := obj(value(t, reply))
	if view["secrets"] != nil {
		t.Fatalf("workbench state leaked secrets list: %+v", view["secrets"])
	}
	reqs := obj(view["secretRequests"])
	if len(reqs) != 2 || reqs["ghost"] != nil {
		t.Fatalf("unexpected secretRequests owners: %+v", reqs)
	}
	botCards := objects(reqs["bot"])
	if len(botCards) != 2 {
		t.Fatalf("expected 2 pending bot cards, got %+v", botCards)
	}
	if botCards[0]["id"] != "fill-1" || botCards[0]["purpose"] != "Need [hidden] for deploy" ||
		botCards[0]["sessionId"] != "part" || botCards[0]["extra"] != nil || botCards[0]["savedScope"] != nil {
		t.Fatalf("unexpected fill card: %+v", botCards[0])
	}
	if botCards[1]["id"] != "allow-1" || botCards[1]["sessionId"] != nil ||
		!reflect.DeepEqual(botCards[1]["savedScope"], []string{"other"}) {
		t.Fatalf("unexpected allow card: %+v", botCards[1])
	}
	otherCards := objects(reqs["other"])
	if len(otherCards) != 1 || otherCards[0]["id"] != "legacy-1" || otherCards[0]["purpose"] != "Legacy [hidden]" {
		t.Fatalf("unexpected legacy card: %+v", otherCards)
	}

	// Verify typed secrets.Scope (from unlocked encrypted vault metadata) is also projected.
	typedScope, ok := workbenchSecretScope(secrets.Scope{All: true}, map[string]bool{"bot": true})
	if !ok || typedScope != "all" {
		t.Fatalf("typed all scope failed: %v %v", typedScope, ok)
	}
	typedBots, ok := workbenchSecretScope(secrets.Scope{Bots: []string{"bot", "unlisted"}}, map[string]bool{"bot": true})
	if !ok || !reflect.DeepEqual(typedBots, []string{"bot"}) {
		t.Fatalf("typed bot scope failed: %v %v", typedBots, ok)
	}
}
