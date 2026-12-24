# Godbot 手机链路协议

本文定义 Godbot 中继的线协议。link v1 部分与上游 DS Bot `link/`（`5e9b7da`，0.3.8）逐项一致，Godbot Go 宿主（`godbot/internal/link/`）和 Android App（复用 `godbot/src/link/`）都按它工作。推送扩展（§9）是 Godbot 新增的，靠能力协商叠加，不改协议版本。

文中“上游”指 `DS-Bot/link/`，括号里是上游源码位置。

## 1. 传输

- 服务器只讲明文 HTTP/WebSocket，TLS 交给前面的反向代理。
- WebSocket 路径必须正好是 `/v1/link`（忽略查询串）。其他路径的升级请求回 `HTTP/1.1 404 Not Found` 并关闭。
- 普通 HTTP：`GET /healthz` 回 200 `text/plain` 的 `ok\n`；其他路径 404（Godbot 中继 另有 §10 和 §13 的路由）。
- 升级前依次检查：
  1. 在线 WebSocket 总数 ≥ `maxSockets`，或 Origin 检查失败 → 403。
  2. 同一地址的连接数 ≥ `maxSocketsPerAddress` → 429。
  3. 通过后该地址计数加一，TCP 断开时减一（握手中的连接也计数）。
- Origin：没有 Origin 头就放行；有的话，`new URL(origin).host` 必须等于 `Host` 头，解析失败也回 403。
- 不要求子协议；不启用 permessage-deflate。Godbot 中继 只接受 `Sec-WebSocket-Version: 13`（上游的 ws 库也接受 8），`Upgrade` 头不对回 426，开始停机后的升级请求回 503。
- **只收发文本帧。** 收到二进制帧回 `INVALID_MESSAGE`。单条 WebSocket 消息最大 1 MiB，超出用 1009 关闭；非法 UTF-8 用 1007 关闭。
- 客户端地址：配置了信任代理且有 `X-Forwarded-For` 时，取所有该头合并后的最后一项（去空白，空则回落到 socket 地址）；否则取 socket 的对端地址。

## 2. 信封

```json
{"v":1,"id":"<uuid>","type":"<类型>","timestamp":1732170000000,"payload":{}}
```

校验顺序：UTF-8 不超过 1 MiB 且是 JSON；`v === 1`；`id` 是非空字符串；`type` 在已知类型里；`timestamp` 是数字；`payload` 是非 null 对象（数组也算对象）；允许多余字段。大小按类型：`relay` ≤ 1 MiB，其他 ≤ 64 KiB。

服务器自己生成的帧用新的随机 UUID 和当前毫秒时间。**转发的帧原样转发**（保留发送方的 `id`、`timestamp` 和多余字段，只做重新序列化）。

已知类型（link v1 共 11 种）：`hello`、`hello.ack`、`connect.request`、`connect.incoming`、`connect.accepted`、`connect.rejected`、`secure.handshake`、`relay`、`ping`、`pong`、`error`。推送扩展再加 3 种，见 §9。

## 3. 身份

- **identityKey**：X25519 公钥，32 字节，base64url 无填充（43 个字符）。
- **deviceId** = `"d-"` + base64url无填充(SHA-256(公钥字节)[0:16])，共 24 个字符。解码 identityKey 时与上游一样宽松：先把 `-`→`+`、`_`→`/`，补 `=` 到 4 的倍数，再按标准 base64 解码，结果必须是 32 字节。
  - 测试向量：RFC 7748 Alice 公钥 `hSDwCYkwp1R0i33ctD73Wg2_Og0mOBr066SpjqqbTmo` → `d-MAyclgO5Kks57TlYv5JAEQ`；32 个零字节 → `d-Zmh6rfhivXdsj8GLjp-OIA`。
- **accessToken**：长度 32–256（按 UTF-16 码元计，等价于 JS 的 `length`）。服务器只存 `base64url无填充(SHA-256(UTF-8(token)))`，用常数时间比较。测试向量：43 个 `A` → `DwBzhbb51LfusnSGBa_hqYSgo7-j8BTQnip4TOnlzRo`。
- **设备记录**：`{role, identityKey, tokenHash, firstSeen, lastSeen}`，时间为毫秒。第一个 token 永久占用这个 deviceId，没有轮换。

## 4. 连接生命周期

1. **hello 时限**：连接建立后 5 秒内必须收到合法的 `hello`，否则直接终止（不发关闭帧）。第一帧不是 `hello` → `AUTH_REQUIRED`。
2. **hello**（端 → 服务器）：`{role: "host"|"client", deviceId, identityKey, accessToken, protocols: number[], capabilities: string[], clientVersion?}`。依次检查：
   - 字段类型；`deviceId === deviceIdFor(identityKey)`，否则 `AUTH_INVALID`；
   - `protocols` 含数字 1，否则 `UNSUPPORTED_VERSION`；
   - 未知设备先占用该地址的“每小时新设备”配额（超出 `RATE_LIMITED`），再登记；设备总数达到 100,000 → `SERVER_FULL`；
   - 已知设备的 role、identityKey（原样字符串）和 tokenHash 必须都对上，否则 `AUTH_INVALID`；对上则更新 lastSeen。
   - **先认证、后顶替**：认证失败不影响同一设备的现有连接。认证通过后，同一 deviceId 的旧连接以 `CONNECTION_REPLACED` 断开（关闭码 4003），它的链路各给对端发 E3。
3. **hello.ack**（服务器 → 端）：`{protocol: 1, serverVersion, connectionSessionId: <uuid>, heartbeatIntervalMs: 25000, maxControlFrameBytes: 65536, maxRelayFrameBytes: 1048576, capabilities}`。`capabilities` 是对方提供的能力与服务器支持的能力的交集，按固定顺序 `transport.relay`、`push.fcm.v1` 列出；link v1 只有 `transport.relay`，推送见 §9。客户端要求 `protocol === 1` 且含 `transport.relay`，并采用两个大小上限。
4. **心跳**：全局每 25 秒一次。距上次匹配的 pong 超过 75 秒 → `CONNECTION_FAILED` 断开；否则发 JSON 帧 `ping {nonce: <uuid>}`（不是 WebSocket 的 ping 操作码）。收到端发来的 `ping {nonce}` 立即回 `pong {nonce}`（没有 nonce 就回 `{}`）。收到 `pong` 时 nonce 等于未决的那个才更新 lastPong。同一个定时器还会把建立超过 30 秒仍未 ready 的链路以 E3 `CONNECTION_FAILED` 拆掉。
5. **撮合**：手机在 hello.ack 之后发 `connect.request {hostDeviceId}`。服务器：
   1. 发送方必须是 client，否则 `INVALID_MESSAGE`（E1）；
   2. 找不到在线的、role 为 host 的目标 → E4 `HOST_OFFLINE`，连接保留；
   3. 双方都必须在 hello 里提供过 `transport.relay`，否则 `CAPABILITY_NOT_SUPPORTED`（E1）；
   4. 这台手机已有的链路全部以 E3 `CONNECTION_REPLACED` 拆掉；
   5. 链路数 ≥ `maxLinks` → `RATE_LIMITED`（E1）；
   6. 建链路 `{id: <uuid>, host, client, stage: "pending"}`，给电脑发 `connect.incoming {connectionId, clientDeviceId, clientIdentityKey}`（公钥取自设备记录）。
   - connectionId 会进入 Noise 序言，必须非空、不含 NUL，且在 `connect.incoming` 和转发的 `connect.accepted` 里一致。
6. **链路帧**（`connect.accepted`、`connect.rejected`、`secure.handshake`、`relay`）依次检查：
   1. `connectionId` 是字符串，且发送方属于这条链路，否则 `CONNECTION_NOT_FOUND`；
   2. 对端在线，否则 `CONNECTION_FAILED`；
   3. `connect.accepted`：只能电脑发，阶段 pending → accepted，然后转发给手机；否则 `INVALID_MESSAGE`。
   4. `connect.rejected {connectionId, code, message}`：只能电脑发，任何阶段都可以；删除链路（不发 E3），然后转发给手机。
   5. 其余类型：`targetDeviceId` 必须等于对端的 deviceId，否则 `CONNECTION_NOT_FOUND`；
   6. `secure.handshake {connectionId, targetDeviceId, step, data}`：`data` 是字符串；手机在 accepted 阶段发 step 1（→ handshake），电脑在 handshake 阶段发 step 2（→ ready）；否则 `INVALID_MESSAGE`。
   7. `relay {connectionId, targetDeviceId, counter, ciphertext}`：阶段必须是 ready；`counter` 是安全整数且大于该发送方在这条链路上的上一个 counter（初始 −1）；`ciphertext` 是字符串；否则 `INVALID_MESSAGE`。
   8. 通过后原样转发给对端。**同一连接发出的帧必须保持顺序。**
7. **断开**：一端的 socket 关闭 → 移除该端，它的每条链路给对端发 E3 `CONNECTION_FAILED`。服务器从不因为电脑离开而关闭手机的 socket。
8. **慢消费者**：发送前接收方待发数据超过 4 MiB → 以 `SLOW_CONSUMER` 断开接收方。

## 5. 错误

`error` 帧的 payload 是 `{code, message, retryable, connectionId?}`，`message` 与 `code` 相同（E4 除外）。四种形态：

| 形态 | payload | 效果 |
|---|---|---|
| E1 致命 | `{code, message: code, retryable: false}` | 随后以关闭码 4001、原因 = code 关闭，1 秒后强制终止 |
| E2 未知链路 | `{code, message: code, connectionId, retryable: false}` | 只发给发送方，连接保留 |
| E3 链路断开 | `{code, message: code, connectionId, retryable: true}` | 发给链路上仍在线的成员，删除链路 |
| E4 电脑离线 | `{code: "HOST_OFFLINE", message: "The computer is offline.", retryable: true}` | 连接保留 |

异常转换规则：帧已解码、payload 有字符串 `connectionId`、发送方已完成 hello、且错误码不是 `RATE_LIMITED` 时，发送方属于该链路 → E3，否则 → E2。其余一律 E1。非服务器自身抛出的异常（JSON、信封、大小）一律记为 `INVALID_MESSAGE`。被新连接顶替后的旧连接再发帧 → `AUTH_INVALID`。

服务器发出的错误码：`AUTH_REQUIRED`、`AUTH_INVALID`、`UNSUPPORTED_VERSION`、`RATE_LIMITED`、`SERVER_FULL`、`INVALID_MESSAGE`、`CONNECTION_NOT_FOUND`、`CONNECTION_FAILED`、`CONNECTION_REPLACED`、`CAPABILITY_NOT_SUPPORTED`、`HOST_OFFLINE`、`SLOW_CONSUMER`。

关闭码：`CONNECTION_REPLACED` 用 4003，其余用 4001，原因都是错误码；关闭后 1 秒强制终止。hello 超时和服务器停机直接终止，不发关闭帧。

## 6. 限流

| 限制 | 默认值 | 超出时 |
|---|---|---|
| WebSocket 总数 | 1024 | 升级时 403 |
| 每个地址的连接数 | 256 | 升级时 429 |
| 链路总数 | 1024 | 给手机 `RATE_LIMITED`（E1） |
| 每个地址每小时新设备 | 20 | `RATE_LIMITED`（E1） |
| 每个地址每小时字节数 | 512 MiB | `RATE_LIMITED`（E1） |
| 每个连接每秒帧数 | 512 | `RATE_LIMITED`（E1） |
| 每个连接每秒字节数 | 8 MiB | `RATE_LIMITED`（E1） |
| 单条消息 | 1 MiB | 关闭码 1009 |
| relay 帧 / 其他帧 | 1 MiB / 64 KiB | `INVALID_MESSAGE`（E1） |
| 设备总数 | 100,000 | `SERVER_FULL`（E1） |
| 接收方待发数据 | 4 MiB | `SLOW_CONSUMER` |

窗口都是固定窗口：每连接的秒窗口从连接建立时开始，收到距窗口开始满 1 秒的第一条消息时重置；所有文本帧（含 hello 和 ping）都计数，字节按解码前的 UTF-8 长度。小时窗口从该地址的第一个事件开始；字节先累加再用 `>` 比较；新设备用 `count >= max` 先比较再累加。`RATE_LIMITED` 一律关闭连接。

## 7. 存储与过期

设备记录持久化（Godbot 中继 用 SQLite）。配置了过期天数时，启动时以及之后每小时最多一次删除 `now − lastSeen > TTL` 的记录。lastSeen 只在 hello 时更新。手机发 `connect.request` 时，如果它自己的记录已被删除，服务器按 E1 `INVALID_MESSAGE` 断开（与上游一致）。

## 8. 配对（服务器不参与）

- 电脑生成一次性配对码（18 字节随机数的 base64url，5 分钟有效，用一次就失效，错 5 次关闭），二维码内容：
  `godbot://pair?v=1&server=<ws(s) URL>&host=<电脑 deviceId>&key=<电脑公钥>&code=<配对码>&name=<电脑名>`（表单编码）。上游用 `dsbot://`；Godbot 的 App 两种都接受，Godbot 插件从本版起生成 `godbot://`。
- 配对码放在第一条 Noise IK 握手消息的加密载荷里，服务器只能看到 `secure.handshake.data` 里的 base64，**看不到配对码**。
- Noise 序言：`DS-BOT-LINK\0v=1\0connection=<id>\0host=<h>\0client=<c>`。这个标签与上游保持一致，不随品牌改名。

## 9. 推送扩展（`push.fcm.v1`）

Godbot 新增。只有在 hello 里提供了 `push.fcm.v1`、并且服务器在 hello.ack 里选中它的一端，才会收发以下三种帧；没协商的端永远不会收到它们（上游客户端会拒绝不认识的帧类型）。服务器只有在配置了 FCM 凭据时才选中这个能力。

| 类型 | 方向 | payload |
|---|---|---|
| `push.register` | 手机 → 服务器 | `{token: string\|null, hosts: string[]}` |
| `push.send` | 电脑 → 服务器 | `{targetDeviceId, ciphertext, collapseKey?, ttlSeconds?}` |
| `push.result` | 服务器 → 发送方 | `{ref, ok: boolean, code?}` |

- **`push.register`**：只能 client 发。`token` 是 FCM 注册令牌（1–4096 个字符），`null` 表示注销（这时可以不带 `hosts`）。`hosts` 是允许给这台手机发推送的电脑 deviceId（0–32 个，每个都必须是合法的 deviceId 格式，重复的合并）。整体替换旧值。
- **`push.send`**：只能 host 发。`ciphertext` 是无填充的 base64url 字符串，最长 3072 个字符；`collapseKey` 为 1–64 个字符；`ttlSeconds` 是 0–2,419,200 的整数，默认 3600；这两个字段为 `null` 时按未提供处理。服务器检查：目标设备登记过 token，且发送方在它的 `hosts` 里。`push.result` 在 FCM 回复之后才发出；这期间电脑重连的话，结果会丢失，电脑端按超时处理。
- **`push.result`**：`ref` 等于被回应那一帧的 `id`。失败码：
  - `INVALID_MESSAGE`：字段不合法；
  - `PUSH_NOT_ALLOWED`：角色不对，或发送方不在目标的 `hosts` 里；
  - `PUSH_TOKEN_UNKNOWN`：目标没有登记 token，或者 FCM 表示这个 token 已失效（此时服务器同时删除这条登记）；
  - `RATE_LIMITED`：超出推送限流（每对电脑和手机每分钟 20 次，每台电脑每分钟 120 次）；
  - `PUSH_UNAVAILABLE`：FCM 调用因其他原因失败，登记保留。
  - **推送相关的失败都不关闭连接**，这与 §5 的规则不同。
- **FCM 消息**：服务器调用 FCM HTTP v1 `projects/<id>/messages:send`，发 data-only 消息：
  ```json
  {"message":{"token":"<token>","android":{"priority":"HIGH","ttl":"<ttlSeconds>s","collapse_key":"<collapseKey>"},"data":{"v":"1","h":"<电脑 deviceId>","c":"<ciphertext>"}}}
  ```
  FCM 返回 `UNREGISTERED`、`NOT_FOUND`、`SENDER_ID_MISMATCH`，或 `INVALID_ARGUMENT` 且原因是 token 时，删除这个 token，并回 `PUSH_TOKEN_UNKNOWN`。
- **推送密钥与内容**（服务器不参与）：
  - 手机为每台电脑生成 32 字节随机推送密钥，经加密链路调用 RPC 方法 `push.key {key: <base64url>}` 交给电脑；电脑回 `{ok: true}`。
  - 电脑把 `{v: 1, kind, title, body, botId?, sessionId?, roomId?, seq, time}` 用 ChaCha20-Poly1305 加密：密钥是推送密钥，nonce 是 12 字节随机数，AAD 是电脑 deviceId 的 UTF-8；`ciphertext` = base64url无填充(nonce ‖ 密文 ‖ 16 字节标签)。
  - 手机按 `h` 找到对应电脑的推送密钥，解密后显示本地通知。

## 10. Godbot 中继 额外的 HTTP 路由

| 路由 | 用途 |
|---|---|
| `GET /healthz` | 存活检查，回 `ok\n` |
| `GET /metrics` | Prometheus 文本格式的计数器（可通过配置关闭） |
| `GET /.well-known/assetlinks.json` | Android App Links 声明（配置了包名和签名指纹时才有） |
| `GET /app/latest.json` | App 的最新版本清单：`{versionName, versionCode, url, sha256, size, notes?}`。`url` 可以是绝对 HTTPS 地址（例如 GitHub Release 的 APK 资产，由手机直接从外链下载），也可以是相对路径 |
| `GET /host/latest.json` | Go 独立宿主的签名更新清单（`godbot.host-manifest.v1`）：含 `stable` 及可选 `prerelease` 渠道的版本号、标签、发布说明、各平台 GitHub Release 归档直链/大小/SHA-256，以及由发布者 Ed25519 私钥签名的 `SHA256SUMS` 与 `SHA256SUMS.sig`。响应携带强 `ETag` 与 `Cache-Control: no-cache`，支持 `If-None-Match` 返回 `304 Not Modified`。电脑端宿主与安装器优先读取此清单并本地验证 Ed25519 签名，避免日常检查消耗 `api.github.com` 匿名配额 |
| `GET /download/latest` | 302 跳到 `latest.json` 里的 `url`（绝对地址原样跳转，相对地址按 `/download/` 解析）；没有清单或清单没有 `url` 时 404。Godbot 设置页的下载二维码指向这里 |
| `GET /download/<文件>` | 从配置的目录提供本地托管的 APK 下载。请求接受 gzip、目录里又有对应的 `<文件>.gz` 时，返回这份副本并带 `Content-Encoding: gzip`、`Vary: Accept-Encoding`，解压后与 APK 逐字节相同 |
| `GET /admin/`、`/admin/api/…` | 管理页面（配置了管理口令才有）。会话 Cookie 登录，写操作要求同源并带 `X-Godbot-Admin: 1`。被禁用的设备发 `hello` 时收到 `AUTH_INVALID` |

App 与宿主清单相关的路由也响应 HEAD。

## 11. 远程电脑 RPC v1

电脑主机使用独立的 host 身份。配对 URI 是 `godbot://computer-pair?v=1&server=…&host=…&key=…&code=…&name=…`。控制端从 URI 取得固定公钥，按 §3 核对设备 ID，并通过 Noise 握手发送一次性配对码。中继只看到 link v1 的信封。团队原有的 `godbot://pair` 按原方式处理。

以下方法是加密 RPC 的顶层方法。所有会话调用绑定到通过握手验证的设备和当前 tunnel。换链路后必须新建会话。时间戳均为 Unix 毫秒。

| 方法 | 参数 | 返回与约束 |
| --- | --- | --- |
| `computer.hello` | 空对象 | `{version:1,kind:"computer",name,os,account,desktop,control,terminal,desktopReason?}`。能力反映目标当前状态。记住的授权或本次本机确认决定能否使用。 |
| `session.open` | `mode: "desktop" 或 "terminal"`，`requestId` | 返回会话。同一端、同一 tunnel 的相同请求键可重试。 |
| `session.status` / `session.renew` / `session.close` | `sessionId` | 读取状态、续租或关闭。前台 UI 每约 1.5 秒续租。已批准会话的租约为 5 秒，待确认请求有独立期限。 |
| `desktop.displays` | `sessionId` | `{displays:[{id,name,width,height,revision}]}`。分辨率与远端几何修订号用于验证输入。 |
| `desktop.requestControl` / `desktop.releaseControl` | `sessionId` | 申请、取消申请或交还独占输入权，返回本次会话状态。 |
| `desktop.signal` | `sessionId,displayId,generation,signal`，offer 可附带 `quality: "balanced" 或 "low"` | `signal` 为 `{type:"offer",sdp}` 或 `{type:"candidate",candidate}`。控制端创建接收视频的 PeerConnection。更换显示器、切换画质或刷新 ICE 凭据时使用新 generation。 |
| `desktop.poll` | `sessionId,generation,cursor,waitMs?` | `{cursor,signals}`，其中 answer 含 SDP，candidate 为标准 WebRTC ICE candidate。队列按会话隔离。游标越过已保留事件时报 `SIGNAL_GAP`。 |
| `terminal.open` / `terminal.resize` | `sessionId,cols,rows` | 打开或改变目标账号 PTY 的实际尺寸。 |
| `terminal.write` | `sessionId,seq,data` | `data` 为标准 Base64 字节，`seq` 从 1 开始且连续。返回 `{ack}`，同一个序号重试不会重复写入。 |
| `terminal.read` / `terminal.close` | read 为 `sessionId,cursor,waitMs?`，close 为 `sessionId` | read 返回 `cursor,data`，可能带 `truncated,exited,exitCode`。close 结束这个终端会话。 |

会话对象含 `sessionId,mode,state,control,expiresAt`。状态有 `pending,approved,denied,closed`。有结束原因时返回 `reason`，输入请求待批时返回 `controlPending`。已批准的桌面会话可以带 `iceServers` 和 `iceGeneration`。凭据只返回给拥有此会话的控制端。

WebRTC 输入通道名为 `godbot-input-v1`，使用可靠有序传输。每个 JSON 事件携带 `type,displayId,revision`。支持 `move`、`button`、`wheel`、`key`、`text`、`reset`。坐标 `x,y` 在选定屏幕归一化至 0–1，按钮事件也包含点击位置。按钮按 DOM 编号并带 `down`，滚动使用 `dx,dy`，物理键使用 `code,down`，输入法提交使用 `text`。目标仅在本会话持有当前输入权且修订号有效时执行输入。

### 可选 TURN 签发接口

主机使用独立 enrollment token，在桌面会话获批后通过 HTTPS 请求 `POST /v1/turn/credentials`，请求体为 `{"sessionId":"…"}`。返回 `{host,viewer,expiresAt}`，其中前两项为不同的 ICE server 数组。主机通过已认证的加密链路将 viewer 凭据交给本次控制端。协议测试可以在回环 HTTP 上运行。部署配置见 README「远程电脑的 TURN 凭据」。

## 12. 电脑工作台与集群工作节点

两台电脑可以分别充当控制端与被控端。一个方向上的配对授权仅用于该方向。工作台、远程终端和集群各自持有独立授权。它们复用 `/v1/link` 的信封与 Noise IK 握手。中继仍按 §3 将一个设备身份固定为一种角色，同一 client 身份请求另一条链路时会替换原链路。

工作台邀请使用独立入口 `godbot://workbench-pair`，一次性配对字段和公钥验证方式沿用团队链路。目标宿主在生成邀请时记录范围，核销后将范围与对端的身份一起持久化。后续读取及操作以目标宿主的授权为准，配对 URI 上的参数只用于控制端选择入口。

集群协调端使用独立 host 身份。每台工作电脑使用专用 client 身份主动连接协调端，从共享看板领取已获本机授权的任务。工作节点的邀请和信任记录与团队、终端配对分别存储。协调端核对来访节点的已验证身份、工作项和执行尝试。工作节点在本机保存回执，重连可重新报告同一尝试。中继仅转发密文。

工作节点邀请使用 `godbot://cluster-pair`。通过专属 Noise 隧道后，`cluster.hello` 返回协议版本和本节点身份，`cluster.claim` 携带本机可用能力与空闲槽位，返回已绑定本节点的工作项或空值。`cluster.report` 携带工作项 ID、attempt、requirementsRevision、sequence、状态与结果摘要。对同一事件重试必须提供相同内容。允许成功回执附带显式声明的工件，原始数据总计最多 48 KiB，协调端核验长度与 SHA-256。`cluster.check` 用于确认执行中的尝试仍有效。回执可在临时断线后补交。

### 12.1 从电脑工作台访问执行机上的手机 Bot（`workbench-phone-bots-v1`）

执行机在已认证的工作台 `bot/hello` 中声明此能力。控制电脑通过同一隧道发送
`workbench.phone`，请求和回执沿用 `bot` 的 `{endpoint,payload}` 与 `{ok,value?,error?}`。
旧宿主不支持时提示升级，不回退到任何电脑团队或本机手机工作台。中继继续转发密文。

- 执行机按已认证的工作台身份逐次检查权限。同账号默认只包含由该账号已验证的
  `team-client` 登录设备对应的手机工作台。手动邀请默认不包含手机工作台。
  执行机本机所有者可按手机工作台为本账号或指定的一次配对授予或撤销管理权。
  权限覆盖该工作台的全部 Bot、会话、配置和看板。重新配对不继承原来的授予。
- `phone-bots` 只列出获准工作台的 Bot 和配置版本。`phone-bot-update` 传入
  `{workspace,id,version,changes}`，沿用本机编辑器的字段检查与并发保护。
  `local-agents` 与 `local-agent-models` 也须携带 `workspace`，只提供手机可选的 Agent 和模型。
- `phone-workbench` 传入 `{workspace,endpoint,payload}`。仅访问已有的指定工作台，
  沿用手机 Bot 的电脑会话操作、条件读取、消息去重和回执。内层 `phone-status`
  只报告连接、授权级别与暂停状态。禁止递归、管理授权、配对、读取凭据和调用设备控制。
  电脑输入不携带手机身份或手机授权，不能代替 Android 确认。§16、§17 的手机方法仍只接受手机链路。

### 12.2 远程电脑的 Bot 详情（`workbench-bot-details-v1`）

目标电脑在工作台 `bot/hello` 和带完整控制信息的 `state` 中声明支持，`state.botManagement`
表示本次连接是否可管理电脑团队的 Bot。已验证的同账号工作台拥有管理权。邀请配对须由目标电脑的
本机浏览器按设备和本次配对时间单独开启。撤销后下一次操作即失效，重新配对默认关闭。

- 控制端调用 `bot` 的 `workbench-bot-details`，参数为 `{botId, op, params?}`。目标端逐次校验
  链路身份、可写状态、Bot 归属和操作字段。`view` 只返回所选 Bot 的详情及编辑所需的选项。
  其他操作沿用目标端团队的校验和确认语义。常规 `state` 及旧的 `update-bot` 保持原有字段范围。
- 该能力限电脑团队。手机工作台、配对、凭据管理、设备接管和任意 RPC 均不在此通道内。
  远程浏览器仍需独立的机器访问授权。中继只转发原有加密帧，无需升级。

## 13. 中继账号与同账号设备（`account.devices.v1`）

账号用于发现设备和授权建链。业务消息仍通过 link v1 的 Noise IK 加密。已有手动配对继续走原来的 link v1 路径。

### 登录与设备凭据

- 客户端将账号名去除首尾空白并转为小写 ASCII，最终匹配 `[a-z0-9][a-z0-9._-]{2,63}`。以用户密码的 UTF-8 为输入，使用 scrypt（`N=32768, r=8, p=1, dkLen=64`），盐为 UTF-8 `godbot-relay-account-v1\0<canonicalRelayURL>\0<username>`。标准中继 URL 使用 `ws` 或 `wss`、小写 ASCII 主机名（IPv6 使用压缩形式）、省略默认端口、固定路径 `/v1/link`。前 32 字节编码为 `loginProof`，后 32 字节作为 Ed25519 账号签名种子。密码和种子都不上传。二进制字段统一使用无填充 base64url，`\0` 表示一个 NUL 字节。
- `POST /v1/account/register` 接受 `{username, loginProof, accountKey, name}`，`accountKey` 为 32 字节 Ed25519 公钥。`POST /v1/account/login` 接受 `{username, loginProof, name}`。两者返回 HTTP 200 `{accountId, username, deviceId, token, accountKey}`。`accountId` 和这里的 `deviceId` 是服务端产生的小写 UUID v4。登录设备 ID 区别于 link v1 的 X25519 身份 ID。每次登录生成一个新的 32 字节随机 token，一个账号可同时保留 32 个已登录设备。客户端应核对响应的 `accountKey` 等于本地派生公钥，并安全保存 token 和签名种子。首次签名绑定须在 15 分钟内完成。过期的无绑定设备在同账号下一次登录时释放名额。
- 账号 API 经 HTTPS 访问，本机测试可使用回环 HTTP。登录证明与设备 token 不出现在 URL、日志或设备列表里。服务端持久化随机盐及登录证明摘要、设备 token 摘要和签名公钥。登录和注册按来源限流。HTTP 错误使用 `{code}`。常见错误 `INVALID_REQUEST`（400）、`AUTH_INVALID`（401）、`FORBIDDEN` / `ENROLLMENT_REQUIRED`（403）、`DEVICE_NOT_FOUND`（404）、`ACCOUNT_EXISTS` / `LINK_CONFLICT` / `DEVICE_LIMIT`（409）和 `RATE_LIMITED`（429）。

### 设备目录

以下 API 都使用 `Authorization: Bearer <token>`。

- `POST /v1/account/devices/links` 接受 `{links:[{deviceId, identityKey, accessToken, kind, role, signature}]}`。这里的 `deviceId` 是 §3 链路身份 ID。`kind` 与 `role` 对应为 `team-host`/`host`、`computer-host`/`host`、`team-client`/`client`、`workbench-client`/`client`、`computer-client`/`client`。用账号密钥签名以下 UTF-8 字符串：`godbot-account-link-v1\0<accountId>\0<accountDeviceId>\0<deviceId>\0<identityKey>\0<kind>\0<role>`。`accountDeviceId` 是登录接口返回的 ID。服务端核验签名、设备 ID 推导和已知的链路凭据，整批原子写入，成功返回 204。每个登录设备可绑定 16 个链路身份，重复绑定原记录是幂等的。再次登录时可换绑同一账号内的原身份，须提供相同链路凭据和签给新设备的证明，旧连接同时失效。
- `GET /v1/account/devices` 返回 `{devices:[{deviceId,name,lastSeen,links:[{deviceId,identityKey,role,kind,signature,online}]}]}`。外层 `deviceId` 是登录设备 ID，`lastSeen` 为 Unix 毫秒，内层是已签名链路身份。调用方的登录设备须有至少一个已验证的签名绑定。只返回当前账号的设备及其链路身份。`online` 只在身份通过账号认证且 WebSocket 当前在线时为真。消费方须用本地账号公钥核验签名后才使用身份，并在建立 Noise 连接时核对对方静态密钥。
- `PATCH /v1/account/devices/<accountDeviceId>` 接受 `{name}`，成功返回 204。名称去除首尾空白后须为 1–128 个 UTF-8 字节，且不能包含 Unicode 控制字符。调用方的登录设备须有至少一个已验证的签名绑定，可改名当前账号的任意设备。设备目录随即返回新名称，设备 ID、签名绑定、token 和现有连接保持有效。目标不存在或属于其他账号均返回 `DEVICE_NOT_FOUND`（404）。尚未支持改名的旧版中继返回 `NOT_FOUND`（404）。
- `DELETE /v1/account/devices/<accountDeviceId>` 成功返回 204。可注销当前设备或撤销同账号的其他设备。撤销其他设备要求调用方的登录设备已有签名绑定。服务端移除绑定、吊销当前 token，并立即断开该设备的账号 WebSocket 和相关会话。原有手动配对的设备和权限独立生效。

### 建链

- 账号端在 `hello.capabilities` 增加 `account.devices.v1`，并增加 `hello.accountToken`。服务端核对有效的 token 及已绑定的 link 身份、角色、公钥和 `accessToken`，才在 `hello.ack.capabilities` 中选择此能力。未带 token 的 legacy `hello` 不具备账号成员资格。
- 同账号连接使用 `connect.request {hostDeviceId, account:true}`。只有同属一个账号的已认证端点才可连接，且 `team-client` 或 `workbench-client` 仅连 `team-host`，`computer-client` 仅连 `computer-host`。账号端点对未带 `account:true` 的请求也返回 `HOST_OFFLINE`。原手动配对连接仍通过独立的 link v1 端点接入。
- 在这一建链里，服务端仅向目标补充 `connect.incoming.account:{deviceId,kind,signature}`，其中 `deviceId` 是发起端的登录设备 ID，`signature` 证明同时出现在 `connect.incoming` 里的发起端链路身份。目标用本地账号公钥校验完整签名消息，并在 Noise IK 握手中验证对方实际持有签名绑定的 X25519 密钥后，只授予该链路类型允许的操作。账号链路不交换配对码，不将成员授权写入手动配对记录。未协商该能力时不发起账号建链，也不把账号建链静默回退为手动配对。

### GitHub 登录与通用多身份提供商（OAuth2 / OIDC）

- `GET /v1/account/providers` 返回当前中继启用的登录方式与企业账号策略：
  ```json
  {
    "github": true,
    "passwordLogin": true,
    "passwordRegister": true,
    "requireAccount": false,
    "providers": [
      {
        "id": "github",
        "type": "github",
        "name": "GitHub",
        "authorizeOrigin": "https://github.com",
        "authorizePath": "/login/oauth/authorize"
      }
    ]
  }
  ```
  其中 `github` 字段为兼容旧客户端保留；`passwordLogin` 与 `passwordRegister` 控制密码登录与自助注册（关闭后 `POST /v1/account/login` 或 `/register` 分别返回 403 `PASSWORD_LOGIN_DISABLED` / `PASSWORD_REGISTER_DISABLED`）；`requireAccount` 为 `true` 时，中继拒绝未通过 `account.devices.v1` 认证的匿名/传统二维码 `hello` 连接（返回 `AUTH_REQUIRED`）。
- 通用第三方登录使用 `/v1/account/auth/<provider>/...` 路由（`<provider>` 匹配 `[a-z0-9][a-z0-9_-]{0,31}`），支持 `oidc`（标准 OpenID Connect + PKCE/JWKS）、`github`（含 GitHub Enterprise Server）、`google`、`feishu`（飞书/Lark）、`wecom`（企业微信）与 `dingtalk`（钉钉）：
  - `POST /v1/account/auth/<provider>/start` 接受 `{name,links:[{deviceId,identityKey,accessToken,kind,role}]}`，返回 `{flowToken,authorizationURL,expiresInMs,pollAfterMs}`。客户端在系统浏览器中打开授权地址，校验 `authorizationURL` 须为 HTTPS 且匹配中继在 `providers` 中声明的 `authorizeOrigin`（不含凭据与 fragment），并妥善保管只用于轮询的随机 `flowToken`。客户端生成及保存 Noise 私钥。
  - 身份提供商重定向到中继配置的 HTTPS `GET /v1/account/auth/<provider>/callback`。中继核销一次性 `state`，以 PKCE S256（或对应提供商协议）换取令牌并校验身份（含可选的 `allowedDomains` / `allowedOrgs` / `allowedGroups` 企业准入策略），身份读取完成后丢弃上游令牌。浏览器回调只展示静态结果页。
  - 客户端以 `POST /v1/account/auth/<provider>/complete` 提交 `{flowToken}`，等待时返回 HTTP 200 `{status:"pending"}`。授权完成后首次轮询原子创建登录设备并绑定预声明身份，返回 HTTP 200 `{status:"complete",session:{accountId,username,displayName?,email?,deviceId,token,accountKey,provider,providerName?}}`。同一流程在过期前重试会读回原会话。
  - 取消时 `DELETE /v1/account/auth/<provider>/flow` 携带 `Authorization: Bearer <flowToken>`，返回 204 并撤销此流程可能已创建的登录设备。
  - 常见错误码：`AUTH_FLOW_EXPIRED`（404）、`AUTH_DENIED` / `DOMAIN_NOT_ALLOWED` / `ORG_NOT_ALLOWED`（403）、`PROVIDER_UNAVAILABLE`（404/502）、`RATE_LIMITED`（429）。
- 兼容别名：当启用了 `id="github"` 提供商时，`/v1/account/github/start`、`/v1/account/github/callback`、`/v1/account/github/complete` 与 `/v1/account/github/flow` 保持原语义与 `GITHUB_*` 错误码不变，兼容既有桌面与 Android 客户端。
- 身份归属与多身份查询：外部身份按 `(provider, subject)` 不可变标识映射到 `account_id`（历史 `relay_account_github` 自动迁移为 `provider="github"`）。`GET /v1/account/identities`（带 `Authorization: Bearer <token>`）返回 `{identities:[{provider,subject,username,email?,displayName?}]}`。外部登录的设备成员资格由中继用账号专用签名密钥背书，业务数据继续只在端点间通过 Noise IK 加密。密码账号继续使用客户端独立生成的签名密钥。
- 企业 NAT 混合限流：未认证的 HTTP/WebSocket 请求继续按客户端地址限流；已认证账号请求（带合法 Bearer token）与已通过 `account.devices.v1` 认证的 WebSocket 连接按 `accountId` 独立计数，避免企业统一出口 NAT 下员工互相触发限流。

## 14. 文件传输助手（`/v1/transfers/`）

传输助手通过独立的 HTTPS 接口为同一中继账号下的设备提供离线投递。发送方提交完整密文后即可下线。接收方按账号设备身份主动领取。所有接口使用 `Authorization: Bearer <token>`，要求设备已有本账号的签名链路登记。生产使用 HTTPS，回环 HTTP 可用于本机测试。返回均使用 `Cache-Control: no-store`。

### 设备与保留时间

| 方法与路径 | 请求与响应 |
| --- | --- |
| `GET /v1/transfers/state` | 200，返回 `{accountId,deviceId,retentionDays,devices:[{deviceId,name,encryptionKey,signingKey}]}`。目录只含同账号下已登记传输公钥的设备。 |
| `PUT /v1/transfers/device` | 提交 `{encryptionKey,signingKey}`，两个 32 字节公钥均用无填充 base64url 表示。登记或原值重试返回 204。一个登录设备不能更换这一对公钥。 |
| `PATCH /v1/transfers/settings` | 提交 `{retentionDays}`，以正整数天数设置该账号的保留时间，返回 204。默认 7 天。每条投递在上传提交时按当时的设置算出到期时间。 |

设备 ID 是账号登录设备的 UUID。撤销账号设备后，其令牌、传输目录记录和领取权限随之失效。发送方本地核验目标设备公钥后，为它封装独立的内容密钥副本。接收方使用本地核验的发送设备公钥验证签名。

### 投递、分片与回执

下列路径省略共同前缀 `/v1/transfers/`。控制请求使用 JSON。`id` 是由发送端生成的小写 UUID v4。除发件设备外，只有发送时指定的有效同账号设备有权读取已提交且未过期的投递。

| 方法与路径 | 请求与响应 |
| --- | --- |
| `POST init` | 提交 `{id,targets,size,meta,signature,envelopes}`，其中 `targets` 为目标设备 ID 数组，`size` 为明文字节数，`meta` 为密文元数据，`signature` 为 64 字节签名。`envelopes` 按设备 ID 提供密钥封装，覆盖全部目标以及发送端。二进制用无填充 base64url 表示。返回 200 与投递对象。以相同字段重试会读回原状态。 |
| `GET {id}` | 200，返回投递对象。提交前仅发送端可见。 |
| `GET items?before=<cursor>` | 200，返回 `{items,nextCursor}`。按提交时间从新到旧返回调用方收发的已提交投递。第一页省略 `before`，用上一页的 `nextCursor` 继续读取，空游标表示读完。 |
| `PUT {id}/chunks/{index}` | 发送端按从 0 起的序号依次上传。单片明文 1 MiB，尾片可以更短，每片密文比明文多 16 字节。上传以 `application/octet-stream` 发送原始密文。持久写入后返回 204，重试已存分片须发送相同字节。空文件没有分片。 |
| `GET {id}/chunks/{index}` | 200，返回已提交投递的分片密文，类型为 `application/octet-stream`。 |
| `POST {id}/commit` | 发送端提交全部分片后调用。返回 200 与同一份已提交状态。提交会再次核对全部目标设备，确认后才开始计时并向目标公开。 |
| `POST {id}/received` | 目标设备校验并保存后提交回执，返回 204。重试返回成功并保留首次回执时间。 |
| `DELETE {id}` | 发送端取消未提交投递，返回 204。 |

投递对象包含 `{id,senderId,targets,size,meta,signature,envelope,committedAt,expiresAt,receivedBy,nextChunk}`。`envelope` 只返回调用方的封装。时间字段是 Unix 毫秒，提交前 `committedAt` 和 `expiresAt` 都为 0。`receivedBy` 为设备 ID 到领取时间的映射。发送端根据 `nextChunk` 恢复上传。中继按分片写入密文，文件总大小和账号总容量由可用存储决定。

过期投递停止出现在时间线，后续读取返回 404。后台清理到期、取消和被撤销设备的未提交投递。错误为 JSON `{code}`，包括 `AUTH_INVALID`（401）、`ENROLLMENT_REQUIRED` 或 `TRANSFER_DEVICE_REQUIRED`（403）、`TRANSFER_NOT_FOUND`（404）、`TRANSFER_CONFLICT`、`TRANSFER_INCOMPLETE` 或 `TRANSFER_TARGET_UNAVAILABLE`（409）、`INVALID_REQUEST`（400）。

### 端到端加密格式

- 各端独立生成 X25519 加密密钥和 Ed25519 签名密钥。设备验证串取 `SHA-256(加密公钥的 32 字节 || 签名公钥的 32 字节)` 的前 16 位小写十六进制字符。客户端通过另一个已知渠道核对验证串，并在本机保存已确认的公钥。
- 每次投递生成新的随机 32 字节内容密钥。文件用原始字节，文字用 UTF-8，均走同一分片流程。每个分片使用 AES-256-GCM，nonce 为 4 个零字节拼 8 字节大端序分片序号。附加认证数据是 UTF-8 字符串 `godbot-transfer/chunk/v1:<id>:<十进制分片序号>`。
- `meta` 使用同一内容密钥和 AES-256-GCM，nonce 为 `01` 拼 11 个零字节，附加认证数据为 UTF-8 字符串 `godbot-transfer/meta/v1:<id>`。明文是 UTF-8 JSON `{kind,name,mime,sha256}`，`kind` 为 `text` 或 `file`，`sha256` 为原始字节 SHA-256 的小写十六进制字符串。
- 每份 `envelope` 拼接临时 X25519 公钥的 32 字节、随机 12 字节 nonce 与 AES-256-GCM 加密后的内容密钥。以临时私钥和投递目标的加密公钥计算 X25519 共享值，使用 HKDF-SHA-256 派生 32 字节封装密钥。HKDF 的盐为空，`info` 和 AES-GCM 附加认证数据都为 UTF-8 字符串 `godbot-transfer/key/v1:<id>:<recipientId>`。发送端的历史记录也需要一份封装，其中 `recipientId` 为发送端设备 ID。
- `signature` 为 Ed25519 签名。签名输入为下面的 UTF-8 字段，以 LF 分隔且末尾无 LF。目标设备 ID 按字典序排序后用逗号连接。

  ```text
  godbot-transfer/sign/v1
  <accountId>
  <senderId>
  <id>
  <十进制明文字节数>
  <meta 的无填充 base64url>
  <排序后的目标设备 ID，以逗号连接>
  ```

客户端验证签名后解封内容密钥、校验各分片，并核对完整文件的长度和 SHA-256。接收设备确认本机持久保存后提交回执。

## 15. 跨机器 Bot 消息

远程工作台通过已认证的 Noise link 调用 `workbench.bots`。目标工作台在 `hello` 中声明 `workbench-bots-v1`，调用体为 `{action,payload}`。中继沿用现有密文转发。每台宿主按目标工作台的公钥身份和 Bot ID 寻址，显示名称用于界面展示。

- `directory` 返回 `{bots:[{id,name,sectionId,sectionName}]}`。目标端列出可接收消息的 Bot，省略私有 Bot。发送端将工作台身份和目标 Bot ID 组合成 `godbot://bot/<workbench-id>/<escaped-bot-id>`。
- `deliver` 接收 `{id,botId,fromBotId,fromName,fromMachine,message,thread,title?,conversation?,newConversation?,replyToUser?}`。工作台授权决定发送方身份。目标端按该身份和消息 ID 幂等入队，记录发送 Bot、目标 Bot 及请求内容，以便重试时检查冲突。新对话在目标 Bot 独立的后台会话中执行，后续消息可延续来源线程或该发送方已有的目标会话。
- `status` 接收 `{id}`，只有原来通过认证的发送端可以读取回执。回执包含 `id,state,botName,conversation`。默认请求完成时带回 `reply`，源宿主将其投递到发件 Bot 的原会话。设置 `replyToUser` 后，答复留在目标 Bot 的会话内。

手动配对按已保存的控制端身份鉴权。同账号设备使用已签名的工作台凭据。新登录的 Go 宿主在登记时可以为后台 Bot 消息再登记一个已有类型的 `workbench-client` 链路身份。两个身份共享同一已验证登录设备的回执权限。发送端持久记录原授权，撤销或更换配对后终止原请求的重试。

两台兼容的 Go 宿主可在同账号链路上使用文件传输助手发送 Bot 附件。工作台公钥身份与接收文件的账号设备 ID 通过已签名的设备目录绑定。`directory` 的 Bot 条目带有 `attachments: true` 时，当前登录设备可向该 Bot 使用下列操作。

- `deliver-files` 沿用 `deliver` 的请求字段，并可携带 `attachmentIds`（顺序排列的传输 ID）和 `acceptsReplyFiles`（允许结果文件返回原会话）。文件必须来自 Noise 链路验证的账号设备，且唯一目标为接收宿主的登录设备。目标在验证完整文件并导入目标会话后才将消息入队。
- `status-files` 沿用 `status` 的授权和回执格式。该请求允许回传时，终态回执可携带已提交的结果 `attachmentIds`。发件宿主验证并导入结果后，向原会话提交一次带附件的回复。`replyToUser` 请求的回复留在目标会话。
- 传输 ID 绑定原消息 ID、方向、发送设备、接收设备和文件序号。每个方向最多 8 个文件，明文合计最多 256 MiB。附件仍使用上一节的加密、分片、完整性与保留规则。旧版宿主使用原 `deliver` 和 `status` 交换文字。

### 跨机群聊

群主机负责成员、公告和群历史。远程成员通过同一个 `workbench.bots` 接口接收文字，沿用 `deliver` 和 `status`。群主机用群 ID 派生发送方标识，用群 ID、成员的完整目标地址和本次入群 ID 派生线程标识。重新入群会开启独立会话，和单聊、上一次入群的会话分开。

群主机在发起请求前复核目标设备授权和 Bot 可见性。远端得到群公告和入群后的近期文字上下文，群附件留在群主机。远程成员不能担任群管理员。初次投递回执丢失时，群主机只按同一消息 ID 查询状态。移除成员、撤销授权或取消等待时，群主机停止使用该次授权接收回复。远端已经开始的回合可能继续运行。

## 16. Android 手机操控（`phone-control-v1`）

仅已配对或已验证同账号的团队手机使用。手机完成团队 `bot/hello`，校验插件和 API 并确认
`capabilities` 含 `phone-control-v1` 后，在同一 Noise IK 隧道上发起以下 RPC。中继继续按第 4 节
转发密文。此扩展不增加中继帧、入站端口、推送类型或存储。远程工作台和机器配对不能使用这些方法。

| 方法 | 入参 | 回执及约束 |
|---|---|---|
| `control.info` | `{name}` | 登记当前在线手机，返回 `{deviceId,bots:[{botId,name,mode}]}`。设备身份来自已认证隧道，只列出工作台已指定本机的 Bot。 |
| `control.start` | `{botId,mode,apps:[包名],visual}` | 用户在手机前台选择应用和权限后确认。工作台设置是上限，模式为 `view` 或 `control`。返回 `{grantId,ttlMs}`，绑定手机、当前隧道、Bot 和会话，10 分钟内有效。 |
| `control.next` | `{grantId}` | 长轮询，空闲约 12 秒返回 `{paused}`，有动作时附带 `command:{id,action,args,ttlMs}`。同一授权只允许一个未完成动作，一个动作最多领取一次。 |
| `control.check` | `{grantId,id}` | 手机在本地执行前做一次最终确认，绑定当前会话和轮次，只允许尚未确认且没有过期的指令。返回 `{ok:true,ttlMs}`。手机再扣除确认往返时间，剩余时间不足则放弃操作。 |
| `control.result` | `{grantId,id,ok,result?,error?}` | 只接受同一授权中已领取且未过期的动作。返回 `{ok:true}`。失败或超时不自动重试。 |
| `control.pause`、`control.resume`、`control.stop` | `{grantId}` | 暂停、继续、撤销。返回 `{ok:true}`。暂停使已排队的消息失去操控权限，继续后需重新下达指令。锁屏、停用无障碍、失联和更换宿主时手机本地立即停止，宿主在隧道断开时清除授权。 |

工作台所有者从本机浏览器调用团队端点 `phone-control`，按 Bot 查看、设置设备和权限上限或终止当前授权。
关闭、换机和改权限后需要重新授权。手机独立检查应用白名单、当前窗口、锁屏、敏感页面及截图开关。
只读操作为 `screen`、`screenshot`，操控另有 `open`、`tap`、`type`、`swipe`、`back`。
`handoff` 暂停并交还手机用户。设备状态和应用白名单由宿主直接按当前授权返回。连续步骤由宿主拆为
最多 6 次串行单步调用，每步重新校验权限。屏幕内容视作不可信输入。截图只在单独同意后使用，
以有界 PNG 交给当前模型或本地 CLI。中继侧互通用例使用合成数据，不记录真实手机屏幕。

## 17. Android 独立手机工作台（`mobile-workbench-v1`）

手机把多台电脑上的执行端汇集在一个手机工作台里。电脑只为正在使用的手机身份提供独立的
Bot、会话、工作目录和执行记录。沿用已配对的团队手机链路，或同账号签名验证通过的
`team-client` → `team-host` 链路。远程工作台、机器配对、未授权和已撤权的端点不能调用。
中继仅转发 §4 的密文，无新路由、存储或部署要求。

1. 手机先调用团队 `bot/hello`，验证插件、API 和 `mobile-workbench-v1`。在同一隧道调用
   `mobile.bot` 的 `hello`，再按该独立工作台的 boot、seq、revision、liveKey 和 modelsKey 同步。
   不支持时提示升级。禁止把失败的手机工作台请求改发到电脑团队。
2. `mobile.bot` 复用 `bot` 的 `{endpoint,payload,state?}` 请求和回执。宿主按已认证的手机公钥身份
   和配对来源分开保存工作台数据，不接受客户端指定工作台所有者。用 `local-agents` 和
   `local-agent-models` 选择该电脑的本地 Agent，`create-bot` 须提供明确的本地模型引用。
   可选的 `permission` 指定电脑端的执行权限，沿用 `read-only`、`workspace-write`、`danger-full-access`。
   缺省为 `workspace-write`，在创建会话和首次运行前保存，不改变电脑原团队的默认权限。
   `state`、`chat`、`send` 等均在此手机的执行数据中操作。手机目录只缓存已核对的 Bot 摘要。
3. 该工作台的事件名加 `mobile.` 前缀，例如 `mobile.revision`、`mobile.chat` 和 `mobile.notice`。
   宿主只发给相同身份，客户端按当前工作台筛选事件。重连须重新握手。切换电脑或工作台时
   不继承旧客户端、请求或游标。
4. `mobile.control.*` 沿用 §16 的参数、确认、时限和撤销规则，只能用于当前手机自己工作台的 Bot。
   新建 Bot 或选择 Agent 不开启无障碍服务、不创建授权。用户可在手机的 Bot 私聊内单独选择应用、
   权限和图像选项，解锁确认后才允许本手机新发出的直接指令使用。无需在电脑团队配置设备。
   §16 的电脑团队授权规则保持不变，两套授权和会话不可互用。

手机工作台的 `mobile.bot/hello` 额外声明 `mobile-bot-details-v1` 时，手机可以在当前身份的独立工作台中使用下列详情操作。电脑团队的 `bot` 和跨电脑的 `workbench-bot-details-v1` 不授予这组能力。

- `bot-skills`、`bot-skill-set` 读取和切换所选 Bot 的个人技能。`set-flags` 只接收本工作台的 Bot ID 和 `pinned`、`hidden`，隐藏项仍可通过搜索找回。
- `duplicate-bot` 需带源 Bot 的 `id` 和当前 `model`。目标端重新核对可用的本地 Agent 和记忆选择。副本使用独立会话、记忆和手机授权，权限最高默认为工作区内修改，原本只读的副本也只读。
- `mobile-bot-folder` 接收 `{id, mode}`。选 `workspace` 使用本手机的工作台目录，选 `bot` 使用其中由宿主分配的 Bot 子目录。切换不搬迁文件，不接受客户端路径，不提供宿主文件浏览。旧宿主继续支持原有设置，手机提示升级后再用新增操作。

### 17.1 手机会话内的目标与确认（`phone-plan-v1`）

在 §16 中，支持前台核验的 Android 对 `open` 只在目标窗口确实为前台时成功，返回
`result:{opened:包名,foreground:true}`。系统拒绝、应用不可用和已请求但未确认分别返回
`ok:false,error`，不得自动重发。旧端缺少前台证明时仅能说明已请求启动。
用户接管时 `control.result` 可带 `result:{paused:true}`（包括失败回执），宿主在结算动作时
立即暂停并轮换范围。独立的 `control.pause` 仍可随时终止待执行动作。

手机工作台 hello 同时声明 `phone-control-v1`、`mobile-workbench-v1` 和 `phone-plan-v1`
时可用。旧客户端沿用手动授权，旧宿主不接收下述字段。

1. 同一手机先 `mobile.control.info`，再 `mobile.control.plan`，参数
   `{botId,sessionId,text,target,requestId}`。target 为 `auto`、`phone` 或 `computer`。
   返回 `{target}`，多义目标为 `choose`，由用户指定。明确选电脑时原 `send` 可带
   `phoneTarget:"computer"`，该消息无手机操作权。
2. 手机目标另返 `{planId,ttlMs,action,query?,write,active,mode,paused,apps?}`。
   action 为 open、screen、tap、type、swipe、back、handoff 或 help。query 为应用名或包名。
   write 表示整组步骤是否需要操控权限。所有步骤在提交前确定，最多 6 步，页面文字不能新增操作。
   apps 仅含当前有效授权的包名。手机按本地名称匹配并让用户选择，不能扩大已有授权。
   无授权时仅经前台确认和解锁后调用 `mobile.control.start`，附带 `planId` 绑定本次授权。
3. 使用不同的新 requestId 提交原文的 `mobile.bot` 私聊 `send`，带 `phonePlanId`，
   open 另带 `phonePackage`。计划最长 120 秒，绑定已验证设备和隧道、Bot、当前会话、原文、
   原请求与同一次授权范围，单次消费。切换、断线、暂停、过期或授权替换后不可续发。
   单独开始操控不会重放任何输入。help 仅提供受限操作说明，handoff 可在无授权时查询状态。
   计划、授权凭证、设备清单不得进入模型提示或聊天记录。动作仍逐个遵守 §16。

### 17.2 授权应用内的逐步决策（`phone-agent-v1`）

在 §17.1 的三个能力以外，手机工作台 hello 可声明 `phone-agent-v1`。支持此能力的
Android 才在 `mobile.control.plan` 中显式传 `agent:true`。未协商时沿用固定步骤。
中继只转发密文，无需升级。

- 对需要按页面做决定的任务，宿主可返回 `action:"agent"`，附 `query?`（应用名线索）
  和 `write:true`。仅同一个有效授权内已确认应用在前台且有明确延续意图时返回
  `followUp:true`，允许本次消息继续使用原应用。目标含糊时应请用户核对。
  若固定 open 计划没有匹配本机应用名，但名称开头包含已安装应用，Android 可在任何授权或
  提交之前以同一原文、新 requestId 和 `asGoal:true` 重新规划一次。新计划替换未提交的旧计划。
  原有自动、指定手机和指定电脑的目标规则继续适用。有明确的电脑任务
  或用户选择执行电脑时，不能继承手机授权。手机任务无法执行时不得交给电脑工具。
- Android 在本机匹配应用，用户确认的范围仍受 §17.1 限制。首次授权只选一个应用，
  明示将根据页面逐步操作、页面内容可能发往模型。已有授权不得扩大。提交原文时
  同时传 `phonePlanId` 和选定的 `phonePackage`。宿主验证计划与授权后，只在该包内工作。
- 每次执行都需要新的用户消息及一次性计划。电脑端续聊、旧客户端、队列重放、授权过期、
  暂停再恢复、断线重连均不得取得之前的执行权。可在同一有效授权、同一会话和同一应用
  内提供近期任务及结果作为上下文，不能据此自动重放动作。
- 与 §17.1 固定步骤不同，此模式在已核验的前台窗口读屏，由隔离的模型依据用户本次目标
  选择下一项受限动作。页面内容是非可信数据。每步由宿主及手机复核权限、应用、窗口及控件，
  禁止模型调用桌面工具或自行切换应用。任务有时间及步数上限，遇到不明回执或越权立即停止。
  评论可在聊天里生成草稿，发送、发布、支付、登录等操作交还用户。§16 的结果与撤权规则不变。

## 18. Godbot 只读远程诊断（`godbot-doctor-v1`）

使用现有加密 RPC 和事件，中继只转发密文。可用时工作台、团队手机和手机工作台的
`hello` 声明 `godbot-doctor-v1`。未协商时提示升级，不能回退到日志下载或远程命令。

- 工作台调用 `workbench.doctor {limit}`，只能查询接收端自身。已验证的同账号工作台可读。
  邀请连接需要目标电脑的本机所有者为该次配对另行开启 10 分钟共享。撤销、到期和宿主重启均终止授权。
- Android 在用户开启共享后，经已认证的团队手机隧道调用 `doctor.share {}`，
  得到 `{target,ttlMs}`。共享最长 10 分钟，`doctor.stop {target}`、断线或到期即失效。
  使用手机工作台时这些方法仍属于物理隧道。共享只对连接电脑的本机所有者及这部手机的工作台可见。
- 宿主向该隧道单发 `doctor.probe {target,id,limit}` 事件。手机核对连接及本地授权，
  在 `doctor.result {target,id,report}` 中返回一次当前快照。每次共享至多一个待答请求，
  限时 6 秒。仅接受发起共享的同一身份、隧道及未消费的请求 ID。没有常驻采集、重放或跨工作台转发。
- `limit` 是最近事件数，0 表示只做健康检查，最多 30 条。报告上限 16 KiB，
  `{v:1,kind,at,version,buildId?,platform,checks,events?}`。时间为 Unix 毫秒。
  检查项为 `{name,state,code?,value?}`，事件为 `{at,source,level,code,status?,durationMs?}`。
  名称、状态和错误分类使用固定词表。版本、平台和数字均受限。禁止传递日志正文、栈、路径、
  账号、聊天、令牌、配对链接、屏幕和任意命令。诊断授权独立于手机操控。

### 18.1 按会话 ID 排障（`godbot-session-debug-v1`）

已授权工作台可在协商后调用独立的 `workbench.session-debug`。该方法只读当前接收电脑已有的工作台，
禁止再向其他设备转发。查询参数是 `{digest,workspace?,limit,before?}`。digest 为原始 Godbot 会话 ID
的 SHA-256 小写十六进制值，控制端不把原始 ID 广播给其他机器。workspace 为空时在可访问范围内查找，
`desktop` 表示电脑团队，`phone-…` 为手机工作台的别名。limit 为 0 至 30，0 只定位，
before 为上一页的游标。使用精确 ID，禁止前缀、路径、任意 SQL 和无条件枚举。复制的逻辑会话 ID 从当前分段向前翻页，
不跨手动新建会话的边界。显式指定其他分段 ID 时只读取该段。

返回 `{matches,partial?}`。每个匹配项包含来源工作台、会话、Bot 或群聊、版本、运行状态和最后活动。
仅在单一命中并明确要求详情时返回该分段的可见消息节选、工具名称与状态、回合结论和错误分类。
排除私密 Bot、沙箱历史、隐藏回合、推理、工具原始入参和输出、附件和凭据。
手机工作台沿用 §17 的访问授权，手机不需要在线。此查询使用已有会话的读取权限，
不授予设备自检、手机实时共享或操控权限。多个设备命中时须按来源选择，不拼接历史。
