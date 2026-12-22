<div align="center">

<img src="assets/godbot-icon.svg" width="80" alt="">

<h1>Godbot for Android</h1>

<p><strong>Start a test run with Codex. Review the results on your phone.</strong></p>

<p>Godbot connects Android to the AI coding agents on your Mac or Linux machine.<br>
Pick up the same chat, approve a command, or ask Claude Code for a second opinion.</p>

<p>
  <a href="https://123.57.160.164/download/latest"><img alt="Latest APK release" src="https://img.shields.io/badge/APK-stable-007782"></a>
  <a href="#install-and-pair"><img alt="Android 7.0+ on ARM64" src="https://img.shields.io/badge/Android-7.0%2B%20%C2%B7%20ARM64-28764e"></a>
  <a href="LICENSE"><img alt="Apache License 2.0" src="https://img.shields.io/badge/License-Apache%202.0-385b88"></a>
</p>

<p><strong><a href="https://123.57.160.164/download/latest">Get APK</a></strong> · <a href="#install-and-pair">Pair</a> · <a href="../README.md#quick-start">Workbench</a> · <a href="README.zh-CN.md">简体中文</a></p>

<p>
  <a href="docs/screenshots/team.png"><img src="docs/screenshots/team.png" width="30%" alt="The team drawer shows which Bots are running or waiting for you"></a>
  <a href="docs/screenshots/approval.png"><img src="docs/screenshots/approval.png" width="30%" alt="Coder asks to run a migration on staging, with Reject and Allow once buttons"></a>
  <a href="docs/screenshots/chat.png"><img src="docs/screenshots/chat.png" width="30%" alt="A release chart shows open and merged pull requests and a slider for days to release"></a>
</p>

<p>Demo team on an Android emulator · Tap to enlarge</p>

</div>

## Install and pair

1. **On your computer**, [set up the Godbot workbench][workbench] and sign in to the local Agent you want to use. Leave Godbot running. Your agents use the tools and files on that computer.
2. **On Android**, [download the stable APK][apk]. For checksums and specific versions, look for `godbot-X.Y.Z.apk` in [Godbot releases][releases]. Desktop-only releases omit the APK. Open it and allow installation if prompted. The APK requires Android 7.0 or later on ARM64.
3. **Sign in on both devices.** In the Web sidebar, open **Account → Relay account**. On the phone, tap **Sign in to relay account**. Use the same account on the same relay. If the relay offers **Sign in with GitHub**, use the same GitHub account on both devices.
4. **Create a Bot.** Tap **+** at the top right of **Mobile workbench**, name your Bot and choose a computer and a local Agent. Tap the avatar to change its shape and color. Keep the CLI default or pick one of the Agent’s models. Computer permissions start at **Workspace**. Choose **Read only** or **Full access** before creation if needed. Enforcement depends on the local Agent. The private chat opens after the computer confirms creation.

**Prefer a QR code?** Skip account sign-in. In **Settings → Phone** on your computer, check the relay address and turn on **Phone access**. Once online, select **Show** under **Pair a phone**. On Android, tap **Pair a computer → Use the camera** to scan this one-time code, or paste the pairing link and tap **Pair**. The separate **Phone app** code downloads the APK.

## Mobile workbench

**My Bots** lists Bots from multiple computers together. For example, create a developer with Codex CLI on your laptop and a reviewer with Claude Code on your desktop. Each Bot shows its Agent beside its name and the computer below. Tap a Bot to chat.

Long press a Bot in **My Bots**, tap its name in a chat, or open **Chat tools → Bot details**. Check the computer name and short device ID before editing. You can change the Bot’s appearance, name, label, instructions, memory, local Agent, model and permissions, copy its conversation ID and review its work history and usage.

After updating Android and the computer, you can also toggle personal skills, pin, hide or duplicate a mobile Bot. Search by name to find hidden Bots. Switch between the mobile workspace and a separate Bot subfolder without moving existing files. A copy starts with a new conversation and fresh memory. A read-only Bot stays read-only when copied. Grant phone control separately.

Use **Search** to find a Bot, Agent or computer. Tap a section heading to collapse or expand it, or **Refresh** to check each computer. The bottom toolbar has **File Transfer** and **Remote Access**. The QR button next to the account pairs another computer.

- Each computer keeps a separate roster, working folder and history for each authenticated phone. The phone caches a summary of the roster. Changing accounts or pairing identities can open a different workspace. If a computer goes offline, the list is still available and the chat reconnects to the original computer when it returns.
- Connect a team by QR code or use a workbench signed in to your relay account. Pairing just a remote desktop or terminal does not grant Agent access. Upgrade older hosts to use this feature. Some Agents require a choice about native memory before creation.
- On the computer running the Bot, open **Phone Bots** in the Web sidebar. Select the Bot to switch, start or continue conversations. Click **Edit** to change settings and tap **Refresh** on Android to check them. Saving settings or editing queued input on the computer ends active phone control for this Bot. Grant access again on the phone if needed.
- From another computer, open **Remote Access → Open workbench → Phone Bots**. Verified phones on the same account are available by default. On the computer running the Bot, use **Phone Bots → Remote access** to grant access to an invited computer or revoke access for a workspace. Computer messages cannot use an Android control grant.
- To open the existing team, select a computer under **Computer workbenches**. Tap **Mobile workbench** in the team drawer to return. The app remembers the last workspace. Private mobile chats stay separate from the desktop team.

## Follow a test run from your phone

Choose a project you trust. Open the same Bot chat you use on your computer and try this request.

> Run the project’s tests and tell me which command you used. If anything fails, show the first failure and suggest a fix. Leave the code unchanged.

- **While tests run**, tap **Steer** in a supported one-on-one chat to add a detail like “Start with the Android tests.” Choose **Queue** to save a follow-up for the next turn. Attachments go in the queue.
- **If a Bot needs you**, open **Needs you** in the team drawer. Check the command and its target before choosing **Allow once** or **Reject**. Some approvals require the computer.
- **For a second opinion**, type `@` in another Bot’s chat, tap **Conversations**, and select the test run. Ask which failure to investigate first. Each message can reference up to three chats on this workbench. Only their recent visible messages are shared.
- **To track the fix**, long-press a message to draft a work item and choose **Assign to Bot**. Open **Work board** on Android or Web to check the results, **Accept evidence**, or **Request changes**.

## More ways to work

- **Read Mermaid diagrams.** Fenced `mermaid` blocks render locally. Tap the diagram to zoom and scroll, or tap **Source code** to inspect it. **Copy** copies the original code.
- **Invite Bots from other devices.** In a computer workbench, open **Create group chat** or **Group settings → Add member** and look under **Phone Bots and remote Bots**. To invite a phone Bot, open the workbench of the computer running it. The list includes phone Bots created with your current phone identity on that computer. Members marked `Phone ·` followed by a short code answer group text in separate conversations. They cannot receive group attachments or control the phone through group messages. Type `@` in the group and use the device name to distinguish Bots with the same name. Remote members receive group text and use their own device permissions. Only a Bot on the current workbench can be admin. In an all-remote group, everyone takes turns answering plain messages.
- **Coordinate multiple agents.** Send files in chat, follow live tool calls in a group, or stop a member’s current run. In a one-on-one chat, type `@` to find Bots on connected workbenches by computer, section, or name.
- **Check usage.** Tap the gauge at the top of a Bot chat to see its usage and local agent details. The gauge in the team drawer shows team totals. Open **Chat tools** (…) for the browser, computer, session ID and Bot work.
- **Schedule a follow-up.** Open **Automation** to schedule a message, review past runs, or pause a recurring task. You can also manage Bots and groups, check usage, and review memory and settings.
- **Move files between devices.** In **File Transfer**, select another device on the same relay account. Send text, links, or original files for later pickup. Double-tap an image to zoom or long-press to copy or save it. **File Transfer → Settings** controls retention, which defaults to seven days.

## Phone control

Phone control is optional. Set a screen lock before granting access. In a **mobile Bot** chat, open **Chat tools → Phone control**, read the accessibility disclosure and enable the service if you agree.

1. Leave **Automatic** selected and ask “Open Notes, then read screen”, using an app installed on your phone. To choose the target for one message, tap **This phone** or **Execution computer** above the composer. A request for the web version goes to the computer.
2. Check the app’s name, icon and package. If there are several matches, choose one. Tap **Allow and continue** and unlock your phone. The chat sends the command once. An exact match within an active grant can open directly. This phone checks which app came to the foreground. If it cannot confirm the result, check the phone before repeating the request.
3. Reading, tapping and swiping require the approved app in front. For a text read with one app selected, follow the floating bar and switch to that app within eight seconds. You can also combine up to six steps in one message, such as “Open Notes, then check screen for Ready, then type hello into Note, then tap Mark, then read screen”. If the requested text is missing the remaining steps stop. Take over for sign-in, verification codes, payments, publishing and deletion.

With both ends updated and a compatible local Codex or Claude Code CLI, describe a goal such as “Open RedNote, browse a few AI posts and suggest comments.” Grant one app. The Agent reads its screen, chooses a search, tap, swipe or back action and checks the resulting page. Review comment drafts in chat and send them yourself. Screen text may reach the model provider.

A follow-up such as “Find today's trends” can continue in the same chat and app while access is active. Choose **This phone** for an ambiguous task or **Execution computer** for a computer request. A task is limited to 16 navigation decisions and five minutes. Pause or stop from the floating bar. Pausing, disconnecting or switching chats clears the task context. Fixed steps remain available with other Agents, sandboxed accounts or older CLIs.

For several apps, images, OCR or an older host without in-chat confirmation, use **Chat tools → Phone control**. Choose the apps and permissions, unlock to confirm, then send a new request. Web can display the same conversation. Grant phone access and send phone commands on Android.

For **Bots in the existing desktop team**, the computer owner sets a ceiling first.

1. Open **Settings → Phone control** on Android. Review the disclosure and enable the Godbot accessibility service in system settings if you agree.
2. In the Web workbench, open **Bot details → Phone**. Match the device ID and save the maximum access level.
3. Refresh on the phone and choose the Bot and apps for this session. It starts with text only. Control and window images with OCR are separate choices. Review the scope and confirm with the system unlock prompt.
4. Send a new request in that Bot's current private chat. Tap the label on the floating bar to move it. Pause to take over, then resume and send a new request. Stop at any time on the phone or the Web.

Access lasts up to ten minutes. Locking the screen, disconnecting, switching chats or disabling the service ends it. Text and images may reach the Bot's model provider. Text can appear in chat history. Avoid sensitive apps and take over for sign-in, verification codes, payments and system prompts. Window capture and local OCR require Android 14 or later. **Test a private display** checks a Godbot-owned window and Android launch rules. Other apps still run in the foreground.

## Remote access

Open **Remote Access** in the drawer or on the welcome screen. Enable access on the target computer first. A computer with [unattended access][remote] enabled can accept sessions from devices on the same relay account without asking each time. Enable it only for trusted devices. A standalone [Godbot Computer Host][computer] can also share a pairing invitation.

- **View desktop** starts in view-only mode. Choose **Request control** for keyboard and pointer input. Use two fingers to scroll, **Keyboard** for shortcuts, and **Display settings** to zoom or switch displays.
- **Open terminal** uses a separate shell permission and works on headless Linux. Check the target account before connecting.

Switching the app to the background ends the remote desktop or terminal session. Your Bots keep running on the computer.

## Work history

Go to **Bot details → Work history** to find past results by item ID, title or a phrase in the report. Tap a match to open the current card. Search uses your paired host’s board, independently of automatic memory. Update the host if this view is unavailable.

## Memory

Open **Bot details → Memory** on a paired computer with memory upkeep support. The host defaults to **Godbot only** unless a mode was explicitly saved. When you create or duplicate a Bot with an Agent that cannot disable native memory, confirm **Automatic selection** to continue. That Agent may use local memory during shared work. For an existing Bot, choose **Automatic selection** or **Inherit local memory** in its settings. **Memory upkeep** checks personal notes on save and daily when idle. Model checks can consume tokens. Use **Tidy now** to run a review and **Change history** to see a correction or undo a change on the computer.

## Session and device diagnostics

Open **Chat tools → Diagnostics** in a private chat. Search the current Godbot session ID or paste another one. Searches inside a mobile workbench stay in that workbench. For cross-computer lookup, send the ID to a Bot in a computer team chat or use **Settings → Feedback** on the Web. The execution computer holds the mobile workbench history.

Choose **Run phone checks** to see the app version, background service, notification permission and recent connection changes. **Share for 10 minutes** lets the connected computer's owner and this mobile workbench request a device report without screen access, chat text or raw logs. Stop sharing at any time. Disconnecting ends the share. If you cannot connect, open **Diagnostics** on the mobile workbench home screen to copy an offline report.

## Connection and updates

<details>
<summary><strong>Connection, reconnects, and device access</strong></summary>

Both devices make outbound WebSocket connections to the relay. The [Godbot link](../src/link/noise.ts) uses Noise IK for end-to-end encryption between paired devices. Model requests still go to the providers configured on your computer.

- Enable **Settings → Keep connected in background** for automatic workbench reconnection. If Android stops the foreground service, check **Battery optimization** and **Auto-start and lock**. QR-paired devices can receive encrypted push notifications when both the app and relay have Firebase configured.
- To remove a device from your account, open **Relay account** and choose **Revoke**. Manage QR-paired phones in **Settings → Phone** on the computer.

</details>

<details>
<summary><strong>Update the app or the connected computer</strong></summary>

- **Android** — Open **Settings → About Godbot → Check for app updates**. The app checks the APK size and SHA-256 against the relay’s manifest before opening the installer. For a manual download, put the APK and its matching checksum in one directory and run `sha256sum -c godbot-<version>.apk.sha256` with the actual version. Switching from a differently signed test build requires uninstalling it first, which clears local settings and pairings.
- **Computer** — If prompted about compatibility, update Godbot on the computer and reconnect. On a supported workbench, select **Update & restart → Check for updates** on the computer card at the bottom of the drawer. Once the signed download is verified, choose **Restart now to update**, check the computer name, and unlock your phone. You can also restart an idle managed service without upgrading. Older service managers may need one local `godbot restart` after upgrading.

</details>

## Build from source

The app uses React Native, Expo, and TypeScript. Install Node.js 24, JDK 17, and Android SDK platform 36. Set `ANDROID_HOME` to your SDK path, then run these commands from the repository root with an emulator or Android device connected.

```sh
cd app
npm ci
npm run check:godbot
npm run android
```

See the [development guide](docs/development.md) for demo builds, testing, signing, and shared sources. [Report a problem][issues] with the Android, app, and workbench versions. Omit pairing links and credentials.

## License and credits

Godbot for Android is based on the DS Bot phone app and licensed under [Apache 2.0](LICENSE). See [NOTICE](NOTICE) for attribution and third-party licenses. [DSH Go](https://github.com/ccch1mneyyy/dsh-Go) was a reference for the original documentation.

[releases]: https://github.com/renjiegod/godbot/releases
[apk]: https://123.57.160.164/download/latest
[workbench]: ../README.md#quick-start
[remote]: ../docs/go-rewrite/computer-cluster.md#request-a-terminal-or-desktop-from-a-workbench
[computer]: ../computer-host/
[issues]: https://github.com/renjiegod/godbot/issues
