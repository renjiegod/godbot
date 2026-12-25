# 工具与审批：Go 实现指引（P2.5）

规格是 [`contracts/semantics/approvals.md`](../../contracts/semantics/approvals.md) 与 [`subagents.md`](../../contracts/semantics/subagents.md) §2，
参照冻结的 dsh 0.2.2-rc.5（工具插件、`dsh-user-approval`、`dsh-permission-presets`、`dsh-sandbox*`、`dsh-jobs*`）与 Godbot 0.2.71
（`src/host/team-runtime/core/`）。实现在 `internal/tools`，用例 SEM-CANCEL-010、SEM-SUB-008 至 011、SEM-APR-001、002、004 至 007、011（P2.5）
和 SEM-APR-003（P4，已提前实现）由 `internal/tools` 的 `TestSemanticCases` 经 `semspec.Run` 运行。

## 1. 工具名与参数形状

golden 只录工具名（`test/e2e/golden.mjs:144`），Go 的测试以该清单为基线，逐项核对下面列出的差异。名字和参数 schema 不手抄：

- `internal/tools/schemas.json` 由 `internal/tools/testdata/gen-schemas.mjs` 生成。脚本把 dsh 安装里的工具插件（dsh-base 组合加 standard 预设的
  `tool-*`，`plugin_manager` 取 `dsh-plugin-manager/tools`）和 Godbot 的团队工具模块（`core/tools.js`、`memory.js`、`groups.js`、`goals.js`、
  `tasks.js`、`schedules.js`、`secrets.js`、`connectors/index.js`、`bot-skills.js`、`bot-goals.js`）、Bot 浏览器（web profile 的
  `browser-viewer.js` + `core/browser/refs.js`）、`approve_agent_action`（`local-agents.js`）各自装进一个宽松的假上下文，记下它们注册的
  `{name, description, parameters}`，再由同一个 `defineTool` 编成 JSON Schema。假上下文让所有可选能力（作业、沙箱、升级）都“存在”，
  与录 golden 的 macOS e2e profile 一致。
- `go generate ./internal/tools`（设 `DSH_PACKAGES` 为 dsh 的 `node_modules/@deepseek-ai`）重新生成；`TestSchemasMatchTheReferences`
  有 Node、dsh 安装和 `node_modules` 时重新生成并逐项比较，缺一样就跳过。
- 目录：dsh 内置 32 个，团队工具 41 个，Bot 浏览器 13 个，本机 CLI 1 个，MCP 资源 3 个。

冻结版本每个会话拿哪些工具（`ToolNames`，对应 `core/tools.js` 的 `shareBotTools` 与 `HIDDEN_TOOL_GROUPS`）：

| 会话 | 工具 | 个数 |
|---|---|---|
| Bot 的私聊分段或群成员会话（模型路由） | dsh 内置去掉对 Bot 隐藏的四组（`ask_user_question`、目标、委派、定时），加团队工具与 Bot 浏览器 | 71 |
| 同上，Bot 走本机 CLI | 再加 `approve_agent_action` | 72 |
| 同上，Bot 有 MCP 连接器 | 再加连接器工具与三个资源工具（连接器有资源时） | 71 + 连接器 |
| 群自己的会话 | 只有 `group_relay` | 1 |
| 团队外会话（子代理等） | dsh 内置中 Go 实现的（去掉 `Unimplemented`），`subagent` 用 `agent.Executor.SubagentTool()` | 26 |

`TestToolNamesMatchTheGoldens` 读 `contracts/golden/release-v0.2.71` 全部模型请求：0.2.71 宿主录下的每个工具名集合都等于 Go 构造的
三种之一（模型路由 71 个，匹配 33 个场景；本机 CLI 72 个；带 tickets 连接器 76 个，匹配 E1、E4、E4-FULL）。其余集合只有两类：E12 里
0.1.0 旧宿主的列表，E1/E2 里本机 CLI 自己的原生列表（只有 `mcp__…`），测试核对它们不出现在别处。`TestDshNames` 核对 dsh 名字和顺序，
`TestToolSetsBySession` 核对群会话和团队外会话。

### 现行 Go 工作台

独立宿主移除了 DSH 的 `plugin_manager`。群聊的 `group_relay` 只由调度器调用。
Bot 另有 `attach_bot_reply` 用于回复远程请求。普通直连模型的基础工具共 70 个，关闭记忆、搜索等设置会进一步缩减清单。
运行时的 MCP 列表按当前会话和授权生成，调用时再次核验。

- `read_own_chat` 默认搜索本 Bot 的私聊，包括后台会话和归档分段。可按 `conversation` 指定一个会话中的任一分段 ID。
  `around` 使用完整消息锚点，`part` 单独使用时读取当前线程交接摘要。涉及其他 Bot、其他沙箱账号的内容不会返回。群内回查会留下查询记录，记录不展示搜索词。
- `create_bot` 和 `stop_bot` 只允许主 Bot 调用。`update_bot` 允许修改自身设置。更换执行引擎、变更执行权限和浏览器授权仍由用户操作。
  `list_bot_models` 读取工作台模型目录。
- Web 和 Android 的 Bot 详情共用 `webSearchMode`。自动模式 `auto` 对直连模型提供宿主搜索。外部 CLI 优先使用自身搜索，
  ACP v1 适配器可在初始化响应的 `agentCapabilities._meta.webSearch` 显式报告布尔值，只有明确报告 false 才补充宿主搜索。
  未上报时保留 Agent 的工具集。选择 `on` 可在允许的 CLI 上额外使用宿主搜索，`off` 只关闭宿主搜索。
  不把搜索工具带入手机操作授权、受保护沙箱和 AG-UI 请求。切换设置或 Agent 后在新回合重新协商。
- 宿主的 `web_search` 将查询词发送给 DuckDuckGo，未得到有效结果时尝试 Bing。仅处理搜索结果页，不自动打开结果链接。
  每次最多十条查询，合计二十个去重来源。返回的网页片段按不可信内容处理。可设置 `GODBOT_TEST_LIVE_SEARCH=1` 运行公开搜索冒烟测试。
- 浏览器控件引用在导航、接管或目标变化后失效。上传限工作目录内最多十个文件，共 32 MiB。邮箱保留独立的写入授权和逐次发件审批，
  单次最多二十个附件，共 8 MiB。Gmail 默认只读，修改和发件需要用户选择读写授权。

Go 不实现的 dsh 内置：`subagent_fork`、`list_agents`、`wait_agent`、`send_message`、`interrupt_agent`、`workflow`（P2.3 只做了 `subagent`）。
它们都是对 Bot 隐藏的委派工具，所以 Bot 的列表完整。被隐藏的工具 JS 还会在调用时拒绝；Go 根本不提供，调用得到 `TOOL_NOT_FOUND`。

## 2. 调用管线

`Set` 实现 `agent.Toolset`。每次调用依次经过：

1. `tools/pre-execute`：`GODBOT_TEST=1` 的审批策略文件（§6）可以 deny 或 ask。ask 走审批：`allowed-once` 执行；`rejected`、
   `cancelled`、`unavailable` 分别以 `APPROVAL_REJECTED`、`APPROVAL_CANCELLED`、`APPROVAL_UNAVAILABLE` 失败（`ApprovalError`）；回合已取消
   且审批 `cancelled` 时工具自己的结果是 `ABORTED_BEFORE_DISPATCH`。
2. `tools/execute`：团队会话（`SessionInfo.BotID` 非空）先过工作区执行策略（§4），再执行工具体；工具体先按 schema 校验参数（`INVALID_ARGS`，
   措辞照搬 dsh `json-schema.ts`）。
3. 结果的每个字段（内容、`meta`、错误信息、附加上下文）去掉已存密钥的值。

宿主负责的效果经接口交出去：团队工具与浏览器工具经 `Team.RunTeamTool(ctx, agent.ToolCall)`；`web_search`、`ask_user_question`、
`schedule_*`、目标工具、`skill`、`present` 经 `Service`；MCP 连接器经 `Connectors`（宿主实现见 [connectors.md](connectors.md)）。未接入的搜索服务不列给模型。

## 3. 审批

`Approvals` 把 dsh 的审批服务和 Godbot 的卡片合在一起（approvals.md §1、§3）：

- `Request` 先写 `approval/asked`，判定，再写 `approval/decided`（经 `agent.ToolCall.Append` 写进当前回合）。回合已取消 → `cancelled`；
  策略 `never` → `rejected`，不出卡片。
- 团队会话建卡片（`View()` 即 `work.approvals`），`ApprovalConfig.Note` 接 `turns.Engine.NoteApproval` 写进 `inflight`，`Waiting` 发手机通知，
  `Subscribe` 给 IM 和团队通道。私聊里卡片与 dsh 自己的回答方（`ApprovalConfig.Answerer`，即会话视图的卡片或 SDK）竞答：先到者生效，
  另一方的 ctx 被取消即撤下；回答方报错时卡片以 cancelled 结算，结果 `unavailable`。群成员会话不问回答方，先 `YieldRoomTurn`。
- `Answer(id, choice)`：不存在或已结算 → `bot/stale`“This approval is no longer open”；choice 不是 allow/reject → `bot/invalid`
  “Choose allow or reject”。`Cancel(sessionID)` 是成员离群。
- 没有超时，只在内存，重启不恢复（续跑说明由 `inflight` 的 `approval` 字段给出，属 P2.2）。
- 团队外会话没有回答方时得到 `unavailable`（dsh 链尾）；团队会话没有回答方时只等 Godbot 侧回答。

## 4. 预设、执行策略与沙箱

- **预设**（`Presets`）：采用 dsh-base 组合的三档表——read-only（read-only + ask）、workspace-write（workspace-write + ask，默认）、
  danger-full-access（danger-full-access + never）。这回答了 approvals.md §7 第 2 条：Go 的预设表包含 read-only。`auto` 只能用于单个会话，
  `CheckBotPreset` 拒绝它作为 Bot 或群的预设，`Catalog` 不含它。会话的旋钮从日志里最后的 `permission/preset`、`sandbox/mode`、
  `approval/policy` 折叠（增量读），`Set`/`Seed` 照 dsh 只写变化的事件。
- **执行策略**（`Governance`，`core/governance.js`）：只读来源执行非只读工具 → deny；规则 deny 优先于 ask；ask 经审批，批准后重新判定，
  规则变了 → “审批等待期间执行策略已改变，请重试”；每次判定写审计（`decision`、`answer`、`rechecked`、`execution`）。规则、当前回合的来源、
  审计账本由宿主接入：`turns` 现在没有导出回合来源，P2.6 需要给 `turns.Engine` 加一个 `Origin(sessionID)` 读取。`NativePreset` 给 P3。
- **沙箱**：`SandboxPolicy.Writable` 是进程内的文件围栏（write、edit）；`SeatbeltArgs`、`BwrapArgs` 逐字移植 dsh 的 profile；
  `DetectRunner` 找 `sandbox-exec` 或 `bwrap` 并用只读 profile 跑一次 `true` 证明能用，找不到就不约束 shell（`Enforcement()` 为 none）。
  `sandbox_permissions` + `justification` 只能升到更宽的模式，经审批，只对这一次调用有效（`Escalate`）。`TestSandboxEnforced` 和
  `TestShellInSandbox` 在有 runner 的机器上真跑，否则跳过。

## 5. bash 与后台作业

- 每条命令一开始就是作业（`Jobs`）：前台调用等它结束；超时（默认 60 s，上限 10 min）后转为后台，返回 `{kind:'promoted', cwd, jobId,
  timeoutMs, output}`；回合停止则杀掉作业，结果 ABORTED，不发通知。`run_in_background` 立即返回 `{kind:'background', jobId, cwd}`。
- 作业 ID `<kind>-<16 hex>`，每个 owner 最多 10 个运行中（`JOB_LIMIT_REACHED`，不登记）；前台命令被拒时照 dsh 改在登记表外跑，到时杀掉。
  日志写 `job/registered` 和 `job/settled`（`cause` 为 producer、kill 或 teardown）。
- 结算通知是 `source {kind:'tool-jobs', form:'notice', summary}` 的用户消息，经 `Notifier`（`turns.Engine.JobSettled`）：owner 空闲开新回合，
  忙则并入下一步。模型 `job_kill` 的、被等待的调用收走的、teardown 的都不通知。输出不超过 2048 字节时内联。
- 作业表只在进程内：重启后为空，不补写 `job/settled`；`Release(owner)` 是 Agent 释放时的 teardown。
- **引导转后台**（SEM-CANCEL-010，`core/steer.js`）：`Set.Observe` 接 `turns.Config.Observe`，看到私聊里插入 next-step 的用户消息就唤醒该会话的
  前台 shell；`Inbox`（`turns.Engine.Pending`）用来发现命令开始前就已到达的引导。宽限 1 s 后返回 promoted，作业继续，结束时按上面的规则通知。
  与 JS 的差别：JS 自己发一条“background job … finished:”的通知，Go 用 dsh 的标准完成通知（来源同为 tool-jobs）。

## 6. 密钥与测试接缝

- 先通过目标账号已授权的连接器或已登录的受信任 CLI 做只读检查，避免提取登录凭据。`list_secrets` 返回元数据、`canUse` 和可注入的 `env` 名称。
- 任务允许创建新密钥时，可写私聊里的 Bot 可以使用 `save_secret`。参数为 `name`、简短且不含敏感信息的 `purpose` 和 `source`。宿主根据当前会话确定 Bot，沿用执行策略和密钥库，禁止传入明文值、命令、文件路径和授权范围。只读、远程 Bot 委托、沙箱或独立账号不能写入。新密钥标记为 `botCreated`，只授予创建者，不供工作区级连接器使用。同名已授权密钥直接复用，没有授权的密钥仍需用户许可。Bot 无法覆盖、分享或恢复已撤销的权限。
  - `source: "generate"` 让宿主生成 32 个随机字节，并以 64 位十六进制字符串保存。适用于项目自管的共享密钥。第三方 API 令牌必须由服务商签发。
  - `source: "stdin"` 先返回本机的 `godbot secret stage <ticket>` 命令。只把获准签发程序的单个新密钥通过标准输出管道直接交给该命令。关闭跟踪，避免标准错误输出敏感信息，打开 `pipefail`。助手只输出回执。确认整个管道成功后，原回合用相同参数加上 `receipt` 再调用一次 `save_secret`。如果签发失败，丢弃回执。不要把值放进命令行、聊天或临时文件，也不要从已有登录中提取凭据。
  - 暂存使用一次性公钥，回环连接只传密文。每个会话最多保留一个待提交项，重新准备、回合结束、宿主关闭或 2 分钟到期后失效。只有同一 Bot、会话、回合、名称和用途的匹配回执可提交。保存后内置 Shell 的下一条命令可用，本机 CLI 会在原会话自动续跑以刷新环境。
  - 新名称遵循下方变量名规则，并使用常见凭据后缀，如 `_TOKEN`、`_KEY`、`_PASSWORD` 或 `_SECRET`。宿主管理的 `GITHUB_TOKEN`、`CONNECTOR_*`、`MAIL_*`、`IM_*` 名称保留给原有入口。用于 GitHub CLI 的私有令牌可使用 `GH_TOKEN`。
- `request_secret` 默认只检查。旧调用即使传了 `purpose` 也不会弹卡。只有必需步骤仍被阻塞、独立工作已完成时，才传 `prompt: true` 和非空的 `purpose`。已授权的密钥直接返回变量名，已存但未授权的只请求许可，缺失的才请求填写。只有新建卡片会结束回合。
- `alternatives` 可列出同一程序、同一账号和用途支持的最多 8 个备选变量名。按主名、备选名顺序优先选已授权的，其次选已保存的，沿用原名和原授权。宿主不推断别名或复制值。程序需要同时读取的多把密钥应分开检查，例如 `AWS_ACCESS_KEY_ID` 和 `AWS_SECRET_ACCESS_KEY`。
- 同一会话重复申请同名密钥会保留原卡。用户跳过后，Bot 继续不依赖该密钥的工作，自动续跑不会立刻重弹同一张卡。在卡片或设置中授权后，宿主同时提交授权和对应卡片状态，再通知已获授权的原会话。其他 Bot 仍需许可。
- 内置 `bash` 每次启动时重新读取会话所属 Bot 的授权。宿主先选取最小基础环境，移除同名旧值及旧前缀，再按原名设置可用密钥。现有 Shell 脚本须改读原名。`web_fetch` 的 URL 以及 MCP 和 capability 的引用仍使用 `$DSH_SECRET_<名称>`，保留原有解析和授权方式。
- 变量名须符合 `[A-Z][A-Z0-9_]{0,63}`。进程身份、启动器、动态加载器、解释器和宿主控制变量（如 `HOME`、`PATH`、`BASH_ENV`、`LD_*`、`GODBOT_*`）保留，完整范围见 [EnvName](../../internal/secrets/environment.go)。存量保留名仍可供 capability 引用。
- 内置作业启动时保留一份脱敏规则。标准输出与错误流分别处理跨块的密钥片段，再写入作业缓冲和长输出文件。`job_output` 等待结束不影响作业存活。后台作业不能跨宿主重启，长连接客户端需自行设置总时限，并只输出状态摘要。
- 工具结果、发往内置模型的消息、CLI 回传事件和诊断使用 `[REDACTED]`。匹配明文、JSON 转义、常见 URL 编码、标准及 URL 安全 Base64（含有无填充的形式）。沿用保存密钥的最小长度 4 个 UTF-16 码元。普通文本中 4–7 个码元的短值按词边界匹配，命令输出还会匹配嵌入的短值。切勿依赖脱敏来保护任意变换、二进制附件或外部程序自行发送的数据。
- 本机 CLI 的进程隔离、刷新时机和外部模型边界见[本机 CLI 说明](cli.md#6-进程与环境)。
- **审批策略文件**：Go 宿主没有 dsh 插件，e2e 的 `ticket-policy.mjs`（`tools/pre-execute` 返回 ask）改成文件。只在 `GODBOT_TEST=1` 时读，
  位置是 `GODBOT_TEST_APPROVAL_POLICY`，否则 `$GODBOT_HOME/test-approval-policy.json`（`TestPolicyPath`）。每次调用都重读，测试可以在宿主运行中写入：

  ```json
  {"rules": [
    {"tool": "mcp__tickets__write", "reason": "Confirm the test ticket update"},
    {"tool": "godbot_report_result", "argPrefix": {"evidence": "E4-initial-"}, "reason": "Confirm the test ticket update"}
  ]}
  ```

  `decision` 缺省为 ask，也可以是 deny；第一条匹配的规则生效。

## 7. 宿主接线（G2 收口已接上，`internal/host/toolset.go`）

- `agent.Config.Tools` = `tools.New(...)`；`turns.Config.Observe` = `set.Observe`；`JobsConfig.Notifier` = 引擎；`Config.Inbox` = 引擎；
  `ApprovalConfig.Note` = `engine.NoteApproval`；`Config.Images` = `session.Attachments`；模型网关外包 `RedactModels`。
- `Sessions` 由团队记录回答（会话种类、Bot、群、工作目录、是否本机 CLI）；`approval-answer` 端点调 `Approvals.Answer`，
  `work.approvals` 读 `Approvals.View`；新会话 `Presets.Seed`，`set-permission` 用 `CheckBotPreset` 与 `Presets.Set`。
- 已知差异：agent 循环在回合取消后把工具自己的 `ABORTED_BEFORE_DISPATCH` 记成 `ABORTED`（`internal/agent/tools.go` 的 `dispatch`），
  所以 SEM-APR-005 的“aborted before dispatch”在工具层断言；若要日志里也是它，`dispatch` 需要保留工具返回的这个码。
- SEM-APR-005 的成员离群（回合未取消）按 dsh 管线得到 `APPROVAL_CANCELLED`，不是 aborted before dispatch。
- 接线现状：`godbot serve --writable` 的 `Config.Sandbox` = `DetectRunner()`；新会话按 Bot 或群的预设写 `permission/preset` 等三条事件；
  团队工具里宿主实现 `ask_user`、`list_bots`、`remember`/`forget`/`recall`（自己的与团队记忆、MEMORY.md，话题与群/分组记忆、记忆复查是 P4），
  其余团队工具与 `Service` 家族调用时 `TOOL_CONTEXT_UNAVAILABLE`；执行策略 `Governance`（规则与回合来源）未接，归 P4。
- `web_fetch` 的结果照 dsh-tool-web：`Fetched <最终 URL> (HTTP <状态>)`、不可信内容提示、正文，非 2xx 作为结果而非错误，截断时附 dsh 的提示；
  HTML 转文字仍是 Go 的简化版，不是 turndown 的 Markdown。
