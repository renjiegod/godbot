<div align="center">

<img src="src/host/assets/godbot-icon-936d999aa57c.svg" width="76" alt="">

<h1>Godbot</h1>

<p><strong>让 Codex 写代码，Claude Code 做审查，出门后用手机接着跟进。</strong></p>

<p>Godbot 是运行在你电脑上的 AI 编程工作台。把常用的 Agent 拉进同一个群，<br>在工作卡上核对测试结果，点一下就能回到执行任务的那段对话。</p>

<p><strong><a href="#快速开始">快速开始</a></strong> · <a href="#从派工到验收">跟着演示试一次</a> · <a href="#android-与远程工作台">Android 与远程访问</a> · <a href="https://github.com/renjiegod/godbot/releases">发布版本</a> · <a href="README.en.md">English</a></p>

<a href="docs/demo/godbot-zh.mp4?raw=1"><img src="docs/demo/review-zh.gif" width="880" alt="审查员发现 README 的测试命令有误。从聊天打开工作卡，核对证据和测试结果，填写验收意见，再回到执行会话。"></a>

<p><sub><a href="docs/demo/godbot-zh.mp4?raw=1">完整演示 · 19 秒 MP4</a>　·　<a href="docs/screenshots/workbench-dark.png">深色界面截图</a>　·　演示在独立工作台录制，使用示例项目和预设回复。</sub></p>

</div>

## 快速开始

在 **macOS 或 Linux** 终端运行一条命令，支持 arm64 和 amd64。安装器会校验发布者签名和 SHA-256，以当前用户身份启动服务。Linux 无需 systemd。

```sh
curl -fsSL https://raw.githubusercontent.com/renjiegod/godbot/main/scripts/go-rewrite/install.sh | sh
```

桌面安装完成后会自动打开工作台。下次运行 `godbot open`，或在同一浏览器访问 [127.0.0.1:3090](http://127.0.0.1:3090/)。[通过 SSH 安装或只装 CLI](#安装选项)

### 发第一条消息

用你熟悉的方式接入第一个 Bot。

- **已经在用编程 CLI？** 用运行 Godbot 的系统账号安装并登录 Codex、Claude Code、OpenCode、Antigravity、Cursor CLI 或 DeepSeek Harness。从侧栏新建 Bot，选中对应 Agent 和项目目录，选择 **CLI 默认** 可沿用它的配置。[本机 CLI 登录指南][cli]
- **想直接用模型 API？** 在 **设置 → 本地 Agent → Godbot** 添加模型服务商，再到 **GodBot** 聊天顶部选模型。也可以在新建 Bot 时选择内置 Agent 并配置服务商。

> 新建 Bot 默认拥有**完全权限**。第一次试用建议选择示例项目，先在 **Bot 详情** 确认权限、工作目录和工具。工作台和团队数据默认保存在本机 `~/.godbot`，模型请求会发给你选择的服务商。

## 从派工到验收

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

也可以从 **工作看板 → 新建工作项** 选择 **派给 Bot**，指定负责人和验收条件。想让对方实际参与审查，可以在群聊里 `@` 成员，或在单聊里点名另一台工作台上的 Bot，让它把答复带回当前对话。[工作看板指南][board]

<details>
<summary><strong>怎么选多 Agent 工具？</strong></summary>

| 你想先了解 | 可以看看 | 在 Godbot 里试试 |
| --- | --- | --- |
| 长期协作的 Bot 团队 | [DS Bot](https://github.com/Fei-Craft/DS-Bot) 的主 Bot 与群聊 | 在群里 `@` 成员分工，在单聊里引用另一位 Bot 的单聊记录 |
| 多种本机编程工具 | [OpenBot](https://github.com/nightly-labs/openbot) 的本地桌面工作区 | 接手已有的 Codex 或 Claude Code 原生会话，处理完交还聊天 |
| Bot 操作电脑 | [OpenMausBot](https://github.com/milind-soni/OpenMausBot) 的虚拟机 | 指定私密 Bot，在获批后操作 Mac 上的应用窗口 |
| 多人共享任务 | [Multica](https://github.com/multica-ai/multica) 的团队看板 | 从手机打开电脑上的工作卡，回看证据和执行会话 |

这里按各项目 README 介绍的使用场景选例。点击项目名可查看各自最新的支持范围。

</details>

## Android 与远程工作台

电脑继续跑任务。你可以在 Android 上查看进度、回复提问和处理审批，也可以从另一台电脑打开同一支团队。

1. 在 Web 侧栏底部打开 **账户 → 中继账号**，注册或登录。支持 GitHub 的中继也可以用 GitHub 登录。
2. [下载 Android APK](https://github.com/renjiegod/godbot-app/releases/latest)，在手机上登录同一中继的同一账号，选择在线电脑。也支持[扫码配对](https://github.com/renjiegod/godbot-app/blob/main/README.zh-CN.md#安装与配对)。
3. 在另一台电脑上，选择 **远程访问 → 工作台 → 打开工作台**。左下角显示当前设备，点 **本机** 即可返回。两端主动连接中继，工作台会话在设备之间加密。

<p align="center">
  <img src="https://raw.githubusercontent.com/renjiegod/godbot-app/2508d2e0bebdca38adcf3163178783f7f5be9b0a/docs/screenshots/team.png" width="25%" alt="Android 演示团队中的 Bot、群聊和待处理消息">
  <img src="https://raw.githubusercontent.com/renjiegod/godbot-app/2508d2e0bebdca38adcf3163178783f7f5be9b0a/docs/screenshots/chat.png" width="25%" alt="Android 聊天里的发布检查图表和交互控件">
  <br><sub><a href="https://github.com/renjiegod/godbot-app">Godbot Android</a> 内置演示团队</sub>
</p>

<details>
<summary><strong>跨电脑协作、文件传输和远程桌面</strong></summary>

- **把测试派到 Linux。** 在 **远程访问 → 工作节点** 邀请节点，让机主配置测试命令并授权相应能力。在工作卡上选择 **派给节点**。[工作节点配置][workers]
- **传文件。** 同账号设备可用 **文件传输助手** 发送文本、链接和原文件，接收端可以稍后领取。需中继支持，默认保留 7 天。两台兼容宿主上直接运行的 Bot 也能随任务和回复传递工作区文件，每个方向最多 8 个文件、合计 256 MiB。
- **远程终端与桌面。** 在目标电脑的 **远程访问 → 本机终端与桌面** 开启无人值守访问后，同账号设备可直接连接，无需逐次批准。只对可信设备开启。共享桌面需要已解锁的 Apple 芯片 Mac、macOS 14.2 或更新版本和录屏权限，键鼠控制另需辅助功能权限。可随时在目标端断开或关闭访问。[远程访问指南][remote]

</details>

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
- 要在本机 Web 会话分享临时截图，在宿主执行 `godbot publish-image /tmp/task/screenshot.png`，将输出路径用作 Markdown 链接。Godbot 在当前 `GODBOT_HOME` 保存副本，仅已登录的工作台所有者可访问。

</details>

## 更新

运行 `godbot upgrade` 校验并安装新版，正在运行的服务会重启。在 **设置 → 关于 Godbot** 可选择自动更新方式。在 Android 团队侧栏的电脑卡片上，点 **更新与重启** 可管理已连接的宿主。[更新说明][update]

<a id="安装选项"></a>
<details>
<summary><strong>安装选项、SSH、服务命令和旧版迁移</strong></summary>

- **macOS** 默认安装签名的 `~/Applications/Godbot.app`。从早期命令行版本升级后，运行 `godbot update install-app`，服务正在运行时再执行 `godbot restart`。[旧版凭据迁移][vault]
- **Linux** 使用内置后台进程，重启电脑后可用 `godbot start` 恢复服务。
- **SSH** 按安装器提示在浏览器所在电脑建立本地转发。在宿主执行 `~/.local/bin/godbot open --print-url`，通过隧道打开一次性登录链接。请勿分享该链接。
- **仅安装 CLI** 将安装命令末尾改为 `| GODBOT_NO_SERVICE=1 sh`。终端尚未加载 PATH 时可用 `~/.local/bin/godbot`。[安装与服务选项][install]

| 命令 | 用途 |
| --- | --- |
| `godbot open` | 打开本机工作台并登录 |
| `godbot status` / `godbot --version` | 查看服务状态或已安装版本 |
| `godbot start` / `godbot stop` / `godbot restart` | 启动、停止或重启服务 |
| `godbot upgrade` | 校验签名和归档摘要，安装新版 |

</details>

<a id="从源码安装"></a>

## 从源码运行

按要构建的[稳定版标签](https://github.com/renjiegod/godbot/releases)检出源码，使用该版本 `go.mod` 指定的 Go 工具链。下面的示例在临时工作区和空闲端口启动，按 Ctrl+C 停止。

```sh
git clone --depth 1 --branch v1.1.89 https://github.com/renjiegod/godbot.git
cd godbot
go build -o ./godbot ./cmd/godbot
GODBOT_HOME="$(mktemp -d)" ./godbot serve --writable --listen 127.0.0.1:0 --no-open
```

打开终端打印的一次性登录链接。[工作台指南][guide] · [功能对照](https://github.com/renjiegod/godbot/blob/v1.1.89/FEATURE_PARITY.md) · [验证记录](https://github.com/renjiegod/godbot/blob/v1.1.89/VERIFICATION.md)

## 许可证

Godbot 采用 [MIT 许可证](LICENSE)。第三方组件沿用各自的许可证，详见[第三方声明](THIRD_PARTY_NOTICES)。

[guide]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#团队工作台
[cli]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#在页面中登录本机-cli
[board]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#在工作看板跟进任务
[native]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#接手-bot-的原生-agent
[sandbox]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#本地-agent-与沙箱多账号
[routing]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#为-bot-选择-agent-路由
[automation]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#自动化
[workflow]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/user-guide.zh-CN.md#可重复运行的多-bot-工作流
[workers]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/computer-cluster.md#run-tasks-on-workers
[remote]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/computer-cluster.md#request-a-terminal-or-desktop-from-a-workbench
[mac]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/macos-computer-bundle.md#私密-bot-的本机窗口操控
[install]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/update.md#install
[update]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/update.md#update
[vault]: https://github.com/renjiegod/godbot/blob/v1.1.89/docs/go-rewrite/import.md#move-an-existing-macos-vault-to-local-storage
