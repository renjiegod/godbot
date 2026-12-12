<div align="center">

<img src="src/client/assets/godbot-icon-936d999aa57c.svg" width="96" alt="">

<h1>Godbot</h1>

<p><strong>A local workbench for your coding agents.</strong></p>

<p>Use Claude Code, Codex, Antigravity, Cursor CLI, DeepSeek Harness, and Godbot’s built-in agent side by side. Chat with Bots one-on-one or in a group, assign work on the board, and review the evidence alongside the conversation that produced it.</p>

<p><strong><a href="#quick-start">Quick start</a></strong> · <a href="docs/user-guide.zh-CN.md">User guide (中文)</a> · <a href="https://github.com/renjiegod/godbot-app#readme">Android</a> · <a href="https://github.com/renjiegod/godbot/releases">Releases</a> · <a href="README.md">简体中文</a></p>

<p><sub>macOS and Linux host · Web and Android clients</sub></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/workbench-dark.png">
  <img src="docs/screenshots/workbench-light.png" width="960" alt="Godbot work board with a task awaiting review and its assignee, acceptance criteria, and Bot evidence visible">
</picture>

<p><sub>A Bot submitted the demo task “Check the test instructions” for review.</sub></p>

</div>

## Quick start

Run this command in a macOS desktop terminal or a Linux terminal. It installs for the current user on arm64 or amd64.

```sh
curl -fsSL https://raw.githubusercontent.com/renjiegod/godbot/main/scripts/go-rewrite/install.sh | sh
```

The installer verifies the publisher signature and archive checksum, installs `godbot` in `~/.local/bin`, and checks that the background service is ready. On a desktop it opens the workbench. Return to [127.0.0.1:3090](http://127.0.0.1:3090/) in the same browser. Use `~/.local/bin/godbot` in your current terminal if it has yet to load the PATH change.

After linking your Godbot account in **Remote Access**, you can open the workbench URL directly in a new browser and sign in with your account password or GitHub. Run `godbot open` on the host for first-time setup or to recover access.

On macOS, the installer places the signed `Godbot.app` in your Applications folder (`~/Applications`). Double-click it to open the running workbench. The `godbot` command and background service both use the host inside the app. After upgrading from an earlier command-line version, run `godbot update install-app` and, if the service is running, `godbot restart` to switch it to the app.

Fresh Linux installs use Godbot's built-in background supervisor and work without systemd. After rebooting the host, run `godbot start` to start it again.

Over SSH, follow the printed tunnel command on the computer with your browser. Run `~/.local/bin/godbot open --print-url` on the Godbot host and open the one-time link through the tunnel. Use `| GODBOT_NO_SERVICE=1 sh` for a CLI-only install. [Installation and service options](docs/go-rewrite/update.md#install)

| Command | What it does |
| --- | --- |
| `godbot open` | Opens the workbench and signs in |
| `godbot start` | Starts the background service |
| `godbot status` | Shows the local service state |
| `godbot stop` | Stops the service |
| `godbot restart` | Restarts the installed service |
| `godbot upgrade` | Installs a newer verified release and restarts the running service |

### Send your first message

Choose a model at the top of the **GodBot** chat. Set up the built-in agent’s API providers in **Settings → Local agents → Godbot**. When creating a Bot from the sidebar, pick an agent and a working folder. If you pick Godbot, you can also configure its providers directly in the form. Install and sign in to each local CLI under the OS user that runs Godbot. The picker shows the models, reasoning levels, and options available from that CLI. Choose **CLI default** to follow its configuration. [Sign in from Godbot (中文)](docs/user-guide.zh-CN.md#在页面中登录本机-cli)

For Cursor, choose **Cursor CLI** after signing in with `cursor-agent login` or `agent login`. For DSH, install a `dsh` version with the ACP profile, configure its model provider, then choose **DeepSeek Harness**. Godbot starts `dsh --profile acp` for that Bot.

Point the Bot at a project folder and ask “Which command runs this project’s tests? Cite the file where it’s defined.”

While a Bot is working in a private chat, choose **Steer** to add a follow-up to a turn that can receive it, or **Queue** to send after the current turn. On the web, `Cmd/Ctrl+Enter` also queues a follow-up. Commands and attachments are sent in a new turn.

## From assignment to review

To link a temporary screenshot in a local Web conversation, run `godbot publish-image /tmp/task/screenshot.png` on the workbench host. Use the path it prints as the Markdown link target. Godbot saves a copy in the selected `GODBOT_HOME` and serves it to signed-in owners, even after the temporary file is removed. Publishing to the same path also repairs earlier links to that screenshot.

1. Open **Work board → New work item**. Name the card “Check the test instructions” and tell the Bot where to find the project README.
2. Choose **Assign to Bot** and set the acceptance criteria to “Compare the README with the project configuration. Cite the test command and where it’s defined.” The Bot works in its configured folder. Its progress updates and evidence appear on the card.
3. When the card is ready for review, read **Evidence** or open the Bot’s execution conversation from the top of the card. Select **Accept evidence** or **Request changes**. The same card keeps each submission and review. [Work board guide (中文)](docs/user-guide.zh-CN.md#在工作看板跟进任务)

## More ways to work

- **Browse with Ego Browser.** When `ego-browser` is available on the Godbot host, **Web browser** in a Bot's private chat selects **Ego Browser** by default. Open the environment to let the Bot use the signed-in state of the current Ego Browser profile. Use the same panel to take over the page or select an isolated server browser or configured container. A Bot's saved choice takes precedence.
- **Let a private Bot use a local window.** Private Bots can request foreground actions by default. Open **Bot Details → Computer** to turn off access or choose view-only or background access for that Bot. The signed Godbot.app supports this on Apple silicon Macs running macOS 14.2 or later. The owner approves in chat, then confirms the window and action on the Mac. [Computer use guide (中文)](docs/go-rewrite/macos-computer-bundle.md#私密-bot-的本机窗口操控)
- **Route a Bot to ACP agents.** Choose a fixed agent or order ACP profiles by the source of a turn in Bot details. Conversations keep their bound agent. A new conversation can try the next eligible profile during setup, before it sends the task. [Routing, migration, and recovery (中文)](docs/user-guide.zh-CN.md#为-bot-选择-agent-路由)
- **Take over a native session.** Open **Native Agent** in a Claude Code, Codex, or Antigravity chat to use the native conversation or terminal, then hand the session back to Bot chat. [Native sessions (中文)](docs/user-guide.zh-CN.md#接手-bot-的原生-agent)
- **Run longer or recurring tasks.** Set a finish condition with `/goal` and follow, pause, or resume progress in the conversation. Schedule recurring work from a chat or use a workflow to connect Bots and branch on review outcomes. [Automation (中文)](docs/user-guide.zh-CN.md#自动化) · [Workflows (中文)](docs/user-guide.zh-CN.md#可重复运行的多-bot-工作流)
- **Configure each Bot’s environment.** New Bots start with Full access. Set their working folder, model, permissions, skills, and MCP in Bot Details. Supported CLIs can use separate sandbox accounts. [Local agents and sandboxes (中文)](docs/user-guide.zh-CN.md#本地-agent-与沙箱多账号)

## Android and Remote Workbench

Select the **Account** icon at the bottom of the Web sidebar to open **Relay account**. Create a password account, or select **Sign in with GitHub** when your relay offers it. Sign in to the same account and relay on your other hosts and Android devices. Choose a host to continue conversations and use its work board. Open **Relay account → Manage devices** to rename a device on your account. Android also supports QR pairing and responding to approvals. [Android setup](https://github.com/renjiegod/godbot-app#readme)

Sign in to the same account on a relay that supports file transfer, then open **File Transfer** from the Web or Android sidebar. Select a device to send text, links, images, or original files directly without a verification code. Select **All devices** to send to every available device. Once the relay confirms the upload, recipients can open File Transfer to receive it later. Supported images appear inline in the conversation. On the Web, right-click an image to copy it or save the original file. Retention defaults to seven days and is configurable in Transfer settings. Each upload uses the setting in effect when it completes.

Two compatible Go hosts on the same account can also use this connection to exchange Bot attachments. In the sender's conversation, name the remote Bot and the workspace files to send. The recipient receives the task once its host verifies the files, and can return workspace files to the original conversation with its reply. Each direction allows up to eight files totaling 256 MiB. This feature supports Bots that run directly on the host.

Your other hosts on the same relay account appear under **Remote Access → Workbenches** when they connect. Choose **Open workbench** for a device to switch the main screen to its team, conversations, and work board. The remote workbench shares the local console’s sidebar, sections, chat, and work board. Opening a running conversation shows the replies already written. New text and tool calls appear in order. Once both hosts are updated, a workbench you have permission to control lets you expand tool inputs and outputs, answer questions, review Bot exchanges, start sessions, stop turns, change models, send images, and schedule messages. The lower-left corner shows the active device and its connection status. Select **This device** to return to your local workspace or **Remote Access** to view account devices and local access settings.

On the local Web workbench or paired Android app, type `@` in the receiving Bot’s chat and select **Conversations**. Search by Bot name and conversation title together. Recent results appear first, 12 per page. Attach up to three conversations and remove any before sending. The host shares a snapshot of up to 12 recent visible text entries and 4,000 characters per conversation. It does not wake the source Bot. Private Bots, sandbox conversations and other workbenches are excluded.

In a bot’s own chat, type `@` to find bots by machine and group. For example, select the review bot on your office computer and ask your current bot to send it a question. The message travels over the encrypted workbench connection. The answer comes back to the conversation where you asked. Both hosts need cross-machine bot messaging and a workbench pairing or the same relay account. If an older account session asks you to sign in again while another workbench is open, signing in once enables the separate messaging connection. Group-chat mentions stay scoped to that group’s members.

To run tasks on other hosts, enroll workers in **Remote Workbench → Worker cluster**, then select **Dispatch to worker** on a board card. [Remote workbenches and cluster setup](docs/go-rewrite/computer-cluster.md)

On the target computer, select **Remote Access → Terminal & desktop on this device → Enable unattended access**. Devices signed in to the same relay account can then open the target workbench and choose **Terminal & desktop** without approval for each session. Desktop sharing uses the primary display on an unlocked Apple silicon Mac running macOS 14.2 or later, with Screen Recording enabled for Godbot. Keyboard and pointer control require Accessibility permission. The owner can disconnect sessions or turn off unattended access from the local panel, or remove a device under **Relay account → Manage devices**. [Remote Workbench guide](docs/go-rewrite/computer-cluster.md)

## Updates

On the target Mac, open **Remote Access → Terminal & desktop on this device** to see Screen Recording and keyboard and pointer permissions. Select **Request permission** for the permission you need. If System Settings asks you to add the app manually, select **Show Godbot in Finder**. If macOS asks to relaunch the service after granting access, run `godbot restart`, then check the permission again.

On Android, open the team drawer and choose **Update & restart** on the connected computer’s card. Choose **Check for updates**, then restart to apply the verified release. You can also restart Godbot on an idle computer without installing an update. After reconnecting, the phone shows the version running on the computer.

Run `godbot upgrade` to upgrade manually. Godbot checks the publisher’s signature and the archive’s SHA-256 before replacing the executable. Run `godbot --version` to see the installed version or open **Settings → About Godbot** to choose an automatic update mode. [Update details](docs/go-rewrite/update.md#update)

On macOS, Godbot stores new credentials in a local encrypted vault. If your installed host uses Keychain to unlock its vault, use the new CLI to run `godbot stop` and `godbot migrate vault-key`. After the migration succeeds, run `godbot start`. The command verifies the key under the original macOS account. The host then uses its local copy. [macOS vault migration](docs/go-rewrite/import.md#move-an-existing-macos-vault-to-local-storage)

## Build from source

Use the Go version listed in `go.mod` to build the host and run it with a temporary workspace.

```sh
go build -o ./godbot ./cmd/godbot
GODBOT_HOME="$(mktemp -d)" ./godbot serve --writable --listen 127.0.0.1:3091
```

## Docs and development

- Browser and desktop takeover, teammate access, webhooks, backups, and troubleshooting. [User guide (中文)](docs/user-guide.zh-CN.md)
- Development builds, local tests, and release candidate verification. [Build and test guide (中文)](docs/user-guide.zh-CN.md#开发与验证)
- Implementation and test coverage. [Feature coverage](FEATURE_PARITY.md) · [Verification records](VERIFICATION.md)

## License

Godbot is released under the MIT License. Third-party components carry their own licenses. [MIT License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES)
