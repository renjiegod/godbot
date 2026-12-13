<div align="center">

<img src="src/host/assets/godbot-icon-936d999aa57c.svg" width="76" alt="">

<h1>Godbot</h1>

<p><strong>Let Codex build the feature, ask Claude Code to review it, and follow up from your phone.</strong></p>

<p>Godbot runs your coding agents on your own machines. Bring them into a group chat,<br>check the test results on a work item, and jump back to the conversation that produced them.</p>

<p><strong><a href="#quick-start">Quick start</a></strong> · <a href="#from-assignment-to-review">Try the demo</a> · <a href="#android-and-remote-workbench">Android &amp; remote access</a> · <a href="https://github.com/renjiegod/godbot/releases">Releases</a> · <a href="README.md">简体中文</a></p>

<a href="docs/demo/godbot-en.mp4?raw=1"><img src="docs/demo/review-en.gif" width="880" alt="The Reviewer finds an incorrect test command. Open the work item from chat, check the evidence, leave a review note, and return to the original conversation."></a>

<p><sub><a href="docs/demo/godbot-en.mp4?raw=1">Full demo · 19-second MP4</a>　·　<a href="docs/screenshots/workbench-dark.png">Dark mode screenshot</a>　·　Recorded in an isolated workbench with a sample project and scripted replies.</sub></p>

</div>

## Quick start

Run this in a **macOS or Linux** terminal on arm64 or amd64. The installer verifies the publisher signature and SHA-256 checksum and starts Godbot under your user account. Linux works without systemd.

```sh
curl -fsSL https://raw.githubusercontent.com/renjiegod/godbot/main/scripts/go-rewrite/install.sh | sh
```

On a desktop, the workbench opens automatically. To return, run `godbot open` or visit [127.0.0.1:3090](http://127.0.0.1:3090/) in the same browser. [SSH and CLI-only installs](#installation-options)

### Send your first message

Choose how to connect your first Bot.

- **Already using a coding CLI?** Install and sign in to Codex, Claude Code, OpenCode, Antigravity, Cursor CLI, or DeepSeek Harness as the user running Godbot. Create a Bot in the sidebar, select that agent and a project folder, and choose **CLI default** to keep its settings. [CLI sign-in guide (中文)][cli]
- **Prefer a model API?** Add a provider in **Settings → Local agents → Godbot** and pick a model at the top of the **GodBot** chat. You can also set up the built-in agent while creating a Bot.

> New Bots start with **Full access**. Try a sample project first and check the working folder, tools, and permissions in **Bot Details**. Godbot stores team data on the host in `~/.godbot` by default. Model requests go to your chosen provider.

## From assignment to review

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

You can also start from **Work board → New work item**. Choose **Assign to Bot**, select an owner, and set acceptance criteria. To get a fresh opinion, mention a group member in a group chat or ask a Bot on another workbench from a direct chat. Its reply comes back to the conversation where you asked. [Work board guide (中文)][board]

<details>
<summary><strong>Exploring other multi-agent tools?</strong></summary>

| If you’re interested in | Look at | Try this in Godbot |
| --- | --- | --- |
| Long-lived teams | Main Bots and group chats in [DS Bot](https://github.com/Fei-Craft/DS-Bot) | Divide up work in a group and reference one Bot’s conversation in another chat |
| Local coding tools | The desktop workspace in [OpenBot](https://github.com/nightly-labs/openbot) | Take over an existing Codex or Claude Code session, then hand it back to chat |
| Computer use | Bot virtual machines in [OpenMausBot](https://github.com/milind-soni/OpenMausBot) | Approve a private Bot’s request to operate an app window on your Mac |
| Shared tasks | The team board in [Multica](https://github.com/multica-ai/multica) | Open a work item from Android and trace the evidence back to the original chat |

These examples reflect the projects’ own READMEs. Follow the project links for current support details.

</details>

## Android and Remote Workbench

Leave a task running on your computer. Follow its progress, answer questions, and handle approvals on Android, or open the same team on another computer.

1. Select **Account → Relay account** at the bottom of the Web sidebar and sign in or create an account. Some relays also support GitHub sign-in.
2. [Download the Android APK](https://github.com/renjiegod/godbot-app/releases/latest). Sign in to the same account on the same relay and choose the online computer. [QR pairing](https://github.com/renjiegod/godbot-app#install-and-pair) is also available.
3. On another computer, select **Remote Access → Workbenches → Open workbench**. The lower left shows the active device. Select **This device** to return. Both devices connect out to the relay and encrypt workbench traffic between them.

<p align="center">
  <img src="https://raw.githubusercontent.com/renjiegod/godbot-app/2508d2e0bebdca38adcf3163178783f7f5be9b0a/docs/screenshots/team.png" width="25%" alt="Android team drawer with Bots, groups and messages waiting for you">
  <img src="https://raw.githubusercontent.com/renjiegod/godbot-app/2508d2e0bebdca38adcf3163178783f7f5be9b0a/docs/screenshots/chat.png" width="25%" alt="An interactive release checklist and chart in an Android chat">
  <br><sub>The built-in demo team in <a href="https://github.com/renjiegod/godbot-app">Godbot for Android</a></sub>
</p>

<details>
<summary><strong>Workers, file transfer, and remote desktops</strong></summary>

- **Run tests on Linux.** Invite a worker under **Remote Access → Worker cluster**. Configure a test command on that machine and grant the corresponding capability. Choose **Dispatch to worker** on a work item. [Worker setup][workers]
- **Send files.** On supported relays, use **File Transfer** to send text, links, or files between devices on your account. Recipients can collect them later. Retention defaults to seven days. Bots running directly on two compatible hosts can also send workspace files with a task or reply, up to eight files totaling 256 MiB each way.
- **Use a remote terminal or desktop.** On the target computer, open **Remote Access → Terminal & desktop on this device** and enable unattended access. Devices on the same account can then connect without approval for each session. Enable it only for trusted devices. Desktop sharing requires an unlocked Apple silicon Mac running macOS 14.2 or later and Screen Recording permission. Input also requires Accessibility permission. Disconnect or disable access on the target at any time. [Remote access guide][remote]

</details>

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
- To share a temporary screenshot in a local Web chat, run `godbot publish-image /tmp/task/screenshot.png` on the host. Use the printed path as a Markdown link. Godbot stores a copy in the active `GODBOT_HOME` for signed-in workbench owners.

</details>

## Updates

Run `godbot upgrade` to verify and install a release. It restarts the service if it’s running. Configure automatic updates in **Settings → About Godbot** or use **Update & restart** on the host card in the Android team drawer. [Update guide][update]

<a id="installation-options"></a>
<details>
<summary><strong>Installation options, SSH, service commands, and migration</strong></summary>

- **macOS** installs the signed app in `~/Applications/Godbot.app`. After upgrading from a CLI-only release, run `godbot update install-app` and, if the service is running, `godbot restart`. [Migrating an older credential vault][vault]
- **Linux** uses a built-in supervisor. Run `godbot start` after rebooting.
- **SSH** users can follow the printed tunnel command on the computer with the browser. Run `~/.local/bin/godbot open --print-url` on the host and open the one-time link through that tunnel. Keep the link private.
- **CLI only** — end the install command with `| GODBOT_NO_SERVICE=1 sh`. Use `~/.local/bin/godbot` until your shell picks up the PATH change. [Installation and service options][install]

| Command | Purpose |
| --- | --- |
| `godbot open` | Open the local workbench and sign in |
| `godbot status` / `godbot --version` | Check the service or installed version |
| `godbot start` / `godbot stop` / `godbot restart` | Start, stop, or restart the service |
| `godbot upgrade` | Verify the signature and checksum and install the update |

</details>

## Build from source

Check out a [stable release tag](https://github.com/renjiegod/godbot/releases) and use the Go toolchain in its `go.mod`. This example starts a temporary workspace on a free port. Press Ctrl+C to stop it.

```sh
git clone --depth 1 --branch v1.1.89 https://github.com/renjiegod/godbot.git
cd godbot
go build -o ./godbot ./cmd/godbot
GODBOT_HOME="$(mktemp -d)" ./godbot serve --writable --listen 127.0.0.1:0 --no-open
```

Open the one-time sign-in link printed in the terminal. [Workbench guide (中文)][guide] · [Feature coverage](https://github.com/renjiegod/godbot/blob/v1.1.89/FEATURE_PARITY.md) · [Verification records](https://github.com/renjiegod/godbot/blob/v1.1.89/VERIFICATION.md)

## License

Godbot is available under the [MIT License](LICENSE). Third-party components retain their own licenses. See [third-party notices](THIRD_PARTY_NOTICES).

[guide]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#团队工作台
[cli]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#在页面中登录本机-cli
[board]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#在工作看板跟进任务
[native]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#接手-bot-的原生-agent
[sandbox]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#本地-agent-与沙箱多账号
[routing]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#为-bot-选择-agent-路由
[automation]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#自动化
[workflow]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#可重复运行的多-bot-工作流
[workers]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/computer-cluster.md#run-tasks-on-workers
[remote]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/computer-cluster.md#request-a-terminal-or-desktop-from-a-workbench
[mac]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/macos-computer-bundle.md#私密-bot-的本机窗口操控
[install]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/update.md#install
[update]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/update.md#update
[vault]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/import.md#move-an-existing-macos-vault-to-local-storage
