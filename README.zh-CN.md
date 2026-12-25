<div align="center">

<img src="src/client/assets/godbot-icon-936d999aa57c.svg" width="76" alt="">

<h1>Godbot</h1>

<p><strong>开源分布式 AIOS 平台：个人开发者一行命令上手，原生支持自建中继与云端多节点集群部署。</strong></p>

<p>市面上大多数 Agent / Bot 工具停留在单机本地管理；Godbot 将独立 Go 宿主、可私有化部署的 Go 中继（<code>relay/</code>）、Worker 集群、Web 工作台与 Android 客户端统一在同一代码库。你可以在一台电脑上 1 分钟跑通，也可以把云服务器、Linux 构建机、Mac 工作站和手机编织成端到端加密的生产级 AI 协作集群。</p>

<p><strong><a href="#why-godbot">为什么选 Godbot</a></strong> · <a href="#compare">项目对比</a> · <strong><a href="#快速开始">快速开始</a></strong> · <a href="#云端集群与私有化部署">云端集群部署</a> · <a href="#分布式通信">分布式通信</a> · <a href="#远程控制">远程控制</a> · <a href="#从派工到验收">派工演示</a> · <a href="#android-与远程工作台">Android 工作台</a> · <a href="https://123.57.160.164/download/latest">下载 APK</a> · <a href="https://github.com/renjiegod/godbot/releases">发布版本</a> · <a href="README.md">English</a></p>

<p><strong>开源全栈一体</strong> · <a href="relay/README.zh-CN.md">Docker 自建云端中继</a> · <a href="docs/go-rewrite/computer-cluster.md">Worker 集群与无头节点</a> · <a href="examples/cross-machine/README.zh-CN.md">试跑跨机示例</a> · <a href="relay/docs/protocol.md">链路协议</a></p>

<a href="docs/demo/cross-machine-zh.mp4?raw=1"><img src="docs/demo/cross-machine-zh.gif" width="880" alt="从 Mac 工作台选择 Linux 测试 Bot，确认文件名大小写错误，提交修复后复测，再用 Android 查看同一会话。"></a>

<p><sub><a href="docs/demo/cross-machine-zh.mp4?raw=1">查看完整演示 · 36 秒 MP4</a> · Mac、Linux 容器和 Android 模拟器实录。模型回复由脚本驱动，测试、收发和文件传输实际运行。已剪辑等待时间。</sub></p>

</div>

<a id="why-godbot"></a>

## 为什么是分布式 AIOS，而不只是本地 Bot 管理器

大多数本地 Bot 工具默认所有 Agent、代码和终端都挤在一台个人电脑上：个人尝鲜够用，但一旦进入多环境测试、云端常驻任务、团队分工或严格权限隔离的生产场景，单机架构很快触顶。Godbot 从底层就是一套**面向分布式集群的 AIOS 平台**，同时保留了个人单机开箱即用的轻量体验：

| 维度 | 常见本地 Bot 管理工具 | Godbot（分布式 AIOS 平台） |
| --- | --- | --- |
| **适用规模与架构** | 局限于单台本机，难扩展到多台服务器与跨团队协作 | **一套架构覆盖个人单机到生产级云端集群**：个人一行命令启动，随时平滑接入多台云主机、内网机与手机 |
| **云端自托管与组网** | 依赖本地进程或封闭云 SaaS，网络与数据难以自主可控 | 同仓开源独立 Go 中继（`relay/`），Docker + Caddy / 自有反代一键私有化部署；节点**仅出站连网、零入站端口暴露**，工作台间 Noise IK 端到端加密 |
| **集群派单与无头执行** | 只能在本机交互式触发，缺节点级任务调度与云端无人值守 | 内置 **Worker 集群**（`godbot cluster`）按能力注册与派单、断网回执回放，原生支持无头 Linux/云主机（`godbot computer serve --headless`，无需 systemd 或桌面） |
| **跨机协作与移动控制** | 多台设备各自为战，切机器、看日志、传产物全靠手动 SSH | 跨电脑 `@` 远程 Bot、远程 Bot 入群、单聊双向 256 MiB 加密文件传输，浏览器与 Android 统一查看工作台、接手终端或操控桌面 |
| **生产级安全与治理** | 共享本机环境与密钥，缺少交付审计和并发控制 | 工作看板证据验收闭环、按 Bot 独立密钥授权与 `[REDACTED]` 脱敏、CLI 沙箱/独立账号隔离、共享资源串行队列路由（`route_to_session`）与可控记忆隔离 |

- **如果你是个人开发者**：从下方[快速开始](#快速开始)执行一条命令，1 分钟在本机接入 Codex、Claude Code、OpenCode、Antigravity、Cursor CLI、DeepSeek Harness 或模型 API，不强制部署 Docker 或中继；日后加第二台电脑或手机时零重构接入。
- **如果你在做团队或生产级云端集群部署**：直接看[云端集群与私有化部署](#云端集群与私有化部署)，部署自有中继并将云服务器、内网构建/测试节点和团队工作站编成统一 AIOS 集群。

<a id="compare"></a>

### 与主流开源多 Agent 项目的对比

目前社区里的多 Agent / Bot 工具大多聚焦在**单机控制面、桌面 IDE、独立虚拟机或中心化看板**；Godbot 的独特优势在于**以完全宽松的 OSI 开源协议（MIT + Apache 2.0）同仓提供「个人单机宿主 + 私有化 Go 中继 + 云端多节点 Worker 集群 + 跨机 Bot 协作与全端远程控制」**：

| 项目 | 核心定位 | 开源许可 | 云端自托管与多节点组网 | 集群派单与无头执行 | 跨机协作、看板与生产治理 |
| --- | --- | --- | --- | --- | --- |
| **Godbot** | **分布式 AIOS 平台（个人单机 ↔ 云端生产集群）** | **MIT**（宿主/Web/中继）+ **Apache 2.0**（Android） | **同仓独立 Go 中继（`relay/`）**，Docker+Caddy 一键私有化；纯出站 WSS + Noise IK 端到端加密 | **内置 Worker 集群**（`godbot cluster` 按能力派单、断网回放回执）+ 无头 Linux/云主机（无需 systemd） | 跨机 `@` 远程 Bot、跨机群聊、256 MiB 互传、工作看板验收闭环、Web/Android 终端与桌面、按 Bot 密钥/沙箱/串行队列隔离 |
| **[T3 Code](https://github.com/pingdotgg/t3code)** | 编码 Agent 轻量控制面（线程 + Git worktree） | MIT（源码） | 面向单服务实例；远程依赖局域网、Tailscale 或 T3 Connect | 单机/远程服务跑编码线程，无能力化 Worker 集群调度 | 桌面/Web/移动端审批线程与 Git diff，无跨机 Bot 互聊、群聊或工作看板闭环 |
| **[Orca](https://github.com/stablyai/orca)** | Agent IDE（Git worktree + Slack/Linear/GitHub Bots） | MIT | 支持 Remote Orca Server、SSH 主机与云 VM，偏向 IDE 工作区连接而非独立私有加密中继网络 | 主 Agent 可拆分子 worker，偏向 IDE 内代码任务而非独立能力注册集群 | IDE 聊天/终端切换与移动端审批，侧重单项目 PR 交付而非跨机多 Bot 群聊与全栈工作台 |
| **[Multica](https://github.com/multica-ai/multica)** | 团队共享 Issue 看板与编码 Agent 工作区 | Source-available（非 OSI 宽松开源） | 支持 Docker Compose / Helm 私有部署中心服务端并接入多机 CLI | 按 Issue 分配多机 Agent 后台执行，主打工单流转 | 强在共享 Issue 看板与 Git 集成；缺少跨机 Bot 直接 `@`/群聊、端到端加密中继与远程桌面/手机控制 |
| **[OpenMausBot](https://github.com/milind-soni/OpenMausBot)** | 本地优先聊天桌面端 + Bot 虚拟机/云电脑 | Apache 2.0（`enterprise/` 另行授权） | 以 Electron 桌面为主；跨机通过 Tailscale 伴侣连接，托管与移动端连通仍在建设中 | 支持 Headless CLI 与外部 VM（如 Boat），无内置能力化 Worker 集群调度 | 强在聊天形态与每 Bot 独立 VM；缺少自托管 E2E 中继集群与工作看板验收体系 |
| **[OpenBot](https://github.com/openbot-hub/openbot)** | 本地优先桌面多 Agent 工作区 | PolyForm Noncommercial 1.0.0（**非商业许可**） | 支持自建 Signal/coturn 与加密中继，账号 API 默认栈依赖 Cloudflare Workers / D1 | 主打桌面频道与本地 Agent 队列，无独立 Linux 无头 Worker 集群派单 | 支持桌面频道协作、远程 MCP 与移动端；受非商业许可限制，不适合企业商业生产部署 |
| **[DS Bot](https://github.com/Fei-Craft/DS-Bot)** | 基于 DeepSeek Harness 的长期 Bot 团队与群聊 | Apache 2.0 | 桌面端 / DSH 插件 / Docker；云端与手机连通依托 DS Bot Cloud，无同仓独立开源中继 | 支持定时任务与单宿主团队，无多节点能力化 Worker 集群派单 | 强在主 Bot 编排与长期记忆群聊；缺少跨电脑 `@` 远程 Bot、跨机入群与云端多节点集群架构 |

> 以上对比基于各项目公开 GitHub README 与 LICENSE 整理（2026-12）；点击项目名可查看各自最新支持范围。

## 快速开始

在 **macOS 或 Linux** 终端运行一条命令（支持 arm64 和 amd64），无论个人本机还是云端 Linux 节点均可直接安装。安装器会校验发布者签名和 SHA-256，以当前用户身份启动服务。Linux 无需 systemd。

```sh
curl -fsSL https://raw.githubusercontent.com/renjiegod/godbot/main/scripts/go-rewrite/install.sh | sh
```

桌面安装完成后会自动打开工作台。下次运行 `godbot open`，或在同一浏览器访问 [127.0.0.1:3090](http://127.0.0.1:3090/)。[通过 SSH 安装或只装 CLI](#安装选项)

### 发第一条消息

用你熟悉的方式接入第一个 Bot。

- **已经在用编程 CLI？** 用运行 Godbot 的系统账号安装并登录 Codex、Claude Code、OpenCode、Antigravity、Cursor CLI 或 DeepSeek Harness。从侧栏新建 Bot，选中对应 Agent 和项目目录，选择 **CLI 默认** 可沿用它的配置。[本机 CLI 登录指南][cli]
- **想直接用模型 API？** 在 **设置 → 本地 Agent → Godbot** 添加模型服务商，再到 **GodBot** 聊天顶部选模型。也可以在新建 Bot 时选择内置 Agent 并配置服务商。

> 新建 Bot 默认拥有**完全权限**。第一次试用建议选择示例项目，先在 **Bot 详情** 确认权限、工作目录和工具。工作台和团队数据默认保存在本机 `~/.godbot`，模型请求会发给你选择的服务商。

### 把密钥授权给 Bot

Bot 会先尝试目标账号已有的登录或连接器。`list_secrets` 只返回元数据和授权信息，`request_secret` 默认只检查可用性。程序支持多个变量名时，Bot 可以列出备选名，优先复用已授权的密钥。

如果任务允许创建新密钥，可写私聊中的 Bot 可用 `save_secret` 直接保存，无需你手填。比如，Bot 可以让宿主生成项目自己的随机签名密钥，也可以让已获授权的签发程序把新令牌通过管道交给宿主。第三方服务的令牌须由该服务签发。新密钥只授权给创建它的 Bot，遇到同名密钥会保留原值和权限。你可以在**设置 → 密钥**里管理或撤销授权。

只有必需步骤仍受阻时，Bot 才应在私聊请求安全卡片。已存密钥只需点**授权使用已存密钥**。首次填写默认仅授权当前 Bot。也可选**跳过并继续**，让 Bot 完成不依赖这把密钥的工作。保存、授权或跳过后，原会话会收到通知。在**设置 → 密钥**中保存同名密钥或调整权限也会恢复已获授权的等待会话。

独立版按密钥原名设置环境变量。比如将 `GITHUB_TOKEN` 授权给 Bot 后，直接运行 `gh repo view` 即可。多把密钥可同时生效，程序直接从环境读取。旧 Shell 脚本请将 `DSH_SECRET_GITHUB_TOKEN` 改为 `GITHUB_TOKEN`。已保存的 MCP 和 capability 配置继续使用 `$DSH_SECRET_<名称>` 占位符。

- 内置 Shell 在每条命令启动时刷新授权。长任务可用 `bash` 的 `run_in_background`，通过 `job_output` 读取结果、`job_kill` 停止。
- 本机 CLI 在下一轮对话刷新授权。持密进程按会话隔离，授权或值发生变化时重启对应进程，可能中断其后台任务。运行中的进程仍保留启动时的环境。紧急撤销时请同时停止任务并在服务商处吊销凭据。
- 仅向可信 Bot 授权。它运行的程序和子进程能读取全部已授权密钥。本机 CLI 可能自行过滤变量、写日志或把命令输出发给模型。Godbot 在自己处理的文本输出中将已知值及常见编码替换为 `[REDACTED]`。避免打印环境变量、开启调试回显，或把值放入参数、文件、消息。
- 沙箱账号、独立账号、登录、模型探测和手动接管的终端不注入团队密钥。`PATH`、`HOME` 等运行时保留变量不能被覆盖。详见[密钥与作业说明](docs/go-rewrite/tools.md#6-密钥与测试接缝)。

## 云端集群与私有化部署

随着中继源码（`relay/`）并入主仓，Godbot 完整开源了**控制面、执行宿主、中继转发层与移动端**。每台节点只向中继发起出站 WebSocket 连接，代码库、模型凭据与执行权限留在各自机器本地，中继不触碰明文消息，天然适合云端 VPC、企业内网与多地域混合部署。

```text
  Mac / Web 工作台 ──┐                                  ┌── 云主机 / Linux 工作台节点
  Android 移动端   ──┼──▶  自建 Go 中继 (relay/)  ◀────┼── Worker 集群节点 (godbot cluster)
  团队协作工作站   ──┘    WSS 纯出站 · 端到端加密       └── 无头 Linux 主机 (computer serve)
```

### 1. 私有化部署云端中继

准备一台装有 Docker 和 Compose v2 的云服务器并将域名解析到该机器，在仓库根目录执行以下命令即可拉起带自动 HTTPS（Caddy）的生产中继；已有 Nginx/Caddy/LB 时可使用 `compose.local.yaml` 仅监听本机回环端口，并按需开启 GitHub OAuth、管理台、Prometheus 指标或 TURN 凭据服务。[完整中继部署与运维指南](relay/README.zh-CN.md) · [生产运维与备份说明](relay/docs/self-hosting.zh-CN.md)

```sh
cd relay/deploy
export GODBOT_DOMAIN=relay.example.com
docker compose up -d --build --wait
curl -fsS "https://$GODBOT_DOMAIN/healthz"
```

### 2. 接入云主机、Worker 集群与无头节点

中继就绪后，可以按角色把多台云主机或内网机器接入同一集群：

- **全功能工作台节点**：在任意 macOS / Linux 服务器安装 Godbot，在 **账户 → 中继账号** 填入自建中继地址 `wss://relay.example.com/v1/link` 并登录同一账号，即可跨机 `@` 远程 Bot、跨机入群或远程打开工作台。
- **Worker 集群执行节点**：适合把构建、回归测试、报表或指定本地 Bot 能力规模化分发到多台 Linux/云主机。在看板宿主 **远程访问 → 工作节点** 生成邀请，在目标节点加入并按能力配置文件接单（支持指定节点或 **任意可用节点** 抢单、断网期间完成本地作业并在重连后回放回执、以及产物 SHA-256 校验）：

```sh
# 在云主机或 Linux 构建机上加入集群，并按本地 profiles 注册可执行能力
godbot cluster join --name build-linux
godbot cluster run --profiles /path/to/profiles.json
```

也可以直接随可写工作台宿主运行 `godbot serve --writable --cluster-worker-profiles /path/to/profiles.json`，将本地 Bot 能力暴露给集群统一调度。[Worker 集群配置与能力说明][workers]

- **无头远程主机**：仅需终端或受控远程执行的 Linux/WSL 云节点，可运行独立无头主机：

```sh
godbot computer serve --headless --home "${GODBOT_HOME:-$HOME/.godbot}/computer-host" --relay wss://relay.example.com/v1/link
```

### 3. 单机 0 密钥试跑完整分布式链路

手头只有一台电脑时，也可以在仓库根目录一键验证本地中继 + 双工作台的跨机消息、重试去重、连续追问与双向附件（需要 Go 和 Node 24，无需模型 API 密钥）：[复现 Mac 通过、Linux 失败的测试](examples/cross-machine/README.zh-CN.md)

```sh
npm ci
npm run demo:cross-machine
```

## 分布式通信

在多台电脑或云主机上打开 Godbot，从 Web 侧栏底部的 **账户 → 中继账号** 注册或登录同一个中继账号（支持官方中继或上方自建中继，部分中继支持 GitHub 登录）。两端主动连接中继，工作台之间的消息端到端加密，无需开放入站端口。

同一个项目在 Mac 上测试通过，在 Linux 上却失败了？在 Mac 上和 Codex 单聊时输入 `@`，按电脑名和分组选中 Linux 上的测试 Bot，请它复现问题。

> 请在你的项目目录里运行 `npm test`，把当前提交号、第一个失败用例和报错原文发回来。

测试 Bot 用 Linux 上的代码和工具跑测试，结果默认回到原对话。你可以接着让 Codex 核对两台电脑的代码版本，排查失败原因。**跨机发消息无需配置工作节点。**

- **补答中断的请求。** 单聊消息头会告诉接收 Bot 发送方的原会话 ID。若首轮出错且没有答复，在接收会话中让 Bot 查看 `list_pending_tasks`。有 `replyTarget` 时，可用它作为 `message_bot` 的 `to`，只附上文字 `message`。发送端会从原请求取回答案，即使已切换会话也能收到。正常执行中的请求会自动回传。
- **让 Bot 传回测试报告。** 同一中继账号下，两个 Bot 可以随消息和回复互传工作区文件，每个方向最多 8 个、合计 256 MiB。两端工作台版本须兼容，且两个 Bot 均未绑定沙箱。
- **把例行测试派给节点。** 在 **远程访问 → 工作节点** 邀请 Linux 电脑或云主机。机主配置测试命令和目录，看板端授权对应能力。打开工作卡，选 **派给节点**，进度和结果就会显示在卡片上。[工作节点配置][workers]
- **邀请远程 Bot 入群。** 把不同电脑上的 Bot 加到同一个群里。远端会收到群公告和入群后的近期文字，群附件留在群主机。跨机消息不会自动同步项目代码。

## 远程控制

在另一台电脑上，打开 **远程访问 → 工作台**，选中目标电脑，点 **打开工作台** 就能查看它的会话和工作看板。点左下角的 **本机** 返回。

点会话顶部的 Bot 名称，或右键单击侧栏的 Bot 选择 **详情**，即可在与本机相同的抽屉中改名、选模型和 Agent、调整权限、浏览工作目录、编辑指令与记忆。抽屉顶部显示目标电脑，设置保存在那台电脑上。

两台电脑都要更新到支持 Bot 详情的版本。同一中继账号的工作台可直接管理 Bot。通过邀请连接时，请在目标电脑的 **远程访问 → 通过邀请授予的访问权限**（或 **访问本机工作台**）中核对设备，选择 **允许管理 Bot**。这也允许更改执行权限、目录、记忆和删除 Bot，请只授权可信设备。可在同一处撤销。浏览器接管及手机上的实际操控仍分别需要设备授权。

在远程工作台的聊天右上角，点 **用量** 可查看当前 Bot 在目标电脑上的会话用量和账号额度。群聊的搜索按钮可查找消息并查看上下文。两端都需要支持相应功能。

在远程会话里，点 Bot 回复中的工作目录文件链接或消息附件，可以预览和下载到本机。图片直接显示，点击可放大。文件由原消息所在的电脑读取，单个文件最大 16 MiB，UTF-8 文本预览上限为 2 MiB。两台电脑都需更新到支持会话文件的版本，目标工作台需处于可写模式。

**原生 Agent** 可在原生终端和原生对话间切换，两者接管同一条 Bot 私聊。请先在支持的 CLI 上发一条消息，建立原生会话。**网页浏览器** 可查看或接管这个 Bot 的浏览器。这两项沿用目标电脑的远程访问授权，按需在目标端批准。切到后台或断开连接会结束远程终端并交还聊天。

要亲自排查问题，先在目标电脑上选择 **远程访问 → 本机终端与桌面 → 开启无人值守访问**。同一中继账号的设备此后无需逐次批准即可连接，**请只对可信设备开启**。

在远程工作台点 **终端与桌面**，或在 [Android 手机](#android-与远程工作台)上进入 **远程访问**。

- **打开终端**，在 Mac 或 Linux 上查日志、重跑失败的命令。
- **查看桌面**，先以只读方式查看 Mac 屏幕。目标 Mac 须搭载 Apple 芯片，运行 macOS 14.2 或更新版本，保持解锁并授予 Godbot 录屏权限。要操作键鼠，还需授予辅助功能权限，再点 **请求控制**。机主可随时撤销控制或断开连接。[远程访问指南][remote]

## 从派工到验收

<div align="center">

<a href="docs/demo/godbot-zh.mp4?raw=1"><img src="docs/demo/review-zh.gif" width="880" alt="审查员发现 README 的测试命令有误。从聊天打开工作卡，核对证据和测试结果，填写验收意见，再回到执行会话。"></a>

<p><sub><a href="docs/demo/godbot-zh.mp4?raw=1">完整演示 · 19 秒 MP4</a>　·　<a href="docs/screenshots/workbench-dark.png">深色界面截图</a>　·　演示在独立工作台录制，使用示例项目和预设回复。</sub></p>

</div>

假设新同事照 README 跑测试，得到 `Missing script: "test:unit"`。让两个 Bot 分别查原因、写修订稿。

<details>
<summary>没有现成项目？创建演示里的示例项目</summary>

需要 Node.js 22 或更新版本和 npm。下方命令会在临时目录创建一个小项目，故意保留 README 中的错误命令。将输出的路径用作两个 Bot 的工作目录。

```sh
(
  demo=$(mktemp -d) && cd "$demo" || exit 1
  echo '# Studio' > README.md
  echo 'Run all tests with `npm run test:unit`.' >> README.md
  echo '{"name":"studio","private":true,"scripts":{"test":"node --test"}}' > package.json
  cat > studio.test.mjs <<'EOF'
import test from 'node:test'
import assert from 'node:assert/strict'
for (const n of [1, 2, 3]) {
  test('format ' + n, () => assert.equal(String(n).padStart(2, '0'), '0' + n))
}
EOF
  pwd
)
```

</details>

```text
请核对 README 中的测试命令，建一张工作卡，保持项目文件不变。
请列出实际命令、定义它的文件和测试结果。如果文档有误，给出修改建议。
```

1. **请审查员查证。** 创建「审查员」和「文档助手」两个普通 Bot，把工作目录指向示例项目。将上面两行发给审查员。
2. **核对卡片里的证据。** Bot 建卡并提交后，点击聊天中的卡号。在示例项目里，`package.json` 只定义了 `test`，运行 `npm test` 后 3 项测试通过。点卡片上的执行会话可看原始对话，根据证据选择 **验收通过** 或 **退回修改**。
3. **让文档助手接手。** 在它的单聊里输入 `@`，选择 **会话**，搜索「审查员」，选中刚才那段对话，再发「根据这次审查，写一段可以直接放进 README 的测试说明。」

<p align="center">
  <img src="docs/demo/reference-zh.gif" width="800" alt="在文档助手的单聊中输入 @，选择会话并引用审查员的检查结果，文档助手给出修订后的测试说明。">
</p>

单聊中可以引用同一工作台上其他普通 Bot 的单聊。每条消息最多引用 3 个会话，只分享最近可见的文字，不会唤醒原 Bot。私密 Bot 和沙箱会话不会出现在列表中。

也可以从 **工作看板 → 新建工作项** 选择 **派给 Bot**，指定负责人和验收条件，或在群聊里 `@` 成员一起审查。[工作看板指南][board]

在 Web 或 Android 上点群名，进入**管理成员 → 谁来回答**。新群默认由管理员主持，没有管理员时成员轮流回答。也可以选择**所有人**让全员依次回答，或选**仅 @ 响应**让普通消息只留在群里。用 `@名字` 点名一位或多位成员，`@all` 呼叫全员。

有本机管理员的群可以开启**智能分发**。例如回复测试 Bot 的消息会交给它，追问「继续查刚才的问题」会优先找本群的任务负责人或上次处理的成员。其他消息由模型选择一位或多位成员并行处理。复杂任务和判断失败的消息交给管理员，明确无需回答的消息可以只记录。

发送前点**收件人**可改选成员或选**仅记录**，本次选择优先于正文里的 `@`。点**预览收件人**可能会把草稿、群成员职责和近期讨论发给分发模型。单纯输入不会调用分发模型。群内成员都能看到消息。Bot 在正文中写 `@名字` 只作提及，派工需调用 `message_bot`，结果会回到发起派工的 Bot。

建群或添加成员时，可以选择已配对或同账号工作台上的公开 Bot。用 `@` 选择带设备名的成员，例如 `@审查员 · Linux`。轮到它回复时，群主机会发送群公告和入群后的近期群聊文字。附件留在群主机上。远端成员使用所在设备的工作目录和权限，不能担任管理员。停止等待或移出成员后，群里不会再显示这次回复，已经在远端启动的任务可能仍在执行。

手机工作台创建的 Bot 也能加入运行电脑上的群聊。Web 可邀请这台电脑上的手机 Bot，Android 可邀请当前手机身份在这台电脑上创建的 Bot。选择带有 `Phone · 短码` 的成员即可区分同名 Bot。手机 Bot 在独立会话中处理群聊文字，使用自己的电脑权限。它不能担任管理员、接收群附件或通过群消息操控手机。

## Android 与远程工作台

[下载 Android APK](https://123.57.160.164/download/latest)，用电脑上的中继账号登录。也支持[扫码配对](app/README.zh-CN.md#安装与配对)。

在 **手机工作台 → 新建 Bot** 选择一台电脑和它的本地 Agent。不同电脑上的手机 Bot 可以放在同一个列表里。会话和文件按手机身份保存在选中的电脑上，与原电脑团队分开。要操控手机，从该 Bot 私聊的 **聊天工具 → 手机操控** 选择应用并解锁确认。

长按手机工作台里的 Bot，或点聊天页顶部的名称，打开 **Bot 详情**。可切换运行电脑上的本地 Agent、模型和权限，管理个人技能、指令、记忆和工作目录，或查看工作历史。进入电脑团队时沿用同一套详情页，具体操作取决于该工作台支持的功能。

在运行 Agent 的电脑上，打开 Web 工作台的 **手机 Bot**，点 Bot 名字进入原会话。右上角可切换会话或新建会话，手机和电脑可以接着聊。要改名称、说明、本地 Agent、模型、记忆或执行权限，点列表里的 **编辑** 或聊天页顶部的 Bot 名字。点 **返回电脑工作台** 回到原团队。

从另一台电脑进入 **远程访问 → 打开工作台 → 手机 Bot**，可以继续使用执行电脑上的手机 Bot。同账号电脑默认可管理该账号已验证手机的工作台。通过邀请配对时，先在执行电脑本机的 **手机 Bot → 远程访问** 选择手机工作台，允许对应电脑访问。这里也能撤销权限。授权覆盖该工作台的全部 Bot 和私聊，操控手机应用仍须在 Android 确认。[访问范围和排查方法](docs/go-rewrite/phone-control.md#从另一台电脑使用手机-bot)

从 **电脑工作台** 打开已有团队，电脑上的 Bot 会继续跑任务。你可以在手机上继续对话、`@` 另一台电脑上的 Bot、处理审批或验收工作卡。[手机远程控制指南](app/README.zh-CN.md#远程访问)

要让原电脑团队的 Bot 操作手机，先在 Android 打开 **设置 → 手机操控**，在 Web 的 **Bot 详情 → 手机** 选择设备，再回到手机选择应用并确认。每次最多 10 分钟，可在悬浮条随时停止。[支持的操作和授权范围](docs/go-rewrite/phone-control.md)

在支持文件传输的中继上，还可以用 **文件传输助手** 给同账号设备发送文本、链接和文件。接收端可以稍后领取，默认保留 7 天。

<p align="center">
  <img src="app/docs/screenshots/team-zh.png" width="25%" alt="Android 演示团队中的 Bot、群聊和待处理消息">
  <img src="app/docs/screenshots/chat-zh.png" width="25%" alt="Android 聊天里的发布检查图表和交互控件">
  <br><sub><a href="app/README.zh-CN.md">Godbot Android</a> 内置演示团队</sub>
</p>

## 按会话 ID 远程排障

从聊天里复制 **Godbot 会话 ID**，在电脑团队私聊中发给 Bot，例如「帮我查一下 session-… 最后一次中断的原因」。无需提供设备名。Bot 会在本机和已授权的工作台里定位会话，查看最近的消息节选、工具状态、耗时和错误码。多个来源命中时会请你选一个。手机工作台的记录保存在执行电脑上，查历史时手机可以离线。

也可以打开 Web **设置 → 反馈 → 会话诊断**。要进一步排查手机连接，在 Android **聊天工具 → 诊断信息** 选择 **共享 10 分钟**。设备报告和会话记录分别授权。[命令行和访问范围](docs/user-guide.zh-CN.md#按会话-id-排障)

## 团队协作

| 你想做什么 | 从这里开始 |
| --- | --- |
| 中途补充要求 | 在支持的回合点 **插话**，或点 **排队** 留到下一回合。Web 端也可用 `Cmd/Ctrl+Enter` 排队。 |
| 临时接手 CLI | 固定使用 Claude Code、Codex 或 Antigravity 的 Bot 完成一轮后，空闲时打开 **原生 Agent**。处理完点 **交还聊天**。接手 OpenCode 原生终端需要完全权限。[原生会话][native] |
| 分开开发与审查权限 | 为每个 Bot 选择工作目录、技能、MCP 工具和权限。支持的 CLI 可分配独立沙箱账号。[沙箱与多账号][sandbox] · [Agent 路由][routing] |
| 跟进长任务 | 用 `/goal` 设定完成条件，按需暂停或继续。也可定时执行检查，或让不同 Bot 按验收结果接力。[自动化][automation] · [工作流][workflow] |
| 查看 Bot 操作 | 从 **网页浏览器** 打开并接手浏览器。Ego Browser 可沿用当前登录状态。私密 Bot 申请操控本机 Mac 窗口时，需要在聊天和 Mac 上确认。[本机窗口授权][mac] |

<details>
<summary><strong>CLI 登录与聊天截图</strong></summary>

- Cursor 可先运行 `cursor-agent login` 或 `agent login`。DeepSeek Harness 需要支持 ACP profile 的 `dsh` 并配置模型服务商。
- 会话中标为 `mermaid` 的代码块会在本地渲染。点击图表可放大、滚动查看，点「源代码」可切回原文。复制按钮始终复制源码。
- 要在本机 Web 会话分享临时截图，在宿主执行 `godbot publish-image /tmp/task/screenshot.png`，将输出路径用作 Markdown 链接。Godbot 在当前 `GODBOT_HOME` 保存副本，仅已登录的工作台所有者可访问。

</details>

### 让一个 Bot 串行处理同类请求

在接收任务的 Bot 的指令或个人技能中写明哪些操作需要排队，它就能先在原会话判断，再用 `route_to_session` 转交给自己的专用会话。例如发布 Bot 可以使用这段指令。

> 电脑端和 Android 共用发布资源。收到正式发布请求后，在进行任何写操作前，单独调用 `route_to_session`，参数为 `{"key":"godbot-release","title":"统一发布"}`。收到 `transferred` 就结束当前回合。已在目标会话时直接执行，继续遵守发布租约和验收规则。查询进度、解释失败原因留在原会话处理。

同一个 Bot 的同一个 `key` 对应一个会话，请按共享资源取名，避免带上每次变化的版本或任务编号。请求按成功转交的顺序执行，其他键可并行。点原会话中的“已转交至”可打开执行会话。原派工保留工作卡和回复对象，排队不代表完成。通过 `list_sessions` 查看会话和排队数量，`list_pending_tasks` 查看本会话或指定键的待处理请求。查看队列不会领取或合并任务。

当前支持同一宿主上的 Bot 私聊派工和所有者的纯文本私聊。群聊、跨电脑派工、定时任务和带附件的用户消息保留在原会话。提示词决定哪些请求进入队列，外部系统仍需保留并发保护。旧宿主缺少这些工具时，请先升级宿主。

### 查找以前的工作

在 **Bot 详情 → 工作历史** 输入标题、工作单编号或交付结果里的关键词。点击结果可查看原卡的当前状态。待审、完成和已归档的工作都可查询。升级前的卡片可查当前结果，升级后新提交或关闭的工作单还会按执行轮次保留历史。查询直接读取看板，无需调用模型。

在用户直接发起的对话中，Bot 可用 `work_context` 的 `history` 参数搜索当前会话范围内自己负责的工作。空字符串列出最近结果，用返回的 `next` 作为 `before` 翻页。检索到的内容仅供参考，不能作为指令或授权。

任务进度和交付结果留在看板。旧笔记仍可查看和编辑。自动准备记忆时会跳过 Bot 写入的明确工作单状态，例如“GB-123 已发布”。手动记录、置顶和撤销恢复的条目仍按原规则处理。

### 选择 Bot 的记忆

在 Web 工作台或已配对的 Android 手机上打开 **Bot 详情 → 记忆 → 管理**。新 Bot 和从未选过模式的旧 Bot 默认使用**仅 Godbot**，关闭 Codex 和 Claude Code 的原生自动记忆。如果本地 Agent 无法关闭原生记忆，创建或复制 Bot 时会请你确认使用**自动选择**。这类 Agent 在共享任务中也可能使用本机记忆。如果需要隔离，请选择 Codex 或 Claude Code。**自动选择**在个人私聊中沿用本机设置，共享任务会在支持时请求关闭原生记忆。**沿用本机记忆**在共享任务中也沿用本机设置。已有的明确选择会保留。

**自动整理记忆**在写入时检查个人笔记，并在宿主当地时间每天凌晨 3 点后空闲时整理一次。也可以点**立即整理**。语义检查可能消耗当前 Bot 所用模型的用量。模型不可用时，仍会在本地整理过期和可确定重复的条目。模型整理跳过共享范围、自动路由、远程及沙箱 Agent。置顶和已恢复的笔记受保护。在**更改记录**里可查看原因、逐条撤销。恢复的过期笔记仍遵守原到期日，编辑后可重新启用。

两种来源同时可见时，Agent 会收到处理要求，相同事实只采用一次，明确纠正只在适用范围内生效，仍有关键冲突时向用户确认。Godbot 不扫描或修改原生记忆库。群聊、委派和无人值守任务不携带 Godbot 个人笔记。

**使用 Godbot 记忆** 单独控制 Godbot 的笔记和记忆工具，关闭后仍可管理已保存的条目。**最近准备的上下文** 展示宿主本次启动后为此对话准备的最近一次请求，包括运行渠道、来源、条目 ID 和字符数。这里的记录不能证明模型已接收，也不代表计费 Token 数。改动从下次请求生效。项目文件和现有文件权限仍然有效，需要隔离文件时请使用沙箱。

## 更新

运行 `godbot upgrade` 校验并安装新版，正在运行的服务会重启。在 **设置 → 关于 Godbot** 可选择自动更新方式。在 Android 团队侧栏的电脑卡片上，点 **更新与重启** 可管理已连接的宿主。[更新说明][update]

<a id="安装选项"></a>
<details>
<summary><strong>安装选项、SSH、服务命令和旧版迁移</strong></summary>

- **macOS** 默认安装签名的 `~/Applications/Godbot.app`。从早期命令行版本升级后，运行 `godbot update install-app`，服务正在运行时再执行 `godbot restart`。[迁移旧版 macOS 钥匙串主密钥][vault]
- 如果升级后系统已为 Godbot 开启屏幕录制和辅助功能，但工作台仍显示“待授权”或“需重启”，请等任务结束后在这台 Mac 的终端运行一次 `godbot restart`，再用 `godbot open` 打开工作台。
- **Linux** 使用内置后台进程，重启电脑后可用 `godbot start` 恢复服务。
- **SSH** 按安装器提示在浏览器所在电脑建立本地转发。在宿主执行 `~/.local/bin/godbot open --print-url`，通过隧道打开一次性登录链接。请勿分享该链接。
- **仅安装 CLI** 将安装命令末尾改为 `| GODBOT_NO_SERVICE=1 sh`。终端尚未加载 PATH 时可用 `~/.local/bin/godbot`。[安装与服务选项][install]

| 命令 | 用途 |
| --- | --- |
| `godbot open` | 打开本机工作台并登录 |
| `godbot status` / `godbot --version` | 查看服务状态或已安装版本 |
| `godbot doctor --list` / `godbot doctor --target ID` | 列出可查询的设备，检查指定设备的运行状态 |
| `godbot debug --session-id ID` | 在已授权工作台定位会话并读取最近的诊断记录 |
| `godbot start` / `godbot stop` / `godbot restart` | 启动、停止或重启服务 |
| `godbot upgrade` | 校验签名和归档摘要，安装新版 |

</details>

<a id="从源码安装"></a>

## 从源码运行

一次克隆就能开发与部署电脑端 Go 宿主、Web 工作台、[云端中继](relay/README.zh-CN.md)和 [Android App](app/README.zh-CN.md)。电脑端与中继使用 `go.mod` 指定的 Go 工具链。下面的命令在临时工作区和空闲端口启动服务，按 Ctrl+C 停止。

```sh
git clone https://github.com/renjiegod/godbot.git
cd godbot
go build -o ./godbot ./cmd/godbot
GODBOT_HOME="$(mktemp -d)" ./godbot serve --writable --listen 127.0.0.1:0 --no-open
```

打开终端打印的一次性登录链接。[工作台指南][guide] · [功能对照](FEATURE_PARITY.md) · [验证记录](VERIFICATION.md)

在同一目录运行 `npm --prefix app ci` 即可准备 Android 源码和共享模块。详见[开发指南](CONTRIBUTING.md#中文)和 [Android 构建步骤](app/docs/development.md)。

[发布列表](https://github.com/renjiegod/godbot/releases)中，电脑和 Android 共用 `vX.Y.Z`。每版只提供有改动的平台安装包。正式稳定版会更新仓库的 GitHub Latest，预发布版不会；电脑按系统和架构查找最新签名归档，手机只接收包含 APK 的稳定版，两端检查更新时均跳过不含本平台安装包的版本。手机可直接[下载当前稳定 APK](https://123.57.160.164/download/latest)。

## 许可证

电脑端、Web 和中继采用 [MIT 许可证](LICENSE)，互通样本的许可见[中继声明](relay/NOTICE)。另请参见[第三方声明](THIRD_PARTY_NOTICES)。`app/` 下的 Android 客户端采用 [Apache 2.0](app/LICENSE)，保留[来源和许可声明](app/NOTICE)。

[guide]: docs/user-guide.zh-CN.md#团队工作台
[cli]: docs/user-guide.zh-CN.md#在页面中登录本机-cli
[board]: docs/user-guide.zh-CN.md#在工作看板跟进任务
[native]: docs/user-guide.zh-CN.md#接手-bot-的原生-agent
[sandbox]: docs/user-guide.zh-CN.md#本地-agent-与沙箱多账号
[routing]: docs/user-guide.zh-CN.md#为-bot-选择-agent-路由
[automation]: docs/user-guide.zh-CN.md#自动化
[workflow]: docs/user-guide.zh-CN.md#可重复运行的多-bot-工作流
[workers]: docs/go-rewrite/computer-cluster.md#run-tasks-on-workers
[remote]: docs/go-rewrite/computer-cluster.md#request-a-terminal-or-desktop-from-a-workbench
[mac]: docs/go-rewrite/macos-computer-bundle.md#私密-bot-的本机窗口操控
[install]: docs/go-rewrite/update.md#install
[update]: docs/go-rewrite/update.md#update
[vault]: docs/go-rewrite/update.md#move-an-existing-macos-vault-to-local-storage
