<div align="center">

<img src="src/client/assets/godbot-icon-936d999aa57c.svg" width="76" alt="">

<h1>Godbot</h1>

<p><strong>An open-source distributed AIOS platform — one command for solo developers, built to scale into self-hosted cloud and multi-node agent clusters.</strong></p>

<p>Most agent and Bot managers stop at a single laptop. Godbot unifies a standalone Go host, a self-hosted Go relay (<code>relay/</code>), worker clusters, a Web workbench, and an Android app in one repository — start on one computer in a minute, or link cloud VMs, Linux build servers, Mac workstations, and phones into an end-to-end encrypted production cluster.</p>

<p><strong><a href="#why-godbot">Why Godbot</a></strong> · <a href="#compare">Compare</a> · <strong><a href="#quick-start">Quick start</a></strong> · <a href="#cloud-cluster-and-self-hosting">Cloud cluster</a> · <a href="#cross-machine-messaging">Cross-machine messaging</a> · <a href="#remote-control">Remote control</a> · <a href="#from-assignment-to-review">Try the demo</a> · <a href="#android-and-remote-workbench">Android workbench</a> · <a href="https://123.57.160.164/download/latest">Get APK</a> · <a href="https://github.com/renjiegod/godbot/releases">Releases</a> · <a href="README.zh-CN.md">简体中文</a></p>

<p><strong>Full-stack open source</strong> · <a href="relay/README.md">Deploy cloud relay with Docker</a> · <a href="docs/go-rewrite/computer-cluster.md">Worker clusters & headless hosts</a> · <a href="examples/cross-machine/README.md">Try the cross-machine example</a> · <a href="relay/docs/protocol.md">Protocol</a></p>

<a href="docs/demo/cross-machine-en.mp4?raw=1"><img src="docs/demo/cross-machine-en.gif" width="880" alt="Select a Linux Bot from a Mac, reproduce a filename mismatch, retest a Git fix and open the same conversation on Android."></a>

<p><sub><a href="docs/demo/cross-machine-en.mp4?raw=1">Watch the full demo · 39-second MP4</a> · Recorded on Mac, a Linux container and an Android emulator. Scripted replies, real tests, messages and file transfers. Wait times shortened.</sub></p>

</div>

<a id="why-godbot"></a>

## Why a Distributed AIOS, Not Another Local Bot Manager

Most Bot and coding-agent managers assume every agent, repo, and terminal lives on one laptop. That works for solo experiments, but breaks down when you need multi-OS test fleets, always-on cloud hosts, team delegation, or strict isolation in production. Godbot is architected from the ground up as a **distributed AIOS platform** while staying effortless for a single developer:

| Dimension | Typical local-only Bot managers | Godbot (Distributed AIOS Platform) |
| --- | --- | --- |
| **Scale & topology** | Bound to one local machine; hard to span servers or teams | **One architecture from solo laptop to production cluster**: one-command local install, then scale smoothly across cloud VMs, internal Linux hosts, and phones |
| **Cloud self-hosting & networking** | Local-only processes or closed SaaS control planes | Standalone open-source Go relay (`relay/`) deploys via Docker + Caddy or your existing HTTPS proxy; **outbound-only connections with zero inbound ports** on nodes, Noise IK end-to-end encrypted |
| **Cluster dispatch & headless nodes** | Interactive local triggers only; no worker scheduling or unattended cloud runs | Built-in **worker cluster** (`godbot cluster`) with capability-based dispatch and offline receipt replay, plus headless Linux/cloud hosts (`godbot computer serve --headless`, no systemd or GUI required) |
| **Cross-machine collaboration** | Siloed machines; switching hosts, reading logs, or moving artifacts means manual SSH | `@` remote Bots in direct chats, invite remote Bots into shared groups, transfer up to 256 MiB of workspace files each way, and manage workbenches, terminals, or desktops from Web and Android |
| **Production governance & isolation** | Shared host environment and secrets; little auditability or concurrency control | Work board evidence and review loop, per-Bot secret scoping with `[REDACTED]` output masking, CLI sandbox/alternate-account isolation, serial queue routing (`route_to_session`), and configurable memory isolation |

- **For individual developers**: run one command in [Quick start](#quick-start) to connect Codex, Claude Code, OpenCode, Antigravity, Cursor CLI, DeepSeek Harness, or model APIs on your machine in a minute — no Docker or relay setup required. Add another computer or Android phone later with zero rewrite.
- **For teams and production deployments**: jump to [Cloud cluster and self-hosting](#cloud-cluster-and-self-hosting) to run your own relay and connect cloud servers, on-prem Linux build/test nodes, and developer workstations into one unified AIOS cluster.

<a id="compare"></a>

### How Godbot Compares to Other Open-Source Projects

Most multi-agent and Bot tools in the ecosystem focus on a **single-host control plane, desktop IDE, per-bot VM, or central issue board**. Godbot stands apart by shipping a **fully permissive OSI open-source stack (MIT + Apache 2.0) in one repository** that spans solo local onboarding, a self-hosted Go relay, capability-based cloud worker clusters, cross-machine Bot collaboration, and Web/Android remote control:

| Project | Primary focus | License | Self-hosted relay & multi-node mesh | Worker cluster & headless nodes | Cross-machine collaboration, board & governance |
| --- | --- | --- | --- | --- | --- |
| **Godbot** | **Distributed AIOS platform (solo laptop ↔ production cloud cluster)** | **MIT** (host/Web/relay) + **Apache 2.0** (Android) | **In-repo standalone Go relay (`relay/`)**, 1-step Docker + Caddy; outbound-only WSS + Noise IK E2E encryption | **Built-in worker cluster** (`godbot cluster` capability dispatch + offline receipt replay) & headless Linux/cloud hosts (no systemd) | Cross-machine `@` Bots, cross-machine groups, 256 MiB file transfers, evidence work board, Web/Android terminal & desktop, per-Bot secrets/sandboxes/serial routing |
| **[T3 Code](https://github.com/pingdotgg/t3code)** | Lightweight coding-agent control plane (threads + Git worktrees) | MIT (source code) | Built around a single server; remote access via LAN, Tailscale, or T3 Connect | Local or remote server runs coding threads; no capability-based worker cluster dispatch | Desktop/Web/mobile thread approvals & Git diffs; no cross-machine Bot-to-Bot chat, group chats, or work board |
| **[Orca](https://github.com/stablyai/orca)** | Agent IDE (Git worktrees + Slack/Linear/GitHub Bots) | MIT | Remote Orca Server, SSH hosts, and cloud VMs focused on IDE workspaces rather than a private E2E relay mesh | Lead agent spawns sub-workers for coding tasks rather than an independent capability-registered cluster | IDE chat/terminal switching & mobile approvals; centered on repo PR delivery rather than cross-machine Bot teams & full workbenches |
| **[Multica](https://github.com/multica-ai/multica)** | Shared team issue board & coding-agent workspace | Source-available (not permissive OSI) | Self-hostable central server via Docker Compose / Helm with connected CLI machines | Issue-driven background execution across connected hosts | Strong shared issue board & Git integration; lacks cross-machine Bot `@`/group chats, E2E relay mesh, and remote desktop/mobile control |
| **[OpenMausBot](https://github.com/milind-soni/OpenMausBot)** | Local-first chat desktop app + per-bot VM / cloud computer | Apache 2.0 (`enterprise/` separately licensed) | Electron desktop first; cross-computer companion over Tailscale, with hosted/mobile connectivity still maturing | Headless CLI & external VMs (e.g., Boat); no built-in capability worker cluster | Strong chat UX & isolated bot VMs; lacks a self-hosted E2E relay cluster and evidence-reviewed work board |
| **[OpenBot](https://github.com/openbot-hub/openbot)** | Local-first desktop multi-agent workspace | PolyForm Noncommercial 1.0.0 (**noncommercial**) | Self-hostable Signal/coturn & encrypted relay; default account API stack targets Cloudflare Workers / D1 | Desktop channels & local FIFO queues; no standalone headless Linux worker cluster | Desktop channel collaboration, remote MCP & mobile; noncommercial license restricts enterprise production use |
| **[DS Bot](https://github.com/Fei-Craft/DS-Bot)** | Long-lived bot teams & group chats on DeepSeek Harness | Apache 2.0 | Desktop app / DSH plugin / Docker; cloud & phone connectivity rely on DS Bot Cloud rather than an in-repo self-hosted relay | Scheduled tasks & single-host teams; no multi-node capability worker cluster | Strong Main Bot orchestration & long-lived group memory; lacks cross-machine `@` Bots, cross-machine groups, and multi-node cloud clustering |

> Based on each project’s public GitHub README and LICENSE as of December 2026. Follow each repository link for the latest capabilities.

## Quick start

Run this in a **macOS or Linux** terminal on arm64 or amd64 — whether on a personal laptop or a cloud Linux node. The installer verifies the publisher signature and SHA-256 checksum and starts Godbot under your user account. Linux works without systemd.

```sh
curl -fsSL https://raw.githubusercontent.com/renjiegod/godbot/main/scripts/go-rewrite/install.sh | sh
```

On a desktop, the workbench opens automatically. To return, run `godbot open` or visit [127.0.0.1:3090](http://127.0.0.1:3090/) in the same browser. [SSH and CLI-only installs](#installation-options)

### Send your first message

Choose how to connect your first Bot.

- **Already using a coding CLI?** Install and sign in to Codex, Claude Code, OpenCode, Antigravity, Cursor CLI, or DeepSeek Harness as the user running Godbot. Create a Bot in the sidebar, select that agent and a project folder, and choose **CLI default** to keep its settings. [CLI sign-in guide (中文)][cli]
- **Prefer a model API?** Add a provider in **Settings → Local agents → Godbot** and pick a model at the top of the **GodBot** chat. You can also set up the built-in agent while creating a Bot.

> New Bots start with **Full access**. Try a sample project first and check the working folder, tools, and permissions in **Bot Details**. Godbot stores team data on the host in `~/.godbot` by default. Model requests go to your chosen provider.

### Share a key with a Bot

Bots should try an existing sign-in or connector for the requested account first. The `list_secrets` tool returns metadata and permissions only. By default, `request_secret` checks availability without showing a card. If a program accepts several variable names, the Bot can list them to reuse an authorized key.

When a task authorizes creating a key, a Bot in a writable private chat can use `save_secret` without asking you to type it. The host can generate a random secret for your own project, or a trusted issuer can pipe a newly issued token to the host. Third-party tokens must come from the provider. Only the creating Bot gets access. An existing key keeps its value and permissions. Manage or revoke access in **Settings → Secrets**.

When a required step is still blocked, the Bot can request a secure card in its private chat. Choose **Allow saved key** to grant access without retyping it. New keys default to the requesting Bot. **Skip and continue** lets the Bot finish work that can proceed without the key. Saving, granting access or skipping sends a notice to the original conversation. Saving the same key or granting access in **Settings → Secrets** also resumes waiting conversations within the chosen scope.

The standalone host exports each authorized credential under its saved name. For example, grant `GITHUB_TOKEN` to the Bot and run `gh repo view` normally. Programs can read several credentials at once. Change `DSH_SECRET_GITHUB_TOKEN` to `GITHUB_TOKEN` in old shell scripts. Keep `$DSH_SECRET_<NAME>` in existing MCP and capability settings.

- The built-in shell reads grants for each new command. For long jobs use `bash` with `run_in_background`, then `job_output` or `job_kill`.
- A local CLI refreshes grants on the next turn. A process with credentials belongs to one conversation. Changing a grant or value replaces that process and can stop its background tasks. Running processes retain their original environment. For immediate revocation, stop the task and revoke the credential at the provider.
- Grant access only to trusted Bots. Their programs and children can read all granted values. Local CLIs may filter variables, keep their own logs or send raw command output to a model. Godbot masks known values and common encodings as `[REDACTED]` in text it handles. Keep values out of arguments, files and messages. Avoid environment dumps and debug traces.
- Sandbox and alternate accounts, sign-in, model discovery and manual terminal takeover do not receive team keys. Runtime variables such as `PATH` and `HOME` are reserved.

## Cloud Cluster and Self-Hosting

With the standalone Go relay (`relay/`) unified into this repository, Godbot open-sources the **control plane, host runtime, relay layer, and mobile client** together. Every node connects outbound over WebSockets to the relay while keeping its own repositories, model credentials, and execution permissions local. The relay forwards encrypted traffic without reading plaintext, fitting cleanly into cloud VPCs, private networks, and hybrid multi-region fleets.

```text
  Mac / Web Workbench ──┐                                    ┌── Cloud VMs / Linux Workbenches
  Android Client      ──┼──▶  Self-Hosted Go Relay (relay/) ◀┼── Worker Cluster (godbot cluster)
  Team Workstations   ──┘    Outbound WSS · E2E Encrypted    └── Headless Hosts (computer serve)
```

### 1. Deploy your own cloud relay

Bring a server with Docker and Compose v2 and point a DNS name at it. From the repository root, launch the relay with automatic HTTPS via Caddy — or use `compose.local.yaml` behind your existing Nginx/Caddy/load balancer, with optional GitHub OAuth, admin console, Prometheus metrics, and TURN credentials. [Relay deployment guide](relay/README.md) · [Operator & backup guide](relay/docs/self-hosting.md)

```sh
cd relay/deploy
export GODBOT_DOMAIN=relay.example.com
docker compose up -d --build --wait
curl -fsS "https://$GODBOT_DOMAIN/healthz"
```

### 2. Connect cloud hosts, worker clusters, and headless nodes

Once the relay is up, attach cloud VMs or on-prem servers by role:

- **Full workbench nodes**: install Godbot on any macOS or Linux host, enter your relay URL (`wss://relay.example.com/v1/link`) under **Account → Relay account**, and sign in to the same account to `@` remote Bots, form cross-machine groups, or open remote workbenches.
- **Worker cluster nodes**: scale repeatable builds, test suites, reports, or local Bot profiles across Linux and cloud hosts. Create a worker invitation under **Remote Access → Worker cluster** on the board host, join from the worker, and declare local capability profiles (supports targeting a specific worker or letting **Any eligible worker** claim jobs, completing work across transient relay outages with receipt replay, and SHA-256 artifact digests):

```sh
# Join a cloud VM or Linux build host to the cluster and serve declared capabilities
godbot cluster join --name build-linux
godbot cluster run --profiles /path/to/profiles.json
```

You can also run a worker inside a writable workbench host via `godbot serve --writable --cluster-worker-profiles /path/to/profiles.json` to expose local Bot profiles to cluster dispatch. [Worker cluster setup][workers]

- **Headless cloud hosts**: for Linux/WSL servers that only need controlled terminal and remote execution access, run a standalone headless Computer Host:

```sh
godbot computer serve --headless --home "${GODBOT_HOME:-$HOME/.godbot}/computer-host" --relay wss://relay.example.com/v1/link
```

### 3. Verify the distributed loop on one machine (no API keys)

On a single computer with Go and Node 24, run the repository’s local relay + two-workbench smoke demo to verify cross-machine delivery, retry deduplication, follow-ups, and bidirectional file transfers without model keys. [Reproduce a test that passes on Mac and fails on Linux](examples/cross-machine/README.md)

```sh
npm ci
npm run demo:cross-machine
```

## Cross-machine messaging

Open Godbot on your computers or cloud hosts. In the Web sidebar, select **Account → Relay account** and sign in to the same relay account (using either the hosted relay or your self-hosted relay above; some relays support GitHub sign-in). Both endpoints make outbound connections to the relay. Messages between workbenches are end-to-end encrypted, and you don’t need to open inbound ports.

Suppose a test passes on your Mac but fails on Linux. In a direct chat with Codex, type `@` and select the Linux test Bot by computer and group. Ask it to reproduce the failure.

> Run `npm test` in your project folder. Send back the current commit hash, the first failing test, and the exact error.

The Bot uses the code and tools on the Linux machine. By default, its reply comes back to the same chat on your Mac. Ask Codex to check whether the commits match and investigate the failure. **You can message a remote Bot without setting up a worker.**

- **Recover a blocked reply.** Direct messages show the receiving Bot the sender's conversation ID. If the first turn fails without an answer, ask the Bot to check `list_pending_tasks` in the receiving chat. When a `replyTarget` is available, the Bot can pass it as `message_bot.to` with just a text `message`. The sender retrieves the answer through the original request, even after switching chats. Active requests return their answers automatically.
- **Ask for the test report.** Bots on the same relay account can attach workspace files to messages and replies, up to eight files totaling 256 MiB each way. Both workbenches must support attachments and both Bots must run outside sandboxes.
- **Delegate routine tests.** Invite the Linux machine or cloud host under **Remote Access → Worker cluster**. The worker owner sets the test command and working directory. Grant that capability on the board host, then choose **Dispatch to worker** on a work item. Progress and results appear on the card. [Worker setup][workers]
- **Invite remote Bots to a group.** Bring Bots from different computers into one conversation. Remote members receive announcements and recent text since joining. Group attachments stay on the group host. Messaging does not sync source code.

## Remote control

On another computer, select the target under **Remote Access → Workbenches** and choose **Open workbench** to see its conversations and work board. Choose **This device** in the lower left to return.

Select a Bot’s name in the chat header or right-click the Bot in the sidebar and choose **Details**. The same drawer as on the local workbench lets you change the Bot’s name, model, Agent, permissions, working folder, instructions and memory. Changes are saved on the computer named in the drawer.

Update both computers to use Bot details. Workbenches on the same relay account can manage Bots. For an invited workbench, open **Remote Access → Access granted by invitation** (or **Access to this workbench**) on the target computer. Verify the device and choose **Allow Bot management**. Grant access only to trusted devices, as it includes changing execution permissions, folders and memory and deleting Bots. Revoke it in the same place. Browser takeover and phone control still require separate device approval.

In a remote chat, choose **Usage** at the top right to see that Bot’s usage and account quota on the target computer. In a group, use **Search this group** to find messages and their context. Both hosts must support each tool.

In a remote chat, click a link to a workspace file in a Bot reply or select a message attachment to preview or download it. Images appear inline and open at full size when clicked. The source computer serves files up to 16 MiB and the viewer previews UTF-8 text up to 2 MiB. Both computers need chat file support and the target workbench must be writable.

**Native Agent** lets you switch between terminal and conversation views of the same Bot chat. Send a message to a supported CLI first to establish a session. **Browser** lets you view or take over that Bot’s browser. Both tools follow the target computer’s remote access policy. Approve the request there if prompted. Backgrounding the tab or disconnecting ends the remote terminal and returns control to chat.

To use the terminal or desktop, first select **Remote Access → Terminal & desktop on this device → Enable unattended access** on the target. Devices on the same relay account can then connect without approval for each session. **Enable this only for trusted devices.**

Select **Terminal & desktop** in the remote workbench or **Remote Access** on [Android](#android-and-remote-workbench).

- **Open terminal** to inspect logs or rerun a command on macOS or Linux.
- **View desktop** to see apps on an unlocked Apple silicon Mac running macOS 14.2 or later. Sharing requires Screen Recording permission and starts in view-only mode. For keyboard and mouse input, grant Accessibility permission on the Mac and select **Request control** on the viewing device. The owner can revoke control or disconnect at any time. [Remote access guide][remote]

## From assignment to review

<div align="center">

<a href="docs/demo/godbot-en.mp4?raw=1"><img src="docs/demo/review-en.gif" width="880" alt="The Reviewer finds an incorrect test command. Open the work item from chat, check the evidence, leave a review note, and return to the original conversation."></a>

<p><sub><a href="docs/demo/godbot-en.mp4?raw=1">Full demo · 19-second MP4</a>　·　<a href="docs/screenshots/workbench-dark.png">Dark mode screenshot</a>　·　Recorded in an isolated workbench with a sample project and scripted replies.</sub></p>

</div>

A new contributor follows the README and gets `Missing script: "test:unit"`. Give one Bot the job of finding out why and another the job of drafting the fix.

<details>
<summary>Need a project? Recreate the demo locally</summary>

Use Node.js 22 or newer and npm. This creates a temporary project with a deliberately incorrect command in the README. Use the printed path as the working folder for both Bots.

```sh
(
  demo=$(mktemp -d) && cd "$demo" || exit 1
  echo '# Studio' > README.md
  echo 'Run all tests with `npm run test:unit`.' >> README.md
  echo '{"name":"studio","private":true,"scripts":{"test":"node --test"}}' > package.json
  cat > studio.test.mjs <<'EOF'
import test from 'node:test'
import assert from 'node:assert/strict'
for (const n of [1, 2, 3]) {
  test('format ' + n, () => assert.equal(String(n).padStart(2, '0'), '0' + n))
}
EOF
  pwd
)
```

</details>

```text
Check the README test command. Open a work item and leave the files unchanged.
Report the command, where it's defined, and the test results. Suggest a correction if needed.
```

1. **Ask the Reviewer to investigate.** Create two regular Bots, Reviewer and Docs, in your sample project. Send the prompt above to the Reviewer in a direct chat.
2. **Check the evidence.** Once the Bot submits, click the work item number in chat. In the sample project, `package.json` defines only `test` and all three tests pass with `npm test`. Open the linked conversation to see how the Bot reached its conclusion. Choose **Accept evidence** or **Request changes**.
3. **Hand off to the Docs Bot.** In its chat, type `@`, select **Conversations**, search for the Reviewer, and attach the conversation. Ask “Use this review to draft the testing section for the README.”

<p align="center">
  <img src="docs/demo/reference-en.gif" width="800" alt="Type @ in the Docs Bot chat, select Conversations, attach the Reviewer’s findings, and read the new testing instructions.">
</p>

In a direct chat, reference up to three conversations with other Bots on the same workbench. Only recent visible text is shared. The original Bot stays idle. Private Bots and sandbox sessions are excluded.

You can also choose **Work board → New work item → Assign to Bot** to set an owner and acceptance criteria, or mention a group member with `@` to ask for a review. [Work board guide (中文)][board]

On Web or Android, open the group name and go to **Manage members → Who answers**. **Admin leads** sends ordinary messages to the admin. Without an admin, members take turns. Choose **Everyone** for a round of replies or **Mentions only** to keep unaddressed messages in the group without starting a Bot. Use `@Name` to call one or more members and `@all` to call everyone.

Groups with a local admin can enable **Smart routing**. Replies go to the author. Clear follow-ups return to the group’s task owner or previous recipients. For other messages a model can select one or more members to work in parallel, ask the admin to coordinate, or leave a message unanswered. The admin handles uncertain decisions and routing failures.

Open **Recipients** to override mentions for one message or choose **Record only**. Selecting **Preview recipients** may send the draft, member roles and recent group messages to the routing model. Typing alone does not call it. Everyone in the group can read the message. When a Bot writes `@Name`, the name is just text. Bots use `message_bot` to assign work and receive results in the group.

When creating a group or adding members, choose public Bots from paired workbenches or workbenches on the same account. Use `@` to select a member by device, such as `@Reviewer · Linux`. When called, it receives the group notice and recent group text since it joined. Attachments stay on the group host. Remote members use their own device’s folder and permissions. Only a local Bot can be admin. Stopping the wait or removing a member prevents its pending reply from appearing in the group. Work already started on the other device may continue.

Phone Bots can join groups on their execution computer. The local Web owner can invite phone Bots hosted there. Android lists the Bots created with the current phone identity on that computer. Look for `Phone ·` followed by a short code to distinguish namesakes. A phone Bot answers group text in a separate conversation with its own computer permissions. It cannot be an admin, receive group attachments or control the phone through group messages.

## Android and Remote Workbench

[Download the Android APK](https://123.57.160.164/download/latest), then sign in to the same relay account as your computer. [QR pairing](app/README.md#install-and-pair) is also available.

In **Mobile workbench → Create new Bot**, choose a computer and one of its local Agents. Bots using different computers appear together. Each computer stores chats and files separately for each phone, outside its existing team. To grant phone access, open **Chat tools → Phone control** in the mobile Bot’s chat, choose apps and unlock to confirm.

Long press a mobile Bot or tap its name in a chat to open **Bot details**. Switch local Agents, models and permissions on the selected computer, manage personal skills, instructions, memory and working folders, or review work history. Computer teams use the same details screen with controls appropriate to that workspace.

On the computer running the Agent, open **Phone Bots** in the Web sidebar and select the Bot to continue its original chat. Use **Switch session** or **New session** in the header. Both screens share the same conversations. Select **Edit** in the list or click the Bot’s name above the chat to change its name, instructions, local Agent, model, memory or computer permissions. Select **Back to computer** to return to your desktop team.

From another computer, choose **Remote Access → Open workbench → Phone Bots**. Computers on the same account can manage workspaces belonging to verified phones on that account by default. For an invited computer, open **Phone Bots → Remote access** on the computer running the Agent, select the phone workspace and allow the computer. You can revoke access there too. Access includes every Bot and private chat in the selected workspace. Controlling Android apps still requires confirmation on the phone.

Choose an existing team under **Computer workbenches**. Your Bots keep running on the computer. From your phone, continue the conversation, mention a Bot on another computer with `@`, handle approvals, and review work items. [Android remote control guide](app/README.md#remote-access)

To let a Bot from the existing desktop team operate an Android app, open **Settings → Phone control** on the phone. In the Web workbench, select the device under **Bot details → Phone**. Choose the allowed apps and confirm on the phone. Each session lasts up to ten minutes. Stop it anytime from the floating bar. [Phone access and limits](docs/go-rewrite/phone-control.md)

On supported relays, use **File Transfer Assistant** to send text, links, and files between devices on your account. Pick them up later. The default retention period is seven days.

<p align="center">
  <img src="app/docs/screenshots/team.png" width="25%" alt="Android team drawer with Bots, groups and messages waiting for you">
  <img src="app/docs/screenshots/chat.png" width="25%" alt="An interactive release checklist and chart in an Android chat">
  <br><sub>The built-in demo team in <a href="app/README.md">Godbot for Android</a></sub>
</p>

## Troubleshoot a session by ID

Copy the **Godbot session ID** from a chat and send it to a Bot in a private computer team chat. For example, ask “Why did session-… stop?” No computer name is required. The Bot checks local and authorized workbenches for recent message excerpts, tool status, timings and error codes. If several sources match, select one. Mobile workbench history lives on the execution computer, so the phone can be offline.

You can also use **Settings → Feedback → Session diagnostics** on the Web. To inspect the phone connection, open **Chat tools → Diagnostics** on Android and choose **Share for 10 minutes**. Device reports and session access have separate permissions. An invited workbench needs temporary access under **Settings → Feedback** on the host to inspect its health.

## Working with a team

| What you want to do | Where to start |
| --- | --- |
| Add a detail mid-task | Choose **Steer** when the current turn accepts follow-ups or **Queue** to wait for the next turn. On the web, `Cmd/Ctrl+Enter` also queues a message. |
| Take over the CLI | For a Bot assigned to Claude Code, Codex, or Antigravity, finish one turn and open **Native Agent** while idle. Hand it back to chat when you’re done. OpenCode’s native terminal requires Full access. [Native sessions (中文)][native] |
| Separate development and review | Give each Bot its own folder, skills, MCP tools, and permissions. Supported CLIs can use separate sandbox accounts. [Sandbox accounts (中文)][sandbox] · [Agent routing (中文)][routing] |
| Follow longer tasks | Set a completion condition with `/goal`. Pause and resume in chat, schedule recurring checks, or route work between Bots based on reviews. [Automation (中文)][automation] · [Workflows (中文)][workflow] |
| Watch a Bot work | Open **Web browser** to take over a page. Ego Browser can use its current signed-in profile. A private Bot needs approval in chat and on your Mac before acting on a local window. [Window permissions (中文)][mac] |

<details>
<summary><strong>CLI setup and screenshots in chat</strong></summary>

- For Cursor, run `cursor-agent login` or `agent login`. DeepSeek Harness needs a `dsh` build with the ACP profile and a configured model provider.
- A fenced `mermaid` block in a conversation renders locally. Click the diagram to zoom and scroll, or select **Source code** to inspect the original. Copy always copies the source.
- To share a temporary screenshot in a local Web chat, run `godbot publish-image /tmp/task/screenshot.png` on the host. Use the printed path as a Markdown link. Godbot stores a copy in the active `GODBOT_HOME` for signed-in workbench owners.

</details>

### Run related requests one at a time

Put the routing rule in the receiving Bot's instructions or personal skill. For example, a release Bot could use this rule.

> Desktop and Android share a release process. Before making any changes for a release, call `route_to_session` on its own with `{"key":"godbot-release","title":"Releases"}`. Stop this turn on `transferred`. In the destination session, execute the request under the existing release lease and verification rules. Handle status questions and failure analysis in the original chat.

Use a stable key for the shared resource. Leave out version numbers and task IDs. Each Bot processes requests for one key in transfer order. Other keys can run concurrently. Open **Transferred to** in the original chat to follow the work. A transfer keeps the work card and reply destination. The result goes back when the work finishes. Use `list_sessions` to see sessions and queue counts, or `list_pending_tasks` to see waiting requests for this session or a specified key. Reading the queue does not claim or combine requests.

This supports local private Bot requests and plain text messages from the workspace owner. Group conversations, cross-machine requests, schedules and user messages with attachments stay in their original context. The Bot chooses which requests to route. Keep external locks for shared resources. Upgrade older hosts to use these tools.

### Find earlier results

In **Bot details → Work history**, search by title, item ID or words in a result. Open a match to see the current card. Results come from the work board, including items in review. The host records each new submission or closure with its attempt so later revisions can be distinguished. Older cards contribute their current result. No model is needed to search.

In a direct user conversation a Bot can call `work_context` with `history` instead of `id`. An empty string lists recent work. Repeat the same query with `before` set to the returned `next` value for another page. A Bot can only search its own work in the current chat scope. Treat retrieved text as historical data.

Work progress and delivery reports belong on the board. Godbot keeps existing notes editable. Clear standalone status notes starting with a work item number, such as “GB-123 shipped”, are skipped when preparing automatic memory from Bot notes. Manual entries, pins and restorations stay eligible.

### Choose a Bot’s memory

Open **Bot details → Memory → Manage** in the Web workbench or on a paired Android phone. **Godbot only** is the default for new Bots and existing Bots with no saved mode. It disables native automatic memory for Codex and Claude Code on Godbot requests. If the local Agent cannot disable native memory, the form asks you to confirm **Automatic selection** before creating or duplicating a Bot. That Agent may use local memory even for shared work. Choose Codex or Claude Code if you need isolation. **Automatic selection** inherits local settings in personal chats and requests native memory off for shared work where supported. **Inherit local memory** keeps local settings even for shared work. Existing explicit choices are preserved.

**Memory upkeep** checks personal notes on write and once a day when idle after 03:00 host time. **Tidy now** runs the same review. Semantic checks can use tokens on the Bot’s configured model. If unavailable, local checks still handle expired entries and known duplicates. Model review skips shared scopes, automatic routes, remote and sandbox Agents. Pinned and restored notes stay protected. See **Change history** to inspect a reason and undo individual changes. A restored expired note remains expired until edited.

When both sources are visible, the Agent is asked to use equivalent facts once, apply explicit corrections within their scope and clarify material conflicts. Godbot does not scan or edit the Agent’s memory files. Shared work excludes Godbot personal notes.

**Use Godbot memory** controls Godbot’s own notes and memory tools independently. Switching it off keeps saved entries available for management. Expand **Last prepared context** for the route, source, entry IDs and character counts for the most recent request prepared for this chat since startup. These are input diagnostics, not a delivery receipt or a token bill. Changes apply to the next request. Project files and filesystem permissions still apply. Use a sandbox for file isolation.

## Updates

Run `godbot upgrade` to verify and install a release. It restarts the service if it’s running. Configure automatic updates in **Settings → About Godbot** or use **Update & restart** on the host card in the Android team drawer. [Update guide][update]

<a id="installation-options"></a>
<details>
<summary><strong>Installation options, SSH, service commands, and migration</strong></summary>

- **macOS** installs the signed app in `~/Applications/Godbot.app`. After upgrading from a CLI-only release, run `godbot update install-app` and, if the service is running, `godbot restart`. [Migrating an older macOS Keychain vault key][vault]
- If macOS has granted Godbot Screen Recording and Accessibility but the workbench shows “Permission needed” or “Restart required” after an update, wait for tasks to finish. Run `godbot restart` once in Terminal on that Mac, then reopen the workbench with `godbot open`.
- **Linux** uses a built-in supervisor. Run `godbot start` after rebooting.
- **SSH** users can follow the printed tunnel command on the computer with the browser. Run `~/.local/bin/godbot open --print-url` on the host and open the one-time link through that tunnel. Keep the link private.
- **CLI only** — end the install command with `| GODBOT_NO_SERVICE=1 sh`. Use `~/.local/bin/godbot` until your shell picks up the PATH change. [Installation and service options][install]

| Command | Purpose |
| --- | --- |
| `godbot open` | Open the local workbench and sign in |
| `godbot status` / `godbot --version` | Check the service or installed version |
| `godbot doctor --list` / `godbot doctor --target ID` | List available devices and check one device's health |
| `godbot debug --session-id ID` | Locate a session on authorized workbenches and inspect recent activity |
| `godbot start` / `godbot stop` / `godbot restart` | Start, stop, or restart the service |
| `godbot upgrade` | Verify the signature and checksum and install the update |

</details>

## Build from source

One clone includes the desktop/server Go host, Web workbench, [cloud relay](relay/README.md), and [Android app](app/README.md). Use the Go toolchain in `go.mod`. This example starts a temporary workspace on a free port. Press Ctrl+C to stop it.

```sh
git clone https://github.com/renjiegod/godbot.git
cd godbot
go build -o ./godbot ./cmd/godbot
GODBOT_HOME="$(mktemp -d)" ./godbot serve --writable --listen 127.0.0.1:0 --no-open
```

Open the one-time sign-in link printed in the terminal. [Workbench guide (中文)][guide] · [Feature coverage](FEATURE_PARITY.md) · [Verification records](VERIFICATION.md)

In the same checkout, run `npm --prefix app ci` to set up Android and generate the shared modules. See the [contributor guide](CONTRIBUTING.md) and [Android build steps](app/docs/development.md).

Each [Godbot release](https://github.com/renjiegod/godbot/releases) uses one `vX.Y.Z` tag and includes packages for the platforms that changed. Stable releases update GitHub Latest while prereleases do not. Computers look for the newest signed archive for their OS and CPU, and Android checks for the latest stable APK (each platform skips releases that do not contain its package). Use the [stable APK link](https://123.57.160.164/download/latest) for Android.

## License

The desktop host, Web workbench and relay use the [MIT License](LICENSE). See the [relay notices](relay/NOTICE) for the interoperability fixtures. See [third-party notices](THIRD_PARTY_NOTICES). The Android client under `app/` uses [Apache 2.0](app/LICENSE). See its [NOTICE](app/NOTICE) for attribution.

[guide]: docs/user-guide.zh-CN.md#团队工作台
[cli]: docs/user-guide.zh-CN.md#在页面中登录本机-cli
[board]: docs/user-guide.zh-CN.md#在工作看板跟进任务
[native]: docs/user-guide.zh-CN.md#接手-bot-的原生-agent
[sandbox]: docs/user-guide.zh-CN.md#本地-agent-与沙箱多账号
[routing]: docs/user-guide.zh-CN.md#为-bot-选择-agent-路由
[automation]: docs/user-guide.zh-CN.md#自动化
[workflow]: docs/user-guide.zh-CN.md#可重复运行的多-bot-工作流
[workers]: docs/go-rewrite/computer-cluster.md#run-tasks-on-workers
[remote]: docs/go-rewrite/computer-cluster.md#request-a-terminal-or-desktop-from-a-workbench
[mac]: docs/go-rewrite/macos-computer-bundle.md#私密-bot-的本机窗口操控
[install]: docs/go-rewrite/update.md#install
[update]: docs/go-rewrite/update.md#update
[vault]: docs/go-rewrite/update.md#move-an-existing-macos-vault-to-local-storage
