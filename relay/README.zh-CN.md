# 自建 Godbot 中继

[English](README.md) · [协议](docs/protocol.md) · [跨机协作示例](../examples/cross-machine/README.zh-CN.md) · [许可与来源](NOTICE)

两台工作台只需向同一个中继发起出站连接，就能发现设备、互发 Bot 消息，也能接入 Android。中继处理账号和连接元数据，转发端到端加密的消息，暂存加密文件。每台电脑各自管理模型、工具、项目目录和执行权限。

## 用 Docker 和 Caddy 启动

准备安装了 Docker 和 Compose v2 的服务器。将域名解析到服务器，开放 TCP 80 和 443 端口。从仓库根目录执行以下命令，把示例域名换成自己的域名。

```sh
cd relay/deploy
export GODBOT_DOMAIN=relay.example.com
docker compose up -d --build --wait
curl -fsS "https://$GODBOT_DOMAIN/healthz"
```

健康检查应返回 `ok`。首次启动时 Caddy 申请证书可能需要一点时间，失败时通过 `docker compose logs caddy` 查看原因。后续运行 Compose 命令时也要设置相同的域名。只有代理对外发布端口。中继默认允许注册账号，限团队使用时请从网络层限制访问范围。

## 已有反向代理

在 `relay/deploy` 目录改用以下命令。只启动中继，端口仅监听本机。

```sh
docker compose -f compose.local.yaml up -d --build --wait
curl -fsS http://127.0.0.1:8787/healthz
```

在同机代理配置 HTTPS，按 [Caddyfile](deploy/Caddyfile) 的路径清单原样转发到 `127.0.0.1:8787`。为 `/v1/link` 启用 WebSocket 升级和长连接。用真实客户端地址和协议覆盖请求里的 `X-Forwarded-For` 和 `X-Forwarded-Proto`。Compose 模板启用了代理信任，后端应只允许受信任的代理访问，共享服务器还需限制其他本机进程。管理台及指标仅供内部访问，公网入口不转发 `/admin`、`/admin/*` 和 `/metrics`。备份和排障见[运维指南](docs/self-hosting.zh-CN.md)。

## 两台电脑互发消息

1. 在第一台工作台的 **账户 → 中继账号** 填入自己的 `wss://relay.example.com/v1/link`，注册账号并为电脑命名。
2. 在第二台电脑填写同一地址并登录相同账号，创建一个可见的 Bot，配置工作目录。回到第一台的单聊，输入 `@`，按电脑名选择对方 Bot。[试跑跨机用例](../examples/cross-machine/README.zh-CN.md)。
3. 要接入 Android，可从 [Godbot 发行页](https://github.com/renjiegod/godbot/releases) 安装 APK，在工作台 **设置 → 手机** 填入同一中继地址，用手机扫描新配对码。原中继的账号和配对关系不会自动迁移。

## 从源码本地启动

使用 Go 1.26.2 或兼容的新版本。从仓库根目录启动临时中继。

```sh
cd relay
go build -o bin/godbot-relay ./cmd/godbot-relay
GODBOT_RELAY_HOST=127.0.0.1 GODBOT_RELAY_METRICS=0 ./bin/godbot-relay
```

同机联调地址为 `ws://127.0.0.1:8787/v1/link`。直接运行二进制时，通过 `GODBOT_RELAY_DATA` 设置可写的 SQLite 文件路径，否则停机后数据丢失。回到仓库根目录运行 `npm ci` 和 `npm run demo:cross-machine`，可独立验证双工作台。更多命令见[开发指南](../CONTRIBUTING.md)。
