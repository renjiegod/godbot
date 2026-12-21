# Godbot relay

[简体中文](README.zh-CN.md) · [Protocol](docs/protocol.md) · [Run two workbenches](../examples/cross-machine/README.md) · [License and origins](NOTICE)

Run your own relay to let workbenches discover one another, exchange Bot messages and pair Android devices. Both endpoints make outbound WebSocket connections. Your machines keep their own tools, workspaces and model credentials. The relay handles accounts and connection metadata, forwards encrypted messages and temporarily stores encrypted file deliveries.

## Start with Docker and Caddy

Point a public DNS name at this server. Make TCP ports 80 and 443 available and install Docker with Compose v2. From the project root, replace the example name and run these commands.

```sh
cd relay/deploy
export GODBOT_DOMAIN=relay.example.com
docker compose up -d --build --wait
curl -fsS "https://$GODBOT_DOMAIN/healthz"
```

Expect `ok`. On first start, Caddy may need a minute to get a certificate. Check `docker compose logs caddy` if HTTPS fails. Keep the domain set for subsequent Compose commands. Only the proxy publishes ports. This configuration allows relay account registration. Restrict access to your intended users at the network boundary if the relay is for a private team.

## Use your existing proxy

From `relay/deploy`, run the following instead. Only the relay starts and its port is bound to loopback.

```sh
docker compose -f compose.local.yaml up -d --build --wait
curl -fsS http://127.0.0.1:8787/healthz
```

On the same server, terminate HTTPS and forward the paths in [Caddyfile](deploy/Caddyfile) to `127.0.0.1:8787` without rewriting them. Allow WebSocket upgrades on `/v1/link` and long-lived connections. Replace incoming `X-Forwarded-For` and `X-Forwarded-Proto` with the client address and original scheme. The Compose service trusts these headers. Keep the upstream private and restrict access from other local processes on shared hosts. Keep `/admin`, `/admin/*` and `/metrics` off the public listener. See the [operator guide](docs/self-hosting.md) for backups, optional services and troubleshooting.

## Connect your devices

1. Open **Account → Relay account** on the first workbench, enter `wss://relay.example.com/v1/link` with your domain and register an account. Give this computer a recognizable name.
2. On the second workbench use the same URL and sign in to that account. Create a visible Bot with its own working folder. In a direct chat on the first computer, type `@` and choose the other computer’s Bot. [Try the sample task](../examples/cross-machine/README.md).
3. To connect Android, install the app from [Godbot releases](https://github.com/renjiegod/godbot/releases). In **Settings → Phone**, set the same relay URL and scan a fresh pairing code. Accounts and pairings from a different relay do not migrate automatically.

## Run locally from source

Use Go 1.26.2 or a newer compatible toolchain. From the repository root run the following for an isolated, temporary relay.

```sh
cd relay
go build -o bin/godbot-relay ./cmd/godbot-relay
GODBOT_RELAY_HOST=127.0.0.1 GODBOT_RELAY_METRICS=0 ./bin/godbot-relay
```

The local endpoint is `ws://127.0.0.1:8787/v1/link`. When running the binary directly, set `GODBOT_RELAY_DATA` to a writable SQLite file for persistent accounts. Without it, stopping the process clears the data. For the two-workbench smoke test run `npm ci` then `npm run demo:cross-machine` from the project root. See [development and test commands](../CONTRIBUTING.md).
