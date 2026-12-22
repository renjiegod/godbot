# 自建中继运维指南

[快速开始](../README.zh-CN.md) · [English](self-hosting.md) · [协议](protocol.md)

## 网络入口

为中继使用独立域名和 HTTPS。自备代理可参考 [Caddy 示例](../deploy/Caddyfile)，保留路径、查询参数、Host 和 Origin。为链路开启 WebSocket 升级，读取超时应长于心跳间隔。在入口覆盖客户端提交的转发头，保证 `X-Forwarded-For` 最后一项为实际客户端地址，`X-Forwarded-Proto` 为原始协议。前置 CDN 时只信任它公布的代理地址。

| 允许的路径 | 用途 |
| --- | --- |
| `/v1/link` | 手机、工作台、工作节点的 WebSocket 链路 |
| `/v1/account/*` | 注册、登录、OAuth 回调、登记设备、撤销授权 |
| `/v1/transfers/*` | 加密文件投递与回执 |
| `/healthz` | 精确 GET 路径，不带查询参数 |
| `/v1/turn/credentials` | 可选的远程桌面 TURN 临时凭据 |
| `/.well-known/assetlinks.json`、`/app/latest.json`、`/host/latest.json`、`/download/*` | 可选的 Android 链接、更新清单、Go 宿主签名清单与安装包下载 |

公网拒绝其余路径。任何可访问注册接口的人都能注册中继账号。内部团队可把设备和代理放在同一私有网络或设置网络访问限制。中继处理账号和连接元数据，请限制日志和备份的访问权限。切换中继地址后，需要重新注册或登录新中继的账号。

## 配置和数据

两套 Compose 共享[服务定义](../deploy/relay.yaml)，镜像以 UID 和 GID 65532 运行，可写位置为 `/tmp` 和数据卷。默认项目名为 `godbot-relay`，两种方式共用数据卷。同机运行多个实例时，每个实例始终使用自己的 `-p 名称` 和独立端口。切换部署方式前先用原文件停掉旧实例，保留数据卷。

| 参数 | 作用 |
| --- | --- |
| `GODBOT_RELAY_HOST`、`GODBOT_RELAY_PORT` | 二进制默认监听所有接口的 8787 端口，单机联调时请绑定回环地址 |
| `GODBOT_RELAY_DATA` | Compose 在 `/data/relay.db` 存账号与设备，在 `/data/relay.db.transfers/` 保存密文。直接运行时不设置路径则使用临时数据 |
| `GODBOT_RELAY_TRUST_PROXY` | Compose 已开启。手工开启前确保所有流量都经过受信任的代理 |
| `GODBOT_RELAY_METRICS` | Compose 已关闭，直接运行二进制时设为 0 可关闭默认的 Prometheus 指标 |
| `GODBOT_RELAY_DEVICE_TTL_DAYS` | Compose 清理 180 天未上线的链路设备，直接运行时默认不过期。文件保留时间独立配置，默认 7 天 |
| `GODBOT_RELAY_MAX_SOCKETS`、`GODBOT_RELAY_MAX_LINKS` | 默认各 1024 |
| `GODBOT_RELAY_MAX_SOCKETS_PER_ADDRESS`、`GODBOT_RELAY_MAX_NEW_DEVICES_PER_HOUR`、`GODBOT_RELAY_MAX_BYTES_PER_HOUR` | 每个地址默认 256 个连接、每小时新增 20 台链路设备、每小时接收 536870912 字节。注意多台设备共用出口的情况 |

备份前停止中继，同一时点保存**整个数据卷**，包括 SQLite 辅助文件和相邻的密文目录。备份应加密并限制读权限，另行妥善保管含证书与私钥的 Caddy 数据卷。恢复演练时用独立项目和新数据卷，恢复相同的 UID 和 GID 65532，启动后确认旧账号能登录、未过期文件可下载、新消息可送达，再切换客户端。保留原数据卷供回退。持久化部署避免使用 `down -v`。

## 可选服务

- 默认关闭管理台。在受控终端运行 `godbot-relay admin-token`，把生成的口令放入密码管理器，仅将摘要配置到 `GODBOT_RELAY_ADMIN_TOKEN_SHA256`。管理台另设有访问控制的 HTTPS 入口。环境文件、账号数据、私钥和口令都应留在版本库外。
- GitHub 登录需同时设置 `GODBOT_RELAY_GITHUB_CLIENT_ID`、`GODBOT_RELAY_GITHUB_CLIENT_SECRET` 和 `GODBOT_RELAY_GITHUB_CALLBACK_URL`。在 GitHub 登记本中继的 HTTPS 回调路径 `/v1/account/github/callback`。启用推送时私密挂载服务账号文件，并用 `GODBOT_RELAY_FCM_CREDENTIALS` 指定路径。TURN 需独立服务，用 `GODBOT_RELAY_TURN_CONFIG` 指向权限为 0600 的 JSON 文件。文件包含 `urls` 地址数组、与 TURN 服务共享的 `secret` 和从主机标识映射到登记令牌 SHA-256 十六进制摘要的 `hosts`。凭据接口见[协议](protocol.md)。
- 新中继默认不提供 APK，未配置时下载和更新清单接口返回 404。用户可从[发行列表](https://github.com/renjiegod/godbot/releases)安装。自行分发时只读挂载专用目录并配置 `GODBOT_RELAY_APP_DIR`，其中仅存放可公开的文件。在发布机查看 `godbot-relay app publish --help`，核对 APK 签名和清单。启用 Android App Links 还需配置 `GODBOT_RELAY_APP_PACKAGE` 和 `GODBOT_RELAY_APP_CERT_SHA256`。

## 排障与升级

证书异常先查域名 A 和 AAAA 记录、入站端口及 Caddy 日志。登录失败时核对 HTTPS 和转发头。找不到另一台电脑时核对两端的中继地址、账号、设备授权和 Bot 可见性。频繁断连时检查代理升级和超时配置。升级前备份，再选择已审核的提交，使用原项目名和 Compose 文件重新构建。替换容器会短暂断开连接，完成后复测健康检查和一条跨机消息。
