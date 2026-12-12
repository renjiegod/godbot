# Remote workbenches and cluster workers

Use **Remote Access** to open another workbench, use its terminal and desktop, or dispatch tasks to workers. Each host connects outward to the Godbot relay.

## Connect devices on one account

Select the **Account** icon at the bottom of the Web sidebar and enter your relay address in **Relay account**. Create a username and password or select **Sign in with GitHub** when the relay offers it. Complete GitHub authorization in your browser, then return to Godbot. GitHub verifies your identity and the relay signs your device membership. Workbench and remote session traffic is encrypted between devices.

Use the same relay address and account on your other devices. Connected Godbot hosts appear under **Remote Access → Workbenches**. On a computer, choose **Open workbench** to switch the main screen to that device’s team, conversations, and work board. The screen shows the active device’s name. Use **Switch workbench** to choose another workbench, **This device** to return to your local workspace, or **Manage remote access** to open the device list and access settings. Open **Relay account → Manage devices** to rename a device or remove it from your account.

## Request a terminal or desktop from a workbench

On the target workbench, sign in to the relay and select **Remote Access → Terminal & desktop on this device → Enable unattended access**. In the Web workbench on another device signed in to the same account, open the target and choose **Terminal & desktop**, then **Open terminal** or **View desktop**. The target can accept these connections while unattended. The setting is tied to the relay account that enabled it. Existing hosts that require individual approval can switch to unattended access in the target's local panel.

On an unlocked Apple silicon Mac running macOS 14.2 or later, give Godbot Screen Recording permission in System Settings to share the primary display. The target workbench shows a shortcut to the permission pane. **View desktop** starts a view-only session. To operate it, enable Accessibility for Godbot and select **Request control** on the viewer. The target owner can use **Revoke control** to return the session to view-only, **Disconnect** to end it, or **Turn off unattended access** to close all sessions. Removing a device from the relay account ends that device's access. Locking the Mac, switching to a different primary display, or stopping the Go service also ends the desktop session.

## Connect to a standalone device

Open **Remote Workbench → Standalone devices** to select a standalone Computer Host. A graphical Computer Host can provide desktop viewing and input according to its capabilities and the owner's approval. To run a standalone headless Computer Host on Linux or WSL, run this from the same Linux user account as Godbot, using its workspace directory and relay.

```sh
godbot computer serve --headless --home "${GODBOT_HOME:-$HOME/.godbot}/computer-host" --relay wss://relay.example.org/v1/link
```

On a standalone headless Computer Host, the target owner can use `godbot computer sessions --home DIR` and `godbot computer approve --home DIR SESSION_ID` to approve a request.

## Manage existing workbench invitations

Previously invited workbenches are listed under **Workbenches added by invitation**. On the target, open **Access granted by invitation** and remove an incoming workbench to revoke its invitation. Sign in to the same relay account on both hosts to use unattended terminal and desktop sessions.

Standalone device invitations come from Computer Host. Open **Remote Workbench → Standalone devices** and use the add button to accept one.

## Run tasks on workers

Keep the board's writable Godbot host running. In **Remote Workbench → Worker cluster → Workers**, enter your relay URL and create a worker invitation. On the worker, run the following command and paste the invitation at the prompt.

```sh
godbot cluster join --name build-linux
```

On the board's host, select the paired worker, enter the allowed capability names and save its grant. For an initial check, grant `system.info`. On the worker run `godbot cluster run`. On the coordinator, open **Dispatch** to select a capability and queue work. Choose **Dispatch to worker** on a board card to preselect that card, or use the cluster panel to create a card with a title and acceptance criteria. **Any eligible worker** lets an available worker claim the job. Select a worker to run the job on that host.

Each worker runs one job at a time. For a build or test, the worker owner configures the executable, arguments, working directory and timeout in a local profiles file. The coordinator queues the capability name. Give a repository-specific capability its own name so multiple workers advertise it only when their checkouts are suitable. For reproducible builds, point the profile at a clean worktree for the intended commit.

```json
{
  "project.test": {
    "argv": ["/usr/local/go/bin/go", "test", "./..."],
    "workdir": "/work/project",
    "timeoutSeconds": 600,
    "gitSource": true
  },
  "project.report": {
    "argv": ["/work/project/scripts/report"],
    "workdir": "/work/project",
    "artifacts": ["reports/result.json"]
  }
}
```

Use absolute paths from the worker. Run `godbot cluster run --profiles /path/to/profiles.json` and grant the chosen names on the coordinator. A foreground worker stops when its process exits. To run it as part of the node's writable Godbot host, start that host with `godbot serve --writable --cluster-worker-profiles /path/to/profiles.json`. This form can also expose a local Bot profile such as `{"draft.review":{"botId":"LOCAL_BOT_ID","timeoutSeconds":600}}` for text work with that Bot's configured model. Both modes use the pairing in the same Godbot home. `godbot cluster status` displays that identity and enrollment.

## Results and interruption

The coordinator keeps the board, worker grants, attempts and receipts in its own workspace. Progress and the worker's result appear on the card. The board owner can follow attempts and download returned files in **Worker cluster → Jobs**. A profile can declare up to eight files and return up to 48 KiB of bytes in total. The worker also reports size and SHA-256 for larger declared files within its per-file limit. Compare the digest when collecting a larger file directly from the worker.

Closing the browser leaves the work running. After receiving authorization to start, a worker can finish its bounded local action during a transient outage, then replay its receipt when the relay is available. If a worker process dies during execution, check its workspace and any external effects before issuing another attempt. Cancelling an attempt or revoking a worker prevents the coordinator from accepting its late result. An offline worker learns of revocation when it reconnects.

To run the isolated three-computer smoke test, build the host and relay, then run `node scripts/go-rewrite/smoke-cluster.mjs /path/to/godbot /path/to/godbot-relay`. The test uses three temporary workspaces and its own loopback relay. Add `--browser` to verify the controls in Chromium on desktop and at a narrow width.

To verify account sign-in, account isolation, revocation, and the approved headless terminal, run `node scripts/go-rewrite/smoke-account.mjs /path/to/godbot /path/to/godbot-relay --browser`. Add `--companion` to exercise desktop approval and signaling with the JS Computer Host and a display fixture.
