# Develop Godbot

[中文](#中文) · [Desktop](README.md) · [Android](app/README.md) · [Issues](https://github.com/renjiegod/godbot/issues)

One checkout contains the Go host (`cmd/`, `internal/`), Web workbench (`web/`), Android client (`app/`), the standalone [relay](relay/README.md) (`relay/`), and shared TypeScript and JavaScript (`src/`). Open issues and pull requests here for any component. Keep all affected components, their tests and any shared contract changes in the same pull request. Never attach credentials, pairing links, personal data or signing files.

## From a clean checkout

Use the Go version in [go.mod](go.mod) and Node.js 24. Each npm project owns its lockfile and dependencies. The relay has its own Go module. Run its checks separately from the root package tests. Run the blocks you need from the repository root.

```sh
git clone https://github.com/renjiegod/godbot.git
cd godbot
npm ci
go build -o ./godbot ./cmd/godbot
GODBOT_HOME="$(mktemp -d)" ./godbot serve --writable --listen 127.0.0.1:0 --no-open
```

Open the sign-in link from this temporary host. Stop it with Ctrl+C before continuing.

| Area | Checks from the root |
| --- | --- |
| Desktop | `go vet ./...` and `go test -race ./...` |
| Relay | `cd relay`, then `go vet ./...`, `go test -race ./...` and `staticcheck ./...` |
| Web | `npm --prefix web ci`, `npm --prefix web run build` and `npm --prefix web test` |
| Shared link & Computer Host | `npm run build`, `npm run typecheck`, `npm test` and `node scripts/go-rewrite/link-vectors.mjs --check` |
| Android | `npm --prefix app ci`, `npm --prefix app run check:godbot`, `npm --prefix app run typecheck` and `npm --prefix app test` |

The Android install generates `app/godbot/` for Metro. Edit the original files under `src/`. After editing shared files run `npm --prefix app run sync:godbot` and check both clients. Keep generated Android inputs, native build output and keystores out of Git. Commit the tracked Web (`internal/httpapi/web/`) and mobile link (`src/link/mobile-link.js`) build outputs when they change. See [install and self-update](docs/go-rewrite/update.md) and the [Android development guide](app/docs/development.md).

### Test the relay

Update the [protocol](relay/docs/protocol.md) before changing a shared contract. Keep the workbench, phone, relay and interoperability checks in the same change. From the root after `npm ci`, run the following with Node 24.

```sh
npm --prefix relay/test/interop ci
npm --prefix relay/test/interop test
export GODBOT_RELAY_BIN="$PWD/relay/bin/godbot-relay"
(cd relay/test/interop && GODBOT_LINK_BUNDLE="$PWD/../../../src/link/index.ts" node --test --test-concurrency=1 "godbot/*.test.js")
npm run demo:cross-machine
```

The first suite builds the relay and runs the upstream and frozen Godbot clients. The second uses the current checkout. Override `GODBOT_RELAY_BIN` for compatibility tests. Run `node relay/test/interop/deploy/compose.mjs` with Docker Compose 2.24.4 or newer for HTTPS, WebSocket, storage and route isolation. To load-test the local binary, run `(cd relay && go run ./test/load)`.

### Android on a test device

To run Android locally, use JDK 17 and Android SDK 36, set `ANDROID_HOME` and run `npm --prefix app run android`. For integration tests use an isolated emulator, a test relay, and the release-mode test APK built with the guide. The tests can reset the app on the selected emulator.

```sh
# Set ANDROID_SERIAL and GODBOT_RELAY_BIN to the test emulator and local relay.
node scripts/e2e.mjs --host go --case PHONE-ANDROID --strict
npm --prefix app run e2e:mobile-workbench
```

## Release channels

Use one `vX.Y.Z` tag per Godbot release. Include only the platforms that changed. When both ship, build and verify both from the same commit and publish the draft once. Stable releases update GitHub Latest (`make_latest=true`) while prereleases do not (`make_latest=false`). Preserve existing `android-v*` downloads.

| Component | Source and distribution |
| --- | --- |
| Go host | `vX.Y.Z` with a signed archive for the target OS and CPU. Skips releases without its platform archive. See [install and self-update](docs/go-rewrite/update.md). |
| Android | `vX.Y.Z` with `godbot-X.Y.Z.apk` and its checksum. Installed phones read `/app/latest.json` on their paired relay and ignore releases without an APK. The QR download entry is `/download/latest`. |

Keep the existing Android application ID, signing certificate and increasing versionCode. The first unified release must upgrade over the last stable APK from the previous distribution. No retagging of historical downloads is needed. CI artifacts use a debug key.

## 中文

从 [Godbot](README.zh-CN.md) 仓库克隆一次，就能开发电脑端、[Android](app/README.zh-CN.md) 和[中继](relay/README.zh-CN.md)。在同一仓库提 Issue 和 PR，跨端功能放在同一个 PR 内。上面的命令均从仓库根目录执行。各目录独立安装依赖，开发宿主使用临时 `GODBOT_HOME` 和空闲端口。

- 中继在独立的 `relay/` Go 模块中。先修改[协议](relay/docs/protocol.md)，再同步修改各端实现和互通测试。根目录的 Go 测试不包含该模块，按上方命令分别验证。
- 电脑端代码位于 `cmd/` 和 `internal/`，Web 界面在 `web/`。修改共享模块请改 `src/` 原文件，更新已纳入版本控制的构建产物（`internal/httpapi/web/` 与 `src/link/mobile-link.js`），并运行 `npm --prefix web test`、`npm run typecheck` 和 `npm test`。
- 在根目录运行 `npm --prefix app ci` 会从同一份源码生成 `app/godbot/`。更新源码或切换提交后运行 `npm --prefix app run sync:godbot` 和 `npm --prefix app run check:godbot`。生成目录、密钥、配对链接和本地数据都不提交。
- 本地 Android 开发使用 Node.js 24、JDK 17 和 Android SDK 36。设置 `ANDROID_HOME`，在根目录执行 `npm --prefix app run android`。跨端测试使用独立模拟器、测试中继和临时宿主。脚本可能清空所选模拟器的 App 数据。
- 每个版本共用一条 `vX.Y.Z` 发布记录，只附有改动的平台安装包。双端同发时使用同一提交，验收完成后一次公开。正式稳定版更新 GitHub Latest，预发布版不更新。宿主按平台选择带签名的归档，Android 继续沿用原包名、签名证书和递增的 versionCode，两端检查更新时均跳过不含本平台安装包的版本。手机通过配对中继的 `/app/latest.json` 检查更新，下载二维码使用 `/download/latest`。CI 生成的 APK 使用调试签名。
