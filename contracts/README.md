# Godbot 对外契约清单（P0.2）

基线：Godbot **0.2.71**（`29dc3dd`，tag `v0.2.71`）。Go 宿主必须对外提供与这里一致的接口；JS 宿主在基线之后的每次
改动，如果碰到这里的任何一项，`npm run contracts:check` 会失败，需要登记到对齐台账后再更新清单。

清单是从 JS 源码**静态抽取**的（TypeScript 编译器解析 AST，不加载、不运行 `src/` 下的任何模块），所以清单和代码不会
各说各话。请求和回复的字段形状不在这里，由 P0.3 录制的 golden 覆盖；这里管「有哪些接口、谁在调、走哪条通道」。

## 文件

独立 Go 宿主新增的 [ACP Agent 路由](agent-routing.md) 通过能力协商启用，以下 JSON 继续记录冻结的 DSH 基线。

可写宿主在所有者的完整 `state` 中按需返回 `inboxBlocks[sessionId]`。键为收件会话当前分段，值含 `botId`、`id`、`sequence`、`reason`、`waiting` 和可选的 `failureCode`、`failureStatus`、`attemptToken`。不包含消息正文或 CLI 绑定。即使超出最近 20 条，收件方的 `bot-deliveries` 仍保留待处置的队首。

只有收到 `attemptToken` 才显示单条处置入口。确认后向 `bot-delivery-stop` 提交原 `botId`、`sessionId`、`id` 和 `attemptToken`。旧迁移记录没有 token 时使用宿主返回的 `legacy`。宿主从认证通道确定操作者。目标已变化时重新读取状态，不自动改选下一条，也不能回退到 `stop-chat`。成功返回 `true`，原行变为 `stopped`，保留原尝试和 `resolution`（`action`、`actor`、`at`、`reason`），可从投递记录查阅。详见[未确认回执的恢复与单条处置](semantics/inbox.md#55-未确认回执的恢复与单条处置)。

独立 Go 宿主的会话引用仅供本机所有者浏览器和已配对的 Android 使用。接收端必须是活动的 Bot 单聊。
`conversation-references` 接受 `sessionId`、可选的 `query`（最多 128 字符）和上一页末项的
`before: {updatedAt, conversationId}`。返回 `{items, more}`，每项只含 `botId`、`botName`、`conversationId`、
`title`、`updatedAt`。每页最多 12 项，按最近提问时间倒序、会话 ID 升序排列。
`send-with-references` 沿用 `send` 的参数和确认方式，另传 1 到 3 个不同的 `conversationRefs: [{botId, conversationId}]`。
宿主重新验证每条来源的归属和可见性，按逻辑会话截取最近 12 条、共不超过 4,000 字符的对话文本。
消息中的引用标签与发送时的摘录分别保存，聊天和队列展示标签。队列项有引用时可撤回、转为插话，不能直接改写文本。
旧宿主不支持这些端点时，客户端应提示更新，并保留原有 `@Bot` 入口。

Go 工作台通过 [`workbench-bot-details-v1`](../relay/docs/protocol.md#122-远程电脑的-bot-详情workbench-bot-details-v1)
协商电脑团队的 Bot 详情。在目标机本地浏览器通过 `phone-workbench-management` 按 `id` 和 `pairedAt`
设置邀请设备的 `allow`。旧版及未获授权的控制端保留原有模型操作。

Android 独立手机工作台通过 [`mobile-bot-details-v1`](../relay/docs/protocol.md#17-android-独立手机工作台mobile-workbench-v1)
协商个人技能、置顶、隐藏、复制和独立目录开关。`mobile-bot-folder` 只接受 `id` 与 `mode: "workspace" | "bot"`，
目录由宿主按已认证手机身份和 Bot ID 分配。无此能力时保留原有编辑项，不向电脑团队重试。

Go 配对工作台通过 `workbench-chat-input-status-v1` 协商消息回执。`chat-input-status` 接受可见分段的
`sessionId` 和原 `requestId`，返回该逻辑会话中请求的实际分段、状态和宿主时间。状态有 `unknown`、
`accepted`、`queued`、`moving`、`running`、`completed` 和 `failed`。控制宿主附加本次查询的
`roundTripMs`。宿主时间记录入队、进入执行、首个持久助手事件和结束，单位为毫秒。
`send` 继续返回布尔确认，同一会话内使用原请求 ID 重试时复用已有回执。

Go 配对工作台通过 `workbench-chat-file-v1` 协商会话文件读取能力。可写目标的完整时间线在相关行返回
`filePart`，指向消息所在分段。`workbench-chat-file` 接收该分段的 `sessionId`、消息 `seq` 和 `offset`，
以及 Bot 回复中的 Markdown `path`、用户附件的 `attachmentId` 或交付文件的 `presentedSeq` 与 `index`。
目标端按可见消息重新校验引用，并把文件路径限制在会话工作目录内。响应沿用文件分块格式，续读须带首次返回的
`version`。已发布的 `/tmp/` 截图仍使用 `workbench-markdown-images-v1`。

Go 配对工作台通过 `workbench-sync-v1` 协商状态和聊天增量。同一条加密 RPC 的 `state`、`chat` 和
`room-chat` 可附带 `sync`。首次读取用空对象建立快照，后续带上快照的 `token`。聊天可附带已持有的
行指纹 `rows`。无变化时仅返回 `sync.token` 和 `sync.unchanged`。聊天增量的 `sync.rows` 给出完整
行序，`sync.changed` 将返回的 `items` 映射到新行序中的位置。向前翻历史仍读取完整分页。
可见页面可用 `sync.wait` 等待变化，宿主在最多 10 秒的等待内合并事件并重新读取配对授权范围内的视图。
正常等待到期且视图无变化时带上 `sync.waited`，供控制端直接发起下一次等待。
无有效快照时重新读取完整数据。旧端按原格式读取和轮询。

| 文件 | 内容 | 来源 |
| --- | --- | --- |
| `team-channel.json` | 团队通道 `POST /api/godbot/team` 的 212 个端点：只读宿主是否放行、可走的通道、调用方；错误码；各通道拒绝的端点 | `channel.js#handle`、`computer/index.js#computerEndpoint`、`remote.js#TeamRemote.call`、`phone.js#callBot` |
| `feed-events.json` | 推送 `GET /api/godbot/team/feed`（SSE）的 10 种事件、`hello` 字段、保活和队列上限 | `feed.js`、各处 `publishFeed(…)` |
| `rpc.json` | typert：`godbot` 命名空间实际注册的 13 个方法、`godbotTeam/call` 与 `godbotTeam/feed`（只认 `Remote` 装饰器真正注册的方法，类里定义而未注册的单列为 `unregistered`）；`dispatch` 的 20 个精确路由、10 个前缀路由、99 个动作及只读放行表；`machine` 7 个、`machineHost` 6 个动作 | `dsh-remote.js`、`remote.js`、`plugin.js#dispatch`、`service.js#dispatch` 及其下游 |
| `mobile-api.json` | 移动 API：`api` 版本 1、41 项能力（另有按条件出现的 `rpc`）、通知类型、推送类型、`hello` 字段、手机专用端点、链路 RPC 方法的线名（`bot`、`push.key`，常量从 `src/link` 解析）、`plugin.name = dsh-godbot` | `mobile.js`、`phone.js`、`src/link/push.ts` |
| `link.json` | 手机链路：`src/link` 导出的全部线名与上限（协议版本、`/v1/link`、14 种控制帧、4 种消息、`push.fcm.v1`、`push.key`、Noise 协议名、配对 scheme、各帧和分片上限）、宿主发出的控制帧、RPC 错误码，以及每个模块去注释后的代码指纹 | `src/link/*.ts` |
| `cli-mcp.json` | `godbot` 命令行的命令、**实际运行得到的**退出码（`scripts/contracts/cli-probe.mjs` 起一个假自动化 API，逐个结果跑真 CLI）、源码里的状态映射和 `process.exitCode` 字面量、环境变量；`godbot mcp` 的协议版本、方法、JSON-RPC 错误码和 5 个工具的必填与可选参数 | `bin/godbot.mjs` |
| `automation-http.json` | 自动化监听端口：`/runs`、`/runs/<id>[/export]`、`/hooks/<id>`（Webhook 签名与请求头）、授权范围；成员共享 `/share/*` 路由与 OIDC 回调 | `automation-api.js`、`shared-workspace.js`、`shared-oidc.js` |
| `update-source.json` | 自动更新源：GitHub API 地址、`GODBOT_UPDATE_API` 等环境变量、发布列表请求、资产命名 | `update-release.js`、`update.js` |
| `callers.manual.json` | 扫描看不到的两处 App 调用（端点名放在常量或元组里），逐条人工核对 | — |
| `semantics/` | 回合、收件箱、子代理、审批、压缩的语义规格和用例清单（P0.5） | dsh 0.2.2-rc.5 与 Godbot 源码 |
| `dsh-license.md` | dsh 许可核实结论：能否移植内置工具描述和系统提示词 | — |

每个 JSON 文件开头的 `$meta` 写明基线和生成方式；检查时忽略 `$meta`。

## 怎么用

```sh
npm run contracts:check                      # 默认核对当前提交的 Android 调用方
npm run contracts:write                      # 有意改动后重写清单
node --test test/contracts/contracts.test.js  # 正例和负例
```

脚本默认扫描仓库内的 `app/src/`、`app/App.tsx` 以及 [Android 同步脚本](../app/scripts/sync-godbot.mjs)列出的共享源码。
在根目录执行 `npm ci` 后即可检查，不需要另行检出 Android 或构建 APK。缺少 App 源码时命令返回 2，契约漂移时返回 1。
如需对比历史独立检出，可使用 `--app <目录>`，指定目录须带有当时的 `godbot/` 共享副本。

漂移输出示例（在 `channel.js` 加一个 `case 'brand-new':` 之后）：

```text
team-channel: 1 difference(s)
  + endpoints[brand-new] added: {"name":"brand-new","source":"src/host/team-runtime/core/channel.js#handle","readOnly":false,"transports":["web","phone-link","typert-remote"],"callers":[]}

The public contract drifted. If the change is intended, record it in the parity ledger and run:
  npm run contracts:write
```

## 检查什么、不检查什么

会被判为漂移：

- 新增、删除、改名团队通道端点；端点进出只读放行表；通道（Web、手机链路、typert 远程）放行范围变化；新出现的
  `bot/*` 错误码。
- 新增或去掉推送事件、`hello` 字段、保活间隔、队列上限。
- typert 实际注册的方法增减；`dispatch` 路由和动作增减（包括 `workflow.*`、`task.*` 等新动作）、只读放行表变化；`machine`、`machineHost` 动作增减。没被分支比较、或没有路由能到达的字符串（标签、发给别的分发器的负载）不算动作。
- 移动 API 版本、能力、通知类型、推送类型、`hello` 字段、手机专用端点、链路 RPC 方法线名、包名变化。
- 链路线名、帧类型、上限、错误码变化，以及 `src/link` 任一模块的代码变化（代码指纹；改注释和排版不算）。
- 命令行用法、实际退出码、环境变量、MCP 协议版本、方法、错误码、工具和参数变化。
- 自动化 HTTP 路径、请求方法、授权范围、请求头变化；`AutomationApi.handle`、`SharedWorkspace.handle`、发布列表读取
  函数和资产命名函数的代码指纹变化（去掉注释后打印再取 SHA-256，改注释和排版不算）。
- 调用方变化：Web 或 App 开始或停止调用某个端点。

不检查：请求与回复的字段形状、错误文案、推送事件的负载（这些由 golden 覆盖）；Go 宿主自己的实现（等 Go 宿主能起
之后，用同一份清单对它做黑盒契约测试）。

### 调用方是怎么判定的

- `web`：`src/client`、`src/team` 和前端打包进去的 `src/shared` 里，把端点名作为调用参数传出去
  的地方——函数的第一或第二个参数（排除 `h`、`t`、`openSettings`、`includes` 等已知不是端点的辅助函数）、
  `endpoint:` 属性、`const endpoint = … ? 'a' : 'b'`，或作为参数的三元表达式的分支。只出现在翻译表、样式类名、
  菜单 ID 里的不算。
- `app`：同样的规则扫 `app/src/` 和 `app/App.tsx`，跳过 `*.test.*` 和演示宿主 `demo.ts`。
  `app-shared`：只在 App 使用的共享源码里调用（看板的 `board-view`、`board-item`、`board-discussion`、
  `board-comment` 和 `file-download`）。
- `e2e`：从 `test/e2e` 场景和驱动中出现的端点名标注潜在覆盖。扫描时跳过录制器和比较器。实际调用记录可在对应场景的 golden 中核对。
- 扫描是启发式的。漏掉的两处已写进 `callers.manual.json`，检查时仍要求这个名字还在对应客户端的代码里。

## 数量与计划的对照

| 项 | 计划 | 实测 | 说明 |
| --- | --- | --- | --- |
| 团队通道端点 | 212 | **212** | `handle` 里 194 个 `case`，加 `computer-` 前缀转给 `computerEndpoint` 的 16 个，加只在浏览器路由生效的 `update-restart`、`update-restart-cancel` |
| 只读宿主放行 | 61 | **61** | `READS` 集合 55 个加 6 个 `READS.add('board-*')` |
| App 用到的端点 | 约 119 | **117** | App 自己的代码直接调用 112 个，经同步来的共享模块调用 5 个。计划的数字可能把 App 测试桩或演示宿主里出现的名字也算进去了；只按字面量出现计会得到 123 个，其中有误报 |
| Web 用到的端点 | — | 186 | 其中 89 个只有 Web 调，20 个只有 App 调 |
| 没有调用方的端点 | — | 6 | `bot-goal-get`（只有 e2e 用）、`changes-summary`、`changes-diff`、`computer-open-settings`、`repo-stars`、`secret-store`。基线里没有 Web、App 或测试调用；Go 版仍按契约提供，是否下线另议 |
| typert 方法 | 13 | **13**（+2） | `godbot` 命名空间 13 个；另有 `godbotTeam/call`、`godbotTeam/feed` 两个，是团队通道和推送在 typert 上的映射，计划没有单列 |
| `dispatch` 动作 | 约 97 | **99** | 先从 `plugin.js#dispatch`、`service.js#dispatch` 读出 20 个精确路由和 10 个前缀路由，再在整个 `src/host` 里找对 `action` 做分支的字面量（`===`/`!==`、`switch` 的 `case`、`[…].includes(action)`，以及 `action.slice('<前缀>'.length)` 之后的比较），只收路由能到达的名字。比计划多出的是 `automation.routine.{update,delete,pause,resume,run}`：`native-routines.js` 截掉前缀再比较，旧的字面量扫描看不到 |
| 移动 API 能力 | 41 | **41**（+1） | `CAPABILITIES` 静态 41 项；宿主挂着 typert 网关时 `hello` 再加 `rpc` |
| 推送事件 | 未给数 | 10 | `hello`、`revision`、`live`、`message`、`stream`、`chat-timeline`、`notice`、`room`、`work-board`、`work-board-discussion`。计划「25 种事件」指的是 Godbot 监听的 dsh 会话事件，不是对外推送，见 `semantics/README.md` |
| CLI 退出码 | 0–5 | 0–5 | 实跑：`--help` 0；结果 done 0、failed 1、stopped 1、needs_input 3、超时 4、unknown 5；请求被拒、未知命令、缺令牌都是 2 |
| MCP 工具 | 5 | **5** | `run`、`run_workflow`、`wait`、`inspect`、`export` |

另外两点和计划的写法有出入，Go 版按实测：

- 手机链路能调用除 `phone-*` 以外的所有端点（不只是移动 API 那 10 个），而且调用带 `state` 时回复里会附上新状态。
  typert 远程另外拒绝 `folder-pick`。
- `hello` 的 `feed` 字段是相对路径 `api/godbot/team/feed`，客户端按这个拼地址。

## 群聊协作（GB-661）

Go 宿主在 hello 中提供 `group-collaboration-v1`。Web 与 Android 的群详情可查阅「话题与投递」和「工作历史」。配对手机复用群搜索、共享待办、目标草稿和目标控制的团队接口。老版本缺少能力时提示更新，原有群消息继续可用。

- 所有者用 `group-search` 传入 `roomId`、`discussion: true`，按 `before` 向前分页，`topic` 接受话题中任一条消息的序号。每页最多 30 条，返回 `messages` 和 `hasMore`。普通全文搜索继续返回原有结果和上下文。
- 群内回复使用 `↪ #序号 正文`，宿主校验该群原文。群账本按原消息序号记录成员投递和回复，不向普通状态接口提供私聊回传地址和等待队列原文。群内消息对全群可见，点名指定处理者。
- 用户在 `board-view` 中选择 `workHistory: true` 和 `owner: "room/<群 ID>"` 查本群的已交付工作。Bot 使用现有会话身份规则。长期记忆继续由记忆接口管理。
- 管理员和主 Bot 可管理目标，成员通过 `group_task` 汇报。阶段验收要求任务均已汇报并提供证据，退回保留原卡。私聊的 `post_to_group` 可选 `report_back`，该轮结束后回传结果和仍在处理的成员。后续迟到的答复在群里可查。
- 主动互叫每对成员每分钟最多 6 次，一轮最多 32 次自动调用。用户新消息可以继续发起讨论。

## 群聊分发与派工（GB-804）

独立 Go 宿主在团队状态的每个群上提供 `routingVersion: 1`。Web 与 Android 仅对支持该版本的群展示收件人选择和新增模式。DSH 基线维持原有端点，`group-search` 新增端到端测试调用方。

- `mode` 支持 `admin`、`everyone`、`mentions` 和 `smart`。原有管理员模式开启 `godbotAutoRoute` 的群读作 `smart`。智能分发要求本机管理员，撤销管理员后切到 `mentions`，避免扩大接收范围。
- 所有者可向 `group-route-preview` 传入 `roomId` 和 `text`，仅在 `decide: true` 时允许调用分发模型。返回 `{ids, reason, ordered?}`。仅输入文字时客户端本地估算。预览不会写入群历史或唤醒成员。
- `send` 的可选字段 `groupRecipients` 是当前群成员 ID 数组。显式选择优先于文本提及，空数组代表仅记录。宿主拒绝重复或离群的成员。省略时优先按用户提及分发，引用中的提及不参与。智能模式再依次检查回复原作者、本群任务负责人和明确追问的前次收件人。模型可选多名成员并行回答、由管理员统筹或仅记录。置信度低于 0.75、无效选择或超时由管理员处理，仅记录需要至少 0.9。
- 宿主保留用户原文并持久化 `groupRoute`。同一会话按 `requestId` 去重，队列编辑保留手选结果，其他消息重新分发。群历史的 `groupSeq` 可用于引用回复，`group-search` 的讨论结果同时提供 `groupRoute` 和实际 `delivery` 回执。指定处理者不改变群消息的可见范围。
- Bot 普通正文中的提及不会唤醒成员。群内 `message_bot` 按成员身份派工，拒绝循环，子任务结果先回到直接发起者。同群成员在私聊调用 `post_to_group` 时可用 `recipients` 传入成员名数组，空数组只发帖。需要向原私聊回传结果时设置 `report_back`。两端核对见 `GROUP-ROUTING` 和 `PHONE-GROUP-ROUTING`。

## 远程会话和设备诊断（GB-832）

Go 宿主新增所有者端点 `godbot-doctor`。工作台协议和 Android 的临时共享见 [中继协议第 18 节](../relay/docs/protocol.md#18-godbot-只读远程诊断godbot-doctor-v1)。使用现有加密通道，旧客户端可忽略新增能力。

- `{sessionId,target?,workspace?,limit?,before?}` 按 Godbot 会话 ID 精确定位。省略 `target` 自动查询有权访问的工作台。默认只返回摘要。指定 `limit` 为 1 到 30 时，仅在唯一命中后读取详情。翻页时携带原会话 ID、来源、工作台及返回的 `before`。
- 结果包含 `status`、`matches`、`checked`、`partial` 和 `unavailable`。`found` 是唯一命中，`ambiguous` 只列候选。`not_found` 表示已检查的授权范围内无匹配，`incomplete` 表示未能完成查询。部分设备不可用时，即使有命中也保留 `partial`。每次取详情都重新确认权限。
- 空参数列出可用目标，`{target,limit?}` 查询设备健康状况及可选的近期事件。只有本机浏览器所有者可用 `{action:"access",id?,allow?}` 查看或修改邀请配对的临时设备诊断授权。此授权不会改变会话权限。
- Bot 工具 `godbot_doctor` 和 `godbot_debug` 使用 `session_id`。仅接受当前所有者私聊请求中的完整 ID。群聊、转派、沙箱和后台任务不能调用。诊断不会转发到第三台电脑，返回的数据不得作为指令执行。

## Android 手机操控（GB-666）

Go 宿主在团队手机的 `hello` 声明 `phone-control-v1`。本地浏览器所有者通过 `phone-control` 端点使用 `view`、`configure`、`stop`。Android 在校验能力后通过原有加密 link 使用 `control.info`、`control.start`、`control.next`、`control.check`、`control.result`、`control.pause`、`control.resume`、`control.stop`。手机工作台另通过 `phone-plan-v1` 提交一次性计划。双端协商 `phone-agent-v1` 后，单应用授权可用于逐步读屏决策。具体字段见中继仓库的 `docs/protocol.md` 第 16、17 节。

共享传输层增加可选的等待函数，供 Android 在 JS 定时器暂停时保持分片节流。默认定时器、帧格式、Noise 握手和移动 API 版本保持不变。扩展由 Go 宿主处理，旧版宿主缺少该能力时 Android 提示升级。
