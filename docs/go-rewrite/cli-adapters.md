# 本地 CLI 适配与验收

本页记录独立 Go 宿主的四个固定引擎。Web 与已配对 Android 通过同一宿主操作。自动路由、远端工作台和沙箱各自有更窄的权限范围。

## 兼容矩阵

下表的版本来自 2026-12-18 在 macOS arm64 的隔离测试。Codex、Claude Code 和 OpenCode 使用临时账号目录与本机回环模型。Antigravity 使用真实二进制做协议握手，回合、提问、子任务和分叉使用协议测试程序。没有使用付费云账号，也没有向真实团队发送任务。

| 引擎 | 已测版本 | 原生交互和追加 | 历史与分叉 | 兼容边界 |
| --- | --- | --- | --- | --- |
| Codex | 0.177.3 | app-server 同步问题和异步问题，单回合权限，MCP 确认，按活动回合追加 | thread/read 校验工作目录，thread/fork 创建独立会话 | 问题可用性取决于 CLI 的模式和配置。测试用临时配置允许默认模式提问，宿主不会改写用户配置 |
| Claude Code | 2.1.334 | AskUserQuestion 单选、多选和补充文字，ExitPlanMode 计划审批，撤回请求，流式追加 | 读取对应项目的 JSONL。首次在分叉里发消息时用 --fork-session、固定目标 UUID 和 --resume-session-at | 只有可核对的已完成回复可作分界。过长而无法完整展示的计划退回重新提交 |
| OpenCode | 1.19.6、2.6.1 | ACP 表单、子会话与重试事件，运行中输入排队 | 分别读取 1.x、2.x 的 SQLite 表。用 session/list 校验原会话和 session/fork 返回的新会话 | 两版都实测了限制模式、工具拒绝、历史、分叉及恢复。1.x 仅在确认同一用户输入、同一目录、末次用量吻合时补齐多次调用。2.x 直接使用回执总量 |
| Antigravity | 1.5.30 | 仅在声明支持时追加系统指令、音频和嵌入文档。1.5.0 起启用运行中追加，1.5.26 起允许预加载已接入的 Godbot MCP | 校验本机会话库中的目录归属后读 transcript.jsonl，按 list 和 fork 能力分叉 | 版本未知时保留排队。前述门槛由参考实现和协议测试校验，未逐版登录云服务 |

## 操作规则

- 固定 ACP 限制模式需要引擎确认。OpenCode 对只读和工作区写入使用临时配置，不修改用户文件。已有沙箱账号仍需宿主核对程序、账号、目录和挂载。没有验证虚机中的实际登录。
- 限额、拒答、取消、截断与未知结束原因分开记录。OpenCode 和 Antigravity 在没有正文、工具、有效用量或维护操作时报告空回合。重试进度不延长失去响应的计时。
- 同步问题只在有主人的私聊中等待。每个字段都有独立卡片 ID。旧卡不能答复或跳过新卡。URL 授权只接受通过校验的 HTTPS 地址。拒绝敏感表单、未知类型和无法展示的扩权范围。
- 恢复遇到登录失败、繁忙、错误身份或连接不确定时保留原绑定。只有确认原生记录缺失才进入有限回放。依赖团队工具的任务拒绝无工具运行。普通会话如降级会有执行记录。
- 在会话菜单点“分叉原生会话”或“仅复制近期文字到新会话”。前者沿用引擎分叉，后者下一次发送时由宿主回放。两种方式都保留原会话，复制当前分段中最近的对话文字，最多 12 条、24 KiB。较长的最后一轮以 […] 标出省略。宿主不复制待办、审批、定时任务、工具回执、附件句柄及运行时记忆到副本。原生引擎会按自己的分叉语义保留历史。
- 仅允许宿主所有者在当前空闲的本机固定引擎私聊中分叉。换目录、切引擎、等待审批、持有终端或仍有后台工作时不创建分支。自动路由、远程查看、沙箱及未声明支持的旧宿主保留原有会话操作。分叉没有确认成功时原会话继续可用。
- 原生历史在缺少执行详情时按已有回合的时间及文本匹配。匹配不唯一、未知结构、工作目录不一致、文件超限或路径异常时沿用宿主历史。历史读取不会恢复、接管或主动运行源会话。

## 验收入口

在宿主仓运行 go test -race ./...、npm run contracts:check、npm run build、npm run typecheck 和 npm test。进入 web 后执行 npm ci、npm run build 和 npm test，确认内嵌工作台资源和锁定构建一致。运行 node scripts/e2e.mjs --host go --suite g3 --strict 验证本地 CLI 集成。

在 Android 仓通过 GODBOT_SRC 指定已提交的宿主检出，运行 npm run sync:godbot、npm run check:godbot、npm run typecheck 及 npm test。使用独立模拟器，设置 ANDROID_SERIAL、GODBOT_RELAY_BIN、GODBOT_SRC 和 GODBOT_E2E_APK 后执行 npm run e2e:cli-adapters。该测试会清空选中模拟器上的测试 App 数据，启动隔离 Go 宿主和中继，检查两端连续答题、原生分叉、文字副本、来源标识和双向置顶。另用 npm run e2e:message-queue 验证排队与运行中追加。

验收签名产物时再指定 GODBOT_E2E_HOST_MANIFEST 和 GODBOT_E2E_HOST_PUBLIC_KEY。测试会验证签名、源码提交、启动的构建 ID 和 Web 资源摘要，同时记录 APK 摘要。正式发布还需执行发行流程中的严格套件、公开下载校验及覆盖升级。

## 对照实现

- [T3 Code 的 Antigravity 能力协商](https://github.com/pingdotgg/t3code/blob/05223d9e8151638d3f115635f4101ac145ce0ff2/apps/server/src/provider/acp/AntigravityAcpSupport.ts)与[会话目录校验](https://github.com/pingdotgg/t3code/blob/05223d9e8151638d3f115635f4101ac145ce0ff2/apps/server/src/provider/acp/AntigravitySessionFiles.ts)。
- [Orca 的 OpenCode 子会话归属](https://github.com/stablyai/orca/blob/538a6f0697616b07d31e78f92f63f18c681a164f/src/main/acp/acp-dialects/opencode-child-sessions.ts)。
- [Multica 的 ACP 结束原因处理](https://github.com/multica-ai/multica/blob/bfe43cfb14a71418ed4cb1b2abd56532631c5e82/server/pkg/agent/acp_stop_reason.go)。
