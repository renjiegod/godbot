# Operating a self-hosted relay

[Quick start](../README.md) · [简体中文](self-hosting.zh-CN.md) · [Protocol](protocol.md)

## Network boundary

Use a dedicated hostname and TLS. The [Caddy example](../deploy/Caddyfile) forwards only the following routes. A proxy you already run can follow the same policy. Keep the original path, query, Host and Origin, allow WebSocket upgrades on the link route and set a read timeout longer than the heartbeat interval. Send the actual client address as the last `X-Forwarded-For` entry and the actual scheme as `X-Forwarded-Proto`. Overwrite untrusted values at the edge. If a CDN sits in front, configure the edge to trust only its documented addresses.

| Public path | Purpose |
| --- | --- |
| `/v1/link` | WebSocket link for computers and phones |
| `/v1/account/*` | Registration, login, OAuth callback, device enrollment and revocation |
| `/v1/transfers/*` | Encrypted file deliveries and receipts |
| `/healthz` | Exact GET path, without a query string |
| `/v1/turn/credentials` | Optional TURN credentials for enrolled computers |
| `/.well-known/assetlinks.json`, `/app/latest.json`, `/host/latest.json`, `/download/*` | Optional Android app links, signed host manifest and update distribution |

Reject every other path. The relay handles account and connection metadata. Restrict access to logs and backups. Anyone who can reach the public registration endpoint can create a relay account. For a closed installation, place both clients and the proxy on a private network or apply network access controls. A relay account is local to that installation. Changing the server address does not transfer a previous account.

## Settings and storage

The examples share [one service definition](../deploy/relay.yaml). The image runs as UID/GID 65532. Only `/tmp` and the data volume need writes. The Compose project name is `godbot-relay`. Keep it stable to reuse volumes, or set a unique `-p NAME` on every command for multiple installations. To switch configurations on the same machine, stop the first with its original Compose file before starting the other. Leave its volumes in place.

| Setting | Behavior |
| --- | --- |
| `GODBOT_RELAY_HOST`, `GODBOT_RELAY_PORT` | Binary defaults to all interfaces on 8787. Bind to loopback on a shared network. |
| `GODBOT_RELAY_DATA` | Compose stores accounts and device metadata in `/data/relay.db` and ciphertext in `/data/relay.db.transfers/`. The bare binary uses temporary storage when unset. |
| `GODBOT_RELAY_TRUST_PROXY` | Enabled in Compose. Enable manually only when every client reaches the relay through a trusted proxy. |
| `GODBOT_RELAY_METRICS` | Off in Compose. Set to 0 to disable the binary’s default Prometheus endpoint. |
| `GODBOT_RELAY_DEVICE_TTL_DAYS` | Compose expires inactive link devices after 180 days. The bare binary sets no device expiry. File retention is separate and defaults to seven days. |
| `GODBOT_RELAY_MAX_SOCKETS`, `GODBOT_RELAY_MAX_LINKS` | Default limits of 1,024 each. |
| `GODBOT_RELAY_MAX_SOCKETS_PER_ADDRESS`, `GODBOT_RELAY_MAX_NEW_DEVICES_PER_HOUR`, `GODBOT_RELAY_MAX_BYTES_PER_HOUR` | Defaults of 256 connections, 20 new link devices and 536870912 bytes per client address. Plan for clients sharing a NAT. |

To back up, stop the relay and snapshot the **entire** data volume, including any SQLite sidecar files and the adjacent transfer directory, at the same point in time. Use encrypted storage with restricted access. Preserve the Caddy data volume separately to retain certificates and private keys. For a restore drill, create an isolated project, populate a fresh volume from the snapshot with UID/GID 65532, then start the relay. Verify a login, a pending file download and a new message before switching clients. Keep the original volume for rollback. Avoid `down -v` on a persistent installation.

## Optional services

- Keep the admin page disabled unless needed. The local `godbot-relay admin-token` command generates a credential. Store it in a password manager, supply only its SHA-256 through `GODBOT_RELAY_ADMIN_TOKEN_SHA256` and expose the admin UI through a separate restricted HTTPS listener. Never commit environment files, account data, keys or tokens.
- GitHub OAuth needs `GODBOT_RELAY_GITHUB_CLIENT_ID`, `GODBOT_RELAY_GITHUB_CLIENT_SECRET` and `GODBOT_RELAY_GITHUB_CALLBACK_URL`. Register the HTTPS callback on this relay at `/v1/account/github/callback`. Mount a private service account file for `GODBOT_RELAY_FCM_CREDENTIALS` to enable push. For a separate TURN service, point `GODBOT_RELAY_TURN_CONFIG` at a mode 0600 JSON file with a list of `urls`, a shared `secret` and a `hosts` map of host IDs to SHA-256 hex digests of enrollment tokens. See [the protocol](protocol.md) for the credential endpoint.
- Fresh relays do not provide an APK. The download and update routes return 404 without a manifest. Install from the [release list](https://github.com/renjiegod/godbot/releases). For your own distribution, mount a dedicated directory read-only and set `GODBOT_RELAY_APP_DIR`. Only put public files there. Use `godbot-relay app publish --help` on the publishing machine and review the package signature and manifest. App Links also need `GODBOT_RELAY_APP_PACKAGE` and `GODBOT_RELAY_APP_CERT_SHA256`.

## Troubleshooting

If the certificate fails, check the A and AAAA records, inbound ports and Caddy logs. For a failed sign-in check the HTTPS scheme and proxy headers. For a missing computer check the server URL, account, device authorization and Bot visibility on both computers. For dropped connections check proxy upgrades and timeouts. Replacing the relay interrupts connections temporarily. To upgrade, back up first, select a reviewed revision, then rebuild with the same Compose project and file. Check health and send a test message.
