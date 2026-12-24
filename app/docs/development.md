# Godbot for Android development

[Install and pair](../README.md) · [简体中文](../README.zh-CN.md)

## Build from source

Clone [Godbot](../../README.md) once. The Go host and Web sources live at the top level. The Android app lives in `app/` with an independent npm lockfile, version, Expo configuration and [license](../LICENSE). Run the following from the repository root and stay in `app/` for the remaining examples.

Use Node.js 24, JDK 17, and the Android SDK with platform 36. Set `ANDROID_HOME` to the SDK path. Use a development build because Godbot includes a local Expo native module.

```sh
cd app
npm ci
npm run check:godbot
npm run typecheck
npm test
npm run android
```

`npm ci` runs [sync-godbot.mjs](../scripts/sync-godbot.mjs) to generate `app/godbot/` for Metro. Its local `SOURCE.json` records the current commit, dirty state and each file's SHA-256. Edit the originals under [src/](../../src/), then run `npm run sync:godbot` and `npm run check:godbot` after source changes or switching revisions. The checker compares the generated files and manifest against the same checkout. A source ZIP can be used for development. Release builds require a clean Git checkout.

Shared changes under `src/` should include both Web and Android clients and their tests in one PR. Run `npm --prefix app run check:godbot` to confirm the generated files match the checkout.

### Build the test relay

From the repository root, build the independent [relay](../../relay/README.md) and export its path before starting phone tests. An explicit `GODBOT_RELAY_BIN` can point at an older binary for compatibility checks.

```sh
(cd relay && go build -o bin/godbot-relay ./cmd/godbot-relay)
export GODBOT_RELAY_BIN="$PWD/relay/bin/godbot-relay"
```

### Build a release APK

```sh
npx expo prebuild --platform android --clean
(cd android && ./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a)
```

The APK is written to `android/app/build/outputs/apk/release/app-release.apk`. Provide `GODBOT_ANDROID_KEYSTORE`, `GODBOT_ANDROID_KEYSTORE_PASSWORD`, `GODBOT_ANDROID_KEY_ALIAS`, and `GODBOT_ANDROID_KEY_PASSWORD` to use a release key. Local builds default to debug signing and are for testing only: Android installs an update in place only when it is signed with the same key, so every distributed APK is signed with the release certificate pinned in [`release/signing-cert.sha256`](../release/signing-cert.sha256). `node scripts/release-apk.mjs check-signature <apk>` checks an APK against it (needs `ANDROID_HOME` and Java).

Set `EXPO_PUBLIC_GODBOT_DEMO=1` at build time to open the built-in team without pairing. After a demo build, unset the flag and force Metro to regenerate the release bundle with `./gradlew :app:createBundleReleaseJsAndAssets --rerun assembleRelease` from `android/`.

For encrypted Firebase push, set `GODBOT_GOOGLE_SERVICES_JSON` to your project's `google-services.json` before running Expo prebuild and configure the matching service account on the relay. Long-press **Phone app** in **Settings → About Godbot** to trigger a local test of the encrypted notification.

### Tests and CI

The [Android workflow](../../.github/workflows/android.yml) on pull requests and pushes to `main` checks the generated files against the workflow commit, runs type checking and tests, then builds a debug-signed APK with a checksum. The artifact is named `godbot-android-debug-signed`. Only the release machine holds the signing key.

### Releases

1. Merge the app and shared changes to `renjiegod/godbot`. The release tool prepares `app/package.json` and `app/package-lock.json` together. `app.config.js` derives the increasing versionCode.
2. In a clean worktree the release tool runs `node scripts/release-apk.mjs build` from `app/`. It checks the shared source revision, runs tests and builds one signed APK. The draft includes the APK, checksum, gzip copy and `app-metadata.json`.
3. Verify the pinned certificate, the versionCode against GitHub and the relay, and an in-place upgrade over the last public stable APK. The first migration uses the APK from the old repository. Attach `android-verification.json` to that same draft. The host uses `verification.json` for its own results.
4. The tag `vX.Y.Z` points at the exact tested commit. Include signed host archives on the same draft when the desktop also changed. The release tool verifies all selected packages and publishes once. Stable releases update GitHub Latest (`make_latest=true`); prereleases do not (`make_latest=false`) and stay on GitHub.
5. Switch the relay manifest to the verified public APK last. Read back `/app/latest.json` and the `/download/latest` redirect, then verify the downloaded bytes. Desktop-only releases leave this manifest untouched. The upgrade baseline is the newest stable release containing the matching APK, including historical `android-v*` releases. Existing clients use the same relay paths, package ID, signing certificate and versionCode sequence.

Run `npm --prefix .. ci` to install the host test drivers. By default they use the same checkout. `GODBOT_SRC` selects an alternate host for E2E only. The [end-to-end scripts](../e2e/) require `adb` and an Android emulator. Pairing tests accept `GODBOT_E2E_APK` to override the APK path.

| Check | Run |
| --- | --- |
| Pair a standalone host, exercise a real PTY and verify background teardown on a dedicated emulator | `GODBOT_E2E_MACHINE_RELAY=ws://127.0.0.1:18793/v1/link GODBOT_E2E_APK=/path/to/app.apk ANDROID_SERIAL=emulator-5594 npm run e2e:remote` (start a local relay first) |
| Pair and send a message to a test computer | `GODBOT_E2E_PAIRING_URI='godbot://pair?…' npm run e2e:android` |
| Exercise settings and chat against a real Godbot test harness | `GODBOT_E2E_CONTROL=http://127.0.0.1:47781 npm run e2e:pages` |
| Check the upgrade prompt for an outdated computer | `npm run e2e:incompatible` |
| Check the demo UI | `npm run e2e:demo -- /path/to/demo.apk` |
| Test background reconnect and notifications | `GODBOT_RELAY_BIN=/path/to/godbot-relay node e2e/keepalive.mjs /path/to/app.apk` |
| Test APK download, verification, and installation | `GODBOT_E2E_RELAY_BIN=/path/to/godbot-relay node e2e/update.mjs` |

For graphical acceptance, pair the dedicated emulator with a graphical test host
and grant that phone view and control. Run `npm run e2e:remote-desktop` with
`ANDROID_SERIAL`, `GODBOT_E2E_DESKTOP_NAME`, `GODBOT_E2E_DESKTOP_POINT` (the
normalized x,y center of a text field), and `GODBOT_E2E_DESKTOP_RECEIPT` (a file
updated by that field). Set `GODBOT_E2E_DESKTOP_CONTAINER` if the receipt lives
inside your staging container. `GODBOT_E2E_FORCE_TURN=1` checks the selected RTC
candidate pair before exercising input.

For a local pairing test, start a relay and run `npm run e2e:fake-host -- ws://127.0.0.1:<port>/v1/link` to generate a pairing link and receive test messages. Set `GODBOT_E2E_RELAY_PORT` if the script needs to map the emulator's relay port with `adb reverse`. The repository root also provides `node scripts/e2e.mjs --host go --case PHONE-ANDROID` for testing the Android app against the Go workbench and relay.

To test secret cards, use a disposable AVD named `gb902` with the test screen lock PIN `1234` and no personal data. Set `ANDROID_SERIAL` and `GODBOT_RELAY_BIN`, then run `node e2e/secret-cards.mjs`. This clears the test app, pairs it with an isolated Go host, skips a request and verifies that a Web settings change lets Android grant the saved key after device unlock. The script checks the resumed conversation and subsequent reuse.

## Test the mobile workbench

Run `npm run e2e:mobile-workbench -- --account --remote --doctor` with a disposable emulator, a test APK and the loopback relay binary. The diagnostics checks open an offline report before pairing, query and revoke an Android share, then inspect Android history from another computer. Both the Web page and a Codex fixture using the real MCP tools must find the other computer's session from the copied ID alone. Add `--zh` to exercise the Chinese labels.

Run `npm run e2e:mobile-workbench` with `GODBOT_RELAY_BIN` and a disposable emulator in `ANDROID_SERIAL`. This test clears the test app, connects two temporary Go hosts using a local relay, launches the Codex and Claude CLI fixtures, and compares the phone with the execution databases and the desktop teams. It checks the selected avatar on the host, directory search and collapsed sections, app restart, computer selection, offline recovery, scoped phone control and switching to the desktop. It also restarts the execution host, edits an existing mobile Bot in the Web sidebar before the phone reconnects, then checks the original chat and permissions on Android and reads a phone edit back on the computer. It opens that chat on Web, sends a message in a new session, switches to the first session on Android and verifies the follow-up and CLI reply on Web. Both histories must remain separate. Pass `-- --zh` for a Chinese run on API 33 or later. Pass `-- --account` to register both computers and the phone on a disposable loopback relay instead of using QR codes. Evidence stays in the printed temporary directory. Never share pairing links or the temporary service configuration.

The mobile workbench check also opens Bot details from a long press and Chat tools. It checks the conversation ID, history, the personal skill list, host-owned working folder, pinning, hidden Bots in search and changing the Agent on a read-only copy. The test deletes only that copy and verifies the original Bot and the desktop team remain intact. Add `--skill-unlock` only on a disposable Godbot AVD (name starting with `gb` and a number) prepared with the test PIN used by `e2e/pages.mjs`. This verifies both skill changes after separate system unlocks.

Add `--remote` to use the browser on Birch to manage the mobile Bot on Atlas. The invitation case checks an initial denial and the local owner's workspace grant. With `--remote --account` the verified same-account phone is available automatically. Both runs check the remote Agent catalog, Web and Android permission changes, history after a reload, a new session, replies, return navigation, revocation and rejection of the saved URL. The Bot on Birch must stay unchanged.

Point `GODBOT_SRC` at an older checkout such as `v1.1.106` and run `npm run e2e:mobile-workbench -- --legacy` to check the upgrade prompt, disabled creation and continued access to the desktop team.

Pass `-- --grant` in English for the optional phone-only control check. Use a disposable AVD named `gb683` with an optional lowercase suffix, no personal data, the offline Test Notebook below and test screen lock PIN `1234`. Enable Godbot accessibility **after** the driver announces the app reset. The test grants access to that one app, verifies the foreground window and reads the result back from the isolated mobile workbench database.

For the in-chat control path, use a dedicated Pixel 6 AVD named `gb683-*` with the test PIN below and the offline test notebook installed. Run `npm run e2e:mobile-workbench -- --grant` in English. This variant resets the app, enables the Godbot accessibility service on the test emulator, confirms in chat and checks Android foreground, screen text, an input, a tap and the updated screen against the isolated host database. Add `--account` to use account pairing. Keep personal devices and personal data out of this test.

Add `--agent` to `--grant` to run a scripted Codex app-server with a real Android accessibility service. The isolated fixture checks the tool restrictions before receiving a page. It taps a visible notebook control, verifies the new heading and answers an automatic follow-up in the same grant. The regular chat fixture must never see the phone page.

## Test phone control

Use an isolated English Pixel 6 emulator (1080 × 2400, API 32, 35 or 36). The test driver checks the emulator flag and expects the corresponding disposable AVD name `gb666-api32`, `gb666-api35` or `gb666-api36`. It types a fixed test PIN and can put the screen to sleep. Keep personal accounts and data off the AVD.

1. Set `ANDROID_SERIAL` to the disposable emulator. Install the root dependencies with `npm --prefix .. ci`. The optional `GODBOT_SRC` selects another host for compatibility tests. Set `GODBOT_RELAY_BIN` to a local godbot-relay executable. The test starts a temporary Go workspace, Web browser, relay and scripted model.
2. Install the new Godbot APK. On the emulator, configure the test screen lock PIN `1234`, keep the screen on while plugged in, and enable **Godbot phone control** in Accessibility. Do not configure either on a personal device for this test.
3. Build the local offline target with JDK 17 and Android build tools 36.0.0. The generated key only signs the disposable fixture.

```sh
out=$(mktemp -d)
sh e2e/phone-fixture/build.sh "$out"
adb -s "$ANDROID_SERIAL" install --no-incremental -r "$out/fixture.apk"
npm run e2e:phone-control
```

The test matches the active conversation, sets a Web ceiling, grants access on Android and compares Web state. It writes to Test Notebook, rejects a stale control, checks sensitive-field handoff, scrolls, goes back and revokes. On API 35 and 36 it also checks the independent display, reads Chinese and Latin text absent from the accessibility tree, and verifies that a window PNG reaches the test model without appearing in chat history. On API 32 it checks that the image option is unavailable and that OCR is refused. Screenshots under `e2e/artifacts/` are local test evidence.

- `npm run e2e:phone-control -- --view-only` checks the reduced tool list, OCR refusal, and that restarting the test relay does not restore a grant.
- `npm run e2e:phone-control -- --stop-on-phone` verifies the native Stop button.
- `npm run e2e:phone-control -- --lock` verifies lock-screen revocation. Run this case last.

The display diagnostic creates a private non-mirroring surface, checks two pixel states and focus, and releases it. It reports the input path, number of windows visible to the service and the result of Android's launch check for selected packages. A successful local view click does not establish cross-app input isolation.
