# Install, service and self-update (P7)

## Stable Go source on main

Build from a commit that includes the latest stable Go source. Before publishing a
stable release, merge the qualified commit into `main` through a reviewed PR with
passing checks. Preserve its ancestry with a merge commit. If an integration changes
the release contents, qualify the new source before tagging it.

From a full clone, run the first check before promotion and the second during public
readback. Use the full commit ID from the verified candidate and its stable tag.

```sh
scripts/go-rewrite/check-release-source.sh "$QUALIFIED_SHA"
scripts/go-rewrite/check-release-source.sh "$QUALIFIED_SHA" "$STABLE_TAG"
```

Stop if either check fails. The check reads the public branch and tag, so a stale
local tracking branch cannot stand in for the published source. Later commits on
`main` are fine as long as they still contain the qualified commit.

## Release assets

`scripts/go-rewrite/package-host.sh VERSION OUT_DIR KEY` builds the four platform archives
`godbot-<version>-<os>-<arch>.tar.gz` (darwin and linux, arm64 and amd64). Each archive holds
`godbot`, `LICENSE` and `THIRD_PARTY_NOTICES`. The script writes `SHA256SUMS` over the archives
and `SHA256SUMS.sig`, an ed25519 signature of that file, and copies `install.sh`. The standalone
host and the Android client publish to `renjiegod/godbot`. Stable `vX.Y.Z` releases update
GitHub Latest (`make_latest=true`) while prereleases do not (`make_latest=false`). The Go
installer and updater select the newest signed Go archive for the current OS and CPU from the
static manifest or release list.

The [Android client](../../app/README.md) and desktop use one `vX.Y.Z` release.
A desktop-only release leaves the previous APK and relay manifest in place.
An Android-only release has no host archive. A joint release carries both
packages, verified at one source commit. The host ignores releases without
its exact platform archive, signed sums and signature. Historical `android-v*`
links remain valid. Paired phones read `/app/latest.json` from their relay,
compare versionCode and verify APK size and SHA-256. The QR link uses `/download/latest`.
If the first 30 releases are all for other platforms, the host checks subsequent
pages for an applicable signed archive.

Earlier Go hosts can update through the final signed release in `renjiegod/godbot-host-releases`.
That update moves them to the new feed. The previous channel also holds the earlier Go downloads.

The publisher key is a base64 ed25519 seed made by `go run ./internal/update/signtool keygen FILE`.
The script builds its public key into each binary as
`-X github.com/renjiegod/godbot/internal/update.publisherKeys=<base64>`; several keys may be
listed, separated by commas, to rotate keys. A build without a key refuses every update. The
release key belongs on the release machine next to the macOS signing identity, never in the
repository.

On the macOS release machine, set `GODBOT_MACOS_SIGN_IDENTITY` to the pinned Godbot
code-signing identity before packaging. The packager signs each macOS executable and its
`Godbot.app` from the same build, and verifies the certificate before creating the archives.
Both forms are covered by the publisher signature. Without this setting the packager can
still produce isolated test candidates.

Install [rcodesign 0.29.0](https://github.com/indygreg/apple-platform-rs/releases/tag/apple-codesign%2F0.29.0)
on the release machine and verify its archive against the published SHA-256. The packager
finds `rcodesign` on `PATH` or at `GODBOT_MACOS_RCODESIGN`. Set `GODBOT_MACOS_SIGN_P12`
to the encrypted CLI signing bundle and `GODBOT_MACOS_SIGN_P12_PASSWORD_FILE` to a private
release secret file containing its password. `rcodesign` reads both files directly.
Apple's `codesign` verifies the resulting binaries and extracts the public certificates
for the fingerprint checks. The [Computer Host companion](./macos-computer-bundle.md)
uses separate signing files for its Apple identity.

### Package verification

Run `node scripts/go-rewrite/host-artifact.mjs create --dir DIST --version VERSION --publisher-key PUBLIC_KEY_FILE`
from the same clean commit used for `package-host.sh`. `PUBLIC_KEY_FILE` contains the trusted publisher's
base64 Ed25519 **public** key. The output `candidate.json` records the commit, version, embedded Web digest,
publisher fingerprint, and the size and SHA-256 of the seven package assets and each executable. Run
`node scripts/go-rewrite/host-artifact.mjs verify --dir DIST --publisher-key PUBLIC_KEY_FILE` to recheck
all archives against the signed sums and check the four executable headers. Keep the resulting manifest
digest with the build record to attest the exact installer and manifest in later steps.
For a release on macOS pass `--require-macos-signature` to check the signatures, program
identifier and pinned certificate in both Darwin archives. Where present, the verifier
also checks the complete app seal and compares the two executables after removing the
signatures in temporary copies.

Pass `--host go --artifact DIST/candidate.json --go-publisher-key PUBLIC_KEY_FILE` to `scripts/e2e.mjs`
in the candidate commit. The runner verifies the four archives and starts the packaged executable for
its own platform. The test report records the archive, executable and manifest digests and each start
reads back the version, build ID and Web shell digest from the running host. The UPDATE fault scenario
uses a separate same-commit build with a temporary publisher key and records that build's own digest
on its attempt. Apple code-signing and user-service checks are separate release steps.

## Install

`scripts/go-rewrite/install.sh` on `main` is the public entry point. It downloads a platform
helper from the versioned bootstrap release and checks its SHA-256 against the digest in the
script. The helper uses the same publisher keys and verification code as the Go updater.
It verifies `SHA256SUMS.sig` and the platform archive before it executes Godbot to check the
version. It publishes the executable atomically at `~/.local/bin/godbot` or `GODBOT_BIN_DIR`.

`GODBOT_VERSION` selects an exact release. The helper can look up an earlier tag in the
archived Go channel. The default is the newest stable Go release for the current platform.
For older versions that predate `godbot open` or Linux background startup, set
`GODBOT_NO_SERVICE=1` for a CLI-only install and consult that version's service guide.

The installer configures PATH for supported shells and starts the managed host.
On a fresh Linux install, Godbot runs its own background supervisor, which works without
systemd. On macOS the installer uses a LaunchAgent.
It checks that the worker was built from the expected source and has answered its loopback
readiness probe. It opens the workbench in a desktop terminal or prints the address and SSH
instructions in a remote session. `GODBOT_NO_OPEN=1` skips the browser and
`GODBOT_NO_SERVICE=1` installs only the CLI. Rerunning resumes an interrupted first setup or
reports the existing install and service state. Use `godbot upgrade` to change versions.

Current signed macOS archives include `Godbot.app`. The installer uses the verified
CLI's `godbot update install-app` command to install the app from the exact same
release into `~/Applications`. A custom `GODBOT_BIN_DIR` places the app alongside
the CLI. The CLI path is a symbolic link to the signed app executable after installation,
and the service continues to use the same stable command path. Updates and rollback
switch complete signed apps. The workspace and workbench pairings stay in `GODBOT_HOME`.
After the first upgrade with an old updater, run `godbot update install-app` and
`godbot restart` if the service is running. This switches the running host to the app
before you use its permission controls.

To prepare a new bootstrap release, run
`scripts/go-rewrite/package-install-bootstrap.sh PUBLIC_KEY_FILE OUT_DIR` with the Go toolchain
in `go.mod`. Publish the four verified helper files under a new versioned bootstrap release
and put its tag and hashes in `install.sh`. Publish and read back the helper files and the
compatible stable host release before pointing the public installer and Quick Start at them.

## Service

Use `godbot start`, `godbot status`, `godbot stop`, and `godbot restart` for everyday
service control. On Linux, `godbot start` starts Godbot's managed supervisor in the background.
It can keep running after you close the terminal or SSH session, subject to the host's logout
policy. Run `godbot start` again after a reboot or configure your own startup manager.
On macOS and on Linux hosts with an existing Godbot systemd unit, the commands use the installed
service definition. `godbot stop` keeps the configuration for the next start.

`godbot service install|print [--managed] [--listen 127.0.0.1:3090] [--bin PATH]` installs or
prints a definition for the OS service manager.

- macOS: the launchd agent `~/Library/LaunchAgents/io.github.renjiegod.godbot.plist`, in
  `gui/<uid>`.
- Linux: an optional systemd user unit at `~/.config/systemd/user/io.github.renjiegod.godbot.service`.

`godbot service uninstall` stops the service and removes its startup configuration.

The service listens at `127.0.0.1:3090` by default. Run `godbot open` as the service user
to sign in. For SSH, forward the same loopback port on your browser machine,
then run `godbot open --print-url` on the host and open the link through the tunnel. Each link
expires in two minutes and can be used once. Pass the service's `GODBOT_HOME` if you use a
custom data directory.

For diagnostics, check `$GODBOT_HOME/logs/service.log` (by default `~/.godbot/logs/service.log`).
For a Linux systemd unit, run `journalctl --user -u io.github.renjiegod.godbot.service -n 50`.
The service receives the allowed environment variables, including `GODBOT_HOME`, `HOME`,
`PATH`, `LANG`/`LC_*`, `TMPDIR`, `SHELL`, `USER`, `LOGNAME`, and `TERM`.

`godbot service install --managed` selects a writable worker supervised from the installed
binary's fixed path. The supervisor retains ownership of the service while its worker restarts.
`godbot service print --managed` renders the definition for inspection. To run the managed host
in the foreground, including under a process manager of your choice, use
`godbot service supervise --listen 127.0.0.1:3090` with the desired `GODBOT_HOME`.

## Update

Run `godbot upgrade` to manually install the newest verified release in your
current channel. The command restarts the service if it is running. Set
`GODBOT_HOME` to the service's data directory when you use a custom location.

`godbot update check|apply [--version V]|rollback|status [--bin PATH] [--prerelease]`:

1. By default, the updater first reads the signed static host release manifest at
   `/host/latest.json` (`GODBOT_UPDATE_MANIFEST_URL`, or disabled with `off`) using `ETag` /
   `If-None-Match` (`304 Not Modified`) and verifies its embedded Ed25519-signed `SHA256SUMS`
   locally before downloading the archive directly from `github.com/.../releases/download/...`.
   This uses zero `api.github.com` requests. Explicit versions (`GODBOT_VERSION`, `apply --version`,
   `install-app`) also resolve `releases/download/v<V>/SHA256SUMS(.sig)` directly. When the static
   manifest is unavailable (or disabled), the updater falls back to
   `<API>/repos/renjiegod/godbot/releases?per_page=30` with `ETag` disk caching (`versions/feed-cache.json`)
   and optional `GH_TOKEN`/`GITHUB_TOKEN` (CLI/installer only). It skips drafts and releases without
   this platform's archive, `SHA256SUMS` and `SHA256SUMS.sig`. Prereleases count only when the running
   version is one, or with `--prerelease`.
2. `SHA256SUMS` must carry a valid signature from a built-in key. The archive must match the
   SHA-256 that file lists, and the GitHub `digest` and asset size when the API states them.
3. The archive's single regular file `godbot` goes to `$GODBOT_HOME/versions/<v>/godbot`. It must
   report `godbot <v>`.
4. Activation keeps the binary it replaces as `versions/<old>/godbot`. It copies the new one over
   the fixed path (the running executable, or `--bin`) with one rename, so the path and the macOS
   permissions recorded for it stay the same, and records `versions/state.json`.
5. `rollback` activates the version the last activation replaced.

Background update checks default to a 30-minute interval with `±10%` jitter and a short startup
delay. All GitHub API callers in the host (`internal/update`, `internal/schedule`, `internal/team`)
share a persistent rate-limit coordinator (`$GODBOT_HOME/github-rate-limits.json`): low-water
responses (`X-RateLimit-Remaining <= 10`) defer background checks past `X-RateLimit-Reset`;
`403`/`429` responses enforce hard silence until `X-RateLimit-Reset + jitter`, `Retry-After + jitter`,
or exponential backoff (`2m -> 5m -> 15m -> 30m -> 60m`) while preserving any already-verified `ready`
release for activation and restart. When the GitHub Connector is connected, GitHub Events polling
reuses its bearer token (5,000 req/hr and official `304` exemption).

Exit codes: 0 done, 1 refused or nothing newer, 2 usage or I/O error. A refused release never
touches the fixed path. After `apply` or `rollback`, `godbot service restart` starts the new
binary. Activation seals a pending receipt before the executable rename. If the process stops
between the rename and the final receipt, the fixed executable's digest preserves the actual
installed and previous versions. The version lock serializes staging, activation and rollback.

### Running host

On `serve --writable`, the team update endpoints expose the installed version, available archive,
release notes, verification phase and idle reasons. Update mode lives in the `update-settings`
home document. `auto` checks and stages new
versions and activates them after two idle minutes. `notify` stages and waits for a click. `off`
waits for an explicit check and install. Reading status uses local state. A fresh check wakes the
network worker. Only a trusted publisher's verified executable can pass the final activation
check. A build with no embedded publisher key can save a preference and reports checks disabled.

The host counts active turns, background work and native terminal claims. Turn activity and
terminal handback start a new idle interval. The final decision holds the same locks used to
admit turns and open terminals. Downloading and signature verification occur before activation.
Once a verified update is ready, the owner can restart a managed host from the sidebar or About
Godbot. Restarting immediately skips the idle interval. During active work, the owner can
schedule a restart or confirm an interruption, which also closes any open native terminals.
A managed activation atomically closes turn, terminal, scheduler and request admission. The
worker then releases its listeners and home lock before returning a restart request to the
supervisor. The new worker confirms readiness by answering its loopback HTTP session probe and
sending its version over the supervisor's private readiness pipe. The startup receipt is
cleared only after this check. After two failed unconfirmed starts, the supervisor restores the
previous executable and records the failed version so it cannot be selected automatically again.
For an unmanaged writable host, the served build remains unchanged until an explicit restart.

macOS checks the identity of the supervisor as well as its workers for Screen Recording
and Accessibility. The supervisor holds a shared lock on its original app directory.
An update keeps that signed bundle in a private directory beside the installed app until
the supervisor exits. The next launch also checks for retained bundles after an abnormal exit.
If an older updater already removed the running supervisor's bundle, wait for active tasks
to finish and run `godbot restart` in Terminal on that Mac. A worker restart from the
workbench keeps the same supervisor. Run `godbot open` to sign in again.

An Android phone connected to the team negotiates `host-maintenance-v1` in `hello`.
On `update-check`, `restart.boot` identifies the running worker and `restart.work` lists
active work. To activate the verified update the phone sends `update-restart` with that
boot, the confirmed candidate version, mode `now`, and its interruption decision.
To relaunch the current version it sends `host-restart` with the boot and `confirm: true`.
This action requires an idle host and a supervisor that advertises same-version restarts.
After updating a service from an older supervisor, running `godbot restart` on the computer
enables that capability. On reconnect the phone reads the new boot and running version.

`node scripts/e2e.mjs --host go --case UPDATE --strict` exercises the unmanaged and managed paths
using a temporary Ed25519 publisher and a loopback feed. It verifies persisted modes, signature
rejection, the idle interval, exact activated bytes, explicit restart and manual rollback,
managed HTTP-confirmed restart, immediate restart with active-turn recovery, and automatic
rollback after two failed starts. The browser
reads the same saved conversation after upgrade and rollback.

## Smoke test

Build both fixture versions with the same test publisher key. Build the bootstrap helpers
with that key's public half and serve them alongside the packages.

```sh
sh scripts/go-rewrite/package-install-bootstrap.sh TEST_PUBLISHER_PUBLIC_KEY BOOTSTRAP_DIR
python3 -I scripts/go-rewrite/fake-release-feed.py PORT --bootstrap BOOTSTRAP_DIR DIST_FROM DIST_TO
```

Paths under `/bad/` serve releases with an invalid signature. The smoke runner pins the
fixture bootstrap and uses a fresh `HOME` and a temporary loopback port to verify install,
start, signature refusal, upgrade and rollback.

```sh
sh scripts/go-rewrite/smoke-install-update.sh API BOOTSTRAP_DIR FROM TO BAD_API
arch -x86_64 /bin/sh scripts/go-rewrite/smoke-install-update.sh API BOOTSTRAP_DIR FROM TO BAD_API
docker run --rm --platform linux/arm64 -v "$PWD/scripts/go-rewrite:/smoke:ro" \
  -v "$BOOTSTRAP_DIR:/bootstrap:ro" alpine:3.22 \
  sh /smoke/smoke-install-update.sh http://host.docker.internal:PORT /bootstrap FROM TO BAD_API
docker run --rm --platform linux/amd64 -v "$PWD/scripts/go-rewrite:/smoke:ro" \
  -v "$BOOTSTRAP_DIR:/bootstrap:ro" alpine:3.22 \
  sh /smoke/smoke-install-update.sh http://host.docker.internal:PORT /bootstrap FROM TO BAD_API
```

Use `sh scripts/go-rewrite/systemd-smoke/run.sh API BOOTSTRAP_DIR` for a real systemd
user service in an isolated Linux container. This runner expects fixture releases
`1.0.0-smoke.1` and `1.0.0-smoke.2`.

## Move an existing macOS vault to local storage

Older macOS installations stored the credential vault master key in the macOS login Keychain.
Current builds store it in a private file (`0600`) inside a private directory beside `vault.json`
so managed restarts and app updates do not trigger repeated Keychain prompts.

To move an existing Keychain master key to local storage, stop the service and run:

```sh
godbot migrate vault-key --home "${GODBOT_HOME:-$HOME/.godbot}"
```

The command verifies the key against the existing vault before writing the local key file.
