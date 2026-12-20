package host

//lint:file-ignore ST1005 cross-machine Bot errors are shown as full sentences in tool results

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/url"
	"os"
	"regexp"
	"slices"
	"strings"
	"sync"
	"time"
	"unicode"
	"unicode/utf8"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/workbench"
)

const botAddressPrefix = "godbot://bot/"

var botMachineID = regexp.MustCompile(`^d-[A-Za-z0-9_-]{22}$`)

type botLinks interface {
	BotMachines(context.Context) ([]workbench.BotMachine, error)
	CallBots(context.Context, workbench.BotMachine, string, json.RawMessage) (json.RawMessage, error)
}

type directoryBot struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	SectionID   string `json:"sectionId"`
	SectionName string `json:"sectionName"`
	Target      string `json:"target,omitempty"`
	Attachments bool   `json:"attachments,omitempty"`
}

type machineBots struct {
	Phone bool `json:"phone,omitempty"`
	workbench.BotMachine
	Bots  []directoryBot `json:"bots"`
	Error string         `json:"error,omitempty"`
}

type botDirectory struct {
	PhoneGroups bool          `json:"phoneGroups,omitempty"`
	MachineName string        `json:"machineName"`
	Machines    []machineBots `json:"machines"`
	Error       string        `json:"error,omitempty"`
}

func machineName() string {
	name, _ := os.Hostname()
	if name == "" {
		return "This computer"
	}
	return name
}

func botAddress(machineID, botID string) string {
	return botAddressPrefix + machineID + "/" + url.PathEscape(botID)
}

func validBotID(id string) bool {
	return id != "" && len(id) <= 256 && utf8.ValidString(id) &&
		strings.IndexFunc(id, unicode.IsControl) < 0
}

func remoteAddress(input string) (machine, botID string, remote bool) {
	input = strings.TrimSpace(input)
	if strings.HasPrefix(input, "@[") && strings.HasSuffix(input, ")") {
		if i := strings.LastIndex(input, "]("); i >= 0 {
			input = input[i+2 : len(input)-1]
		}
	}
	raw, ok := strings.CutPrefix(input, botAddressPrefix)
	if !ok {
		return "", "", false
	}
	machine, path, found := strings.Cut(raw, "/")
	id, err := url.PathUnescape(path)
	if !found || !botMachineID.MatchString(machine) || err != nil || !validBotID(id) || input != botAddress(machine, id) {
		return "", "", true
	}
	return machine, id, true
}

func (r *Runtime) visibleRemoteBots() []directoryBot {
	bots := []directoryBot{}
	r.read(func(st *teamState) {
		sections := map[string]string{}
		for _, row := range objects(st.fields["sections"]) {
			sections[str(row["id"])] = str(row["name"])
		}
		for _, row := range st.all("bots") {
			if yes(row["private"]) || row["enabled"] == false {
				continue
			}
			id, section := str(row["id"]), str(row["sectionId"])
			if validBotID(id) {
				bots = append(bots, directoryBot{ID: id, Name: str(row["name"]), SectionID: section, SectionName: sections[section], Attachments: !sandboxBound(row)})
			}
		}
	})
	return bots
}

func (r *Runtime) incomingBotCall(ctx context.Context, peer link.Request, action string, payload json.RawMessage) (any, error) {
	if !botMachineID.MatchString(peer.DeviceID) {
		return nil, &link.CallError{Code: "FORBIDDEN", Message: "An authenticated workbench is required."}
	}
	switch action {
	case "directory":
		bots := r.visibleRemoteBots()
		if _, _, err := r.remoteFilePeer(peer.BotSenderID()); err != nil {
			for i := range bots {
				bots[i].Attachments = false
			}
		}
		return map[string]any{"bots": bots}, nil
	case "deliver", "deliver-files":
		var req turns.RemoteBotRequest
		if json.Unmarshal(payload, &req) != nil || !validBotID(req.FromBotID) || !validBotID(req.BotID) {
			return nil, &link.CallError{Code: "INVALID_PARAMS", Message: "Invalid remote bot message."}
		}
		bots := r.visibleRemoteBots()
		index := slices.IndexFunc(bots, func(bot directoryBot) bool { return bot.ID == req.BotID })
		if index == -1 {
			return nil, &link.CallError{Code: "BOT_UNAVAILABLE", Message: "This bot is no longer available for cross-machine messages."}
		}
		got, err := r.receiveRemoteBot(ctx, peer.BotSenderID(), action, req, bots[index].Attachments)
		if err != nil {
			var fault *link.CallError
			if errors.As(err, &fault) {
				return nil, fault
			}
			var refusal turns.ErrRefused
			if errors.Is(err, turns.ErrRemoteBotUnavailable) || errors.As(err, &refusal) || errors.Is(err, turns.ErrInboxReadOnly) {
				return nil, &link.CallError{Code: "BOT_MESSAGE_REFUSED", Message: err.Error()}
			}
			return nil, &link.CallError{Code: "HOST_ERROR", Message: "The remote host could not persist the bot message."}
		}
		if err := r.prepareRemoteBotReceipt(peer.BotSenderID(), action, got); err != nil {
			return nil, remoteFileFault(err)
		}
		got.Reply = r.redactStored(got.Reply)
		return got, nil
	case "status", "status-files":
		var req struct {
			ID string `json:"id"`
		}
		if json.Unmarshal(payload, &req) == nil && req.ID != "" {
			got, err := r.engine.RemoteBotStatus(peer.BotSenderID(), req.ID)
			if err == nil {
				if err := r.prepareRemoteBotReceipt(peer.BotSenderID(), action, got); err != nil {
					return nil, remoteFileFault(err)
				}
				got.Reply = r.redactStored(got.Reply)
				return got, nil
			}
			if !errors.Is(err, turns.ErrRemoteBotUnavailable) {
				return nil, &link.CallError{Code: "HOST_ERROR", Message: "The remote host could not read its bot message receipt."}
			}
		}
		return nil, &link.CallError{Code: "BOT_MESSAGE_NOT_FOUND", Message: "No such message for this workbench."}
	default:
		return nil, &link.CallError{Code: "METHOD_NOT_FOUND", Message: "Unknown bot messaging operation."}
	}
}

func (p *remoteBotMail) machineDirectory(ctx context.Context, machine workbench.BotMachine) machineBots {
	row := machineBots{BotMachine: machine, Bots: []directoryBot{}}
	raw, err := p.links.CallBots(ctx, machine, "directory", json.RawMessage(`{}`))
	if err != nil {
		row.Error = err.Error()
		return row
	}
	var directory struct {
		Bots []directoryBot `json:"bots"`
	}
	if err := json.Unmarshal(raw, &directory); err != nil || directory.Bots == nil {
		row.Error = "The remote workbench returned an invalid bot directory."
		return row
	}
	seen := map[string]bool{}
	for _, bot := range directory.Bots {
		if !validBotID(bot.ID) || strings.TrimSpace(bot.Name) == "" || seen[bot.ID] {
			continue
		}
		seen[bot.ID] = true
		bot.Target = botAddress(machine.ID, bot.ID)
		row.Bots = append(row.Bots, bot)
	}
	return row
}

func (p *remoteBotMail) directory(ctx context.Context) botDirectory {
	return p.selectedDirectory(ctx, nil)
}

func (p *remoteBotMail) selectedDirectory(ctx context.Context, wanted map[string]bool) botDirectory {
	dir := botDirectory{MachineName: machineName(), Machines: []machineBots{}}
	ctx, cancel := context.WithTimeout(ctx, 6*time.Second)
	defer cancel()
	machines, err := p.links.BotMachines(ctx)
	if err != nil {
		dir.Error = err.Error()
	}
	seen := map[string]bool{}
	for _, m := range machines {
		if !seen[m.ID] && (wanted == nil || wanted[m.ID]) {
			// Use the same device qualifier as the picker, even if we fetch
			// only one of two namesakes when confirming an invitation.
			if wanted != nil && m.Name != "" && botMachineID.MatchString(m.ID) {
				suffix := m.ID[len(m.ID)-6:]
				qualify := m.Name == dir.MachineName
				for _, other := range machines {
					if other.ID != m.ID && other.Name == m.Name {
						qualify = true
						if strings.HasSuffix(other.ID, suffix) {
							suffix = m.ID
						}
					}
				}
				if qualify {
					m.Name += " · " + suffix
				}
			}
			seen[m.ID] = true
			dir.Machines = append(dir.Machines, machineBots{BotMachine: m})
		}
	}
	var group sync.WaitGroup
	for i := range dir.Machines {
		group.Go(func() {
			dir.Machines[i] = p.machineDirectory(ctx, dir.Machines[i].BotMachine)
		})
	}
	group.Wait()
	return dir
}

func (r *Runtime) botDirectoryForChat(ctx context.Context, caller team.Caller, ref string) team.Reply {
	if caller != team.BrowserOwner && !(caller == team.PhoneOwner && (team.PhoneDevice(ctx) != "" || team.WorkbenchSession(ctx))) {
		return team.Failure("bot/forbidden", "Only a workbench owner can discover remote bots.")
	}
	target, err := r.target(ref)
	if r.remoteBots == nil || err != nil || (teamView{r}).Owner(target).Kind != turns.PrivateChat {
		return team.Failure("bot/unavailable", "Cross-machine bot messaging is available in a bot's own chat.")
	}
	return team.Success(r.remoteBots.directory(ctx))
}

func (r *Runtime) listBotsWithMachines(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	local, err := r.listBots(call)
	if err != nil || r.remoteBots == nil || (teamView{r}).Owner(call.SessionID).Kind != turns.PrivateChat || r.engine.CurrentOrigin(call.SessionID).RemoteBot {
		return local, err
	}
	var args struct{ Bot, Group string }
	if json.Unmarshal(call.Arguments, &args) != nil || args.Group != "" {
		return local, nil
	}
	dir := r.remoteBots.directory(ctx)
	var entries []string
	if dir.Error != "" {
		entries = append(entries, "Account device discovery: "+safeBotLabel(dir.Error))
	}
	for _, machine := range dir.Machines {
		if machine.Error != "" && args.Bot == "" {
			entries = append(entries, fmt.Sprintf("- %s: %s", safeBotLabel(machine.Name), safeBotLabel(machine.Error)))
		}
		for _, bot := range machine.Bots {
			if args.Bot != "" && bot.Name != args.Bot && bot.Target != args.Bot {
				continue
			}
			group := bot.SectionName
			if group == "" {
				group = "Ungrouped"
			}
			entries = append(entries, fmt.Sprintf("- %s (machine %q, group %q) — %s", safeBotLabel(bot.Name), safeBotLabel(machine.Name), safeBotLabel(group), bot.Target))
		}
	}
	if len(entries) == 0 {
		return local, nil
	}
	remote := "Remote bots (use the complete address as message_bot.to and omit conversation for default routing):\n" + strings.Join(entries, "\n")
	if args.Bot != "" {
		if _, exists := (teamView{r}).FindBot(args.Bot); !exists {
			return agent.TextResult(remote), nil
		}
	}
	return agent.TextResult(local.Content[0].Text + "\n\n" + remote), nil
}

func safeBotLabel(s string) string {
	return clip(strings.Join(strings.Fields(s), " "), 220)
}

func botMessageError(err error) (agent.ToolResult, error) {
	return agent.ToolResult{}, &agent.ToolError{Name: "Error", Message: err.Error()}
}

func (p *remoteBotMail) resolveTarget(ctx context.Context, machine, bot string, scope *remoteContinuation) (workbench.BotMachine, directoryBot, error) {
	machines, lookupErr := p.links.BotMachines(ctx)
	for _, m := range machines {
		if m.ID != machine {
			continue
		}
		if scope != nil && (m.Grant != scope.Grant || m.AccountDeviceID != scope.AccountDeviceID) {
			return m, directoryBot{}, workbench.ErrBotGrantUnavailable
		}
		page := p.machineDirectory(ctx, m)
		if page.Error != "" {
			return m, directoryBot{}, errors.New(page.Error)
		}
		for _, candidate := range page.Bots {
			if candidate.ID == bot {
				return m, candidate, nil
			}
		}
		return m, directoryBot{}, errors.New("This bot is no longer available on the selected workbench.")
	}
	if lookupErr != nil {
		return workbench.BotMachine{}, directoryBot{}, lookupErr
	}
	return workbench.BotMachine{}, directoryBot{}, errors.New("The target machine is no longer an authorized workbench.")
}
