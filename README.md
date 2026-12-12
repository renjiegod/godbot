<div align="center">

<img src="src/client/assets/godbot-icon-936d999aa57c.svg" width="96" alt="">

<h1>Godbot</h1>

<p><strong>在自己的电脑上运行 AI 编程团队。</strong></p>

<p>在同一个工作台使用 Claude Code、Codex、Antigravity、Cursor CLI、DeepSeek Harness 和 Godbot 内置 Agent。用私聊或群聊沟通，在工作看板派工，验收时从卡片打开 Bot 的执行会话和交付证据。</p>

<p><strong><a href="#快速开始">快速开始</a></strong> · <a href="docs/user-guide.zh-CN.md">使用指南</a> · <a href="https://github.com/renjiegod/godbot-app#readme">Android</a> · <a href="https://github.com/renjiegod/godbot/releases">发布版本</a> · <a href="README.en.md">English</a></p>

<p><sub>macOS 和 Linux 宿主 · Web 与 Android 客户端</sub></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/workbench-dark.png">
  <img src="docs/screenshots/workbench-light.png" width="960" alt="Godbot 工作看板和一张待验收的任务卡，卡中显示负责人、验收条件和 Bot 提交的证据">
</picture>

<p><sub>演示任务「核对测试说明」已提交，等待人工验收。</sub></p>

</div>

## 快速开始

在 macOS 桌面终端或 Linux 终端里运行以下命令。支持 arm64 和 amd64，以当前用户身份安装。

```sh
curl -fsSL https://raw.githubusercontent.com/renjiegod/godbot/main/scripts/go-rewrite/install.sh | sh
```

安装器验证发布者签名和归档的 SHA-256，将 `godbot` 放入 `~/.local/bin`，启动并检查后台服务。桌面安装完成后自动打开工作台。此后用同一浏览器访问 [127.0.0.1:3090](http://127.0.0.1:3090/)。如果当前终端还没有加载 PATH 设置，可以直接运行 `~/.local/bin/godbot`。

在**远程访问**中关联 Godbot 账号后，新浏览器可以直接打开工作台地址，用该账号的密码或 GitHub 登录。首次设置或恢复访问时，在宿主电脑运行 `godbot open`。

macOS 安装会将签名的 `Godbot.app` 放入用户的「应用程序」目录（`~/Applications`）。双击它可打开运行中的工作台，原来的 `godbot` 命令和后台服务都使用包内宿主。从早期命令行版本升级后，可运行 `godbot update install-app`，有运行中的服务时再运行 `godbot restart` 切换到应用包。

Linux 新安装默认用 Godbot 自己的后台进程，无需 systemd。主机重启后可运行 `godbot start` 重新启动它。

通过 SSH 安装时，按安装器提示从浏览器所在的电脑建立本地转发，再在 Godbot 宿主运行 `~/.local/bin/godbot open --print-url`，用浏览器打开一次性登录链接。需要只安装 CLI 时，将安装命令末尾改为 `| GODBOT_NO_SERVICE=1 sh`。[安装与服务说明](docs/go-rewrite/update.md#install)

| 命令 | 用途 |
| --- | --- |
| `godbot open` | 在浏览器中打开工作台并登录 |
| `godbot start` | 启动后台服务 |
| `godbot status` | 查看本机服务状态 |
| `godbot stop` | 停止服务 |
| `godbot restart` | 重启已安装的服务 |
| `godbot upgrade` | 手动安装通过校验的新版本，并重启正在运行的服务 |

### 发第一条消息

在 **GodBot** 的聊天顶部选择模型。在 **设置 → 本地 Agent → Godbot** 配置内置 Agent 的模型服务商。从侧栏创建 Bot 时可选择 Agent 和工作文件夹，选择 Godbot 后也可以直接在表单中配置服务商。在运行 Godbot 的系统账号下安装并登录本地 CLI。模型选择器会显示该 CLI 提供的模型、思考档位和附加选项。选择 **CLI 默认** 可沿用 CLI 的配置。[在 Godbot 中登录 CLI](docs/user-guide.zh-CN.md#在页面中登录本机-cli)

使用 Cursor 时，先通过 `cursor-agent login` 或 `agent login` 登录，再选择 **Cursor CLI**。使用 DSH 时，安装带 ACP profile 的 `dsh` 并配置模型服务商，再选择 **DeepSeek Harness**。Godbot 会通过 `dsh --profile acp` 启动该 Bot 的 Agent。

把 Bot 的工作文件夹指向一个项目，试着问「这个项目用什么命令跑测试？请指出定义该命令的文件。」

Bot 在私聊中运行时，如果当前回合可以接收补充，点 **插话** 将消息交给当前回合，点 **排队** 等当前回合结束再发送。Web 也可用 `Cmd/Ctrl+Enter` 排队。命令和附件按下一回合处理。

## 从派工到验收

要在本机 Web 会话里链接临时截图，在宿主上运行 `godbot publish-image /tmp/task/screenshot.png`，将输出路径用作 Markdown 链接地址。Godbot 在当前 `GODBOT_HOME` 保存副本，临时文件清理后，已登录的工作台所有者仍可打开。发布到原路径也能修复历史会话中指向该截图的链接。

1. 打开 **工作看板 → 新建工作项**，创建「核对测试说明」，填写项目 README 所在位置。
2. 点 **派给 Bot**，设置验收条件「核对 README 和项目配置，指出测试命令及其出处。」Bot 在自己的工作文件夹中执行。它上报的进度和提交的证据会留在卡片里。
3. 卡片进入待验收后，查看 **证据**，或从卡片顶部打开 Bot 的执行会话。选择 **验收通过** 或 **退回修改**。每次交付及验收记录都保留在同一张卡里。[工作看板使用指南](docs/user-guide.zh-CN.md#在工作看板跟进任务)

## 更多用法

- **用 Ego Browser 浏览网页**。当 Godbot 宿主能找到 `ego-browser` 时，Bot 私聊的 **网页浏览器** 默认选中 **Ego Browser**。点击 **打开执行环境** 后，Bot 可使用 Ego Browser 当前个人资料的登录状态。可在同一面板接管网页，也可选择隔离的服务器浏览器或已配置的容器。Bot 已保存的选择优先。
- **让私密 Bot 操控本机窗口**。私密 Bot 默认允许申请前台操作。在 **Bot 详情 → 电脑** 可单独关闭或切换到仅查看、后台。Apple 芯片 Mac 上的签名版 Godbot.app 需要 macOS 14.2 或更新版本。所有者在聊天中批准，并在 Mac 上确认窗口和具体操作。[电脑操控说明](docs/go-rewrite/macos-computer-bundle.md#私密-bot-的本机窗口操控)
- **接手原生会话**。在 Claude Code、Codex 或 Antigravity 的聊天中打开 **原生 Agent**，使用同一会话的原生对话或终端，处理完再交还 Bot 聊天。[原生会话指南](docs/user-guide.zh-CN.md#接手-bot-的原生-agent)
- **运行长任务和定时任务**。用 `/goal` 给 Bot 一个完成条件，在会话里跟踪进度并按需暂停或继续。为会话安排定时任务，或用工作流按验收结果串联多个 Bot。[自动化](docs/user-guide.zh-CN.md#自动化) · [工作流](docs/user-guide.zh-CN.md#可重复运行的多-bot-工作流)
- **为 Bot 选择 Agent 路由**。在 Bot 详情选择固定 Agent 或按规则排序的 ACP 候选。已绑定的会话继续使用当前 Agent，只有任务提示尚未发出时才尝试下一候选。[路由、迁移与恢复](docs/user-guide.zh-CN.md#为-bot-选择-agent-路由)
- **为不同的 Bot 配置环境**。新建 Bot 默认使用完全权限。可在 Bot 详情设置工作文件夹、模型、权限、技能和 MCP。受支持的 CLI 可以使用独立沙箱账号。[本地 Agent 与沙箱](docs/user-guide.zh-CN.md#本地-agent-与沙箱多账号)

## Android 与远程工作台

点击 Web 左侧边栏底部的 **账户** 图标，打开 **中继账号**。创建用户名密码账号，或在支持的中继上选择 **使用 GitHub 登录**。其他宿主和 Android 设备登录同一中继的同一账号后，即可选择设备，继续聊天和使用它的工作看板。在 **中继账号 → 管理设备** 中可以重命名账号下的设备。Android 也支持处理审批和使用一次性二维码连接。[Android 使用指南](https://github.com/renjiegod/godbot-app#readme)

两台设备登录支持文件传输的同一中继账号后，从 Web 或 Android 的侧栏打开 **文件传输助手**，选择设备即可直接发送文字、链接、图片和原文件，无需输入验证码。选择 **所有设备** 可一起发送。中继确认上传成功后，接收设备可在稍后打开助手查看。对话中会直接显示支持预览的图片。在 Web 端右键图片可复制图片或另存原图。保留时间默认 7 天，可在传输设置中修改，每条内容按上传完成时的设置保留。

同一账号下，两台兼容的 Go 宿主也可以用这条链路传递 Bot 会话附件。在发件 Bot 的会话里指定远程 Bot 和要发送的工作区文件。收件 Bot 在文件校验完成后收到任务，可以将工作区里的结果文件随回复返回原会话。每个方向最多 8 个文件，合计 256 MiB。支持宿主本机执行的 Bot。

登录同一中继账号的其他宿主上线后，会显示在 **远程访问 → 工作台**。选择目标设备的 **打开工作台**，主界面就会切换到该设备的团队、会话和工作看板。远程工作台沿用本地控制台的侧栏、分组、对话和工作看板。打开正在执行的会话即可看到已有回复，后续文字和工具调用会按顺序出现。两端更新后，在获准操作的工作台上可展开工具输入和输出、回答提问、查看派工交流、新建或停止会话、切换模型、发送图片和设置会话定时任务。左下角显示当前设备和连接状态。点 **本机** 返回本地，点 **远程访问** 查看账号设备和本机访问设置。

在本机 Web 或配对的 Android 上，打开接收 Bot 的单聊，输入 `@` 并选 **会话**。可按 Bot 名和会话标题组合搜索，结果按最近使用时间排序，每页 12 条。每条消息最多引用 3 个会话，发送前可移除。发送时，宿主从每个会话提取最近可见的对话文本，最多 12 条、4,000 个字符。引用不会唤醒来源 Bot。私密 Bot、沙箱会话和其他工作台的会话不在列表中。

在 Bot 的单聊里输入 `@`，可按机器和分组找到其他工作台上的 Bot。例如选择办公室电脑的「审查 Bot」，告诉当前 Bot 要请它检查什么。消息通过工作台的加密连接投递，答复回到发起请求的会话。两台宿主都需要支持跨机器 Bot 消息，并已配对工作台或登录同一中继账号。旧登录若提示另一工作台已打开，重新登录一次即可启用后台消息连接。群聊中的 `@` 继续显示本群成员。

要在其他宿主上执行任务，可在 **远程工作台 → 工作节点** 邀请并授权节点，再从看板卡片选择 **派给节点**。[远程工作台与工作节点指南](docs/go-rewrite/computer-cluster.md)

要从另一台电脑远程使用终端或桌面，在目标电脑上点 **远程访问 → 本机终端与桌面 → 开启无人值守访问**。开启后，同一中继账号的设备打开目标工作台，选择 **终端与桌面** 即可连接，无需目标端逐次批准。桌面支持已解锁的 Apple Silicon Mac（macOS 14.2 或更新版本），需给 Godbot 授予录屏权限。操作键鼠还需要辅助功能权限。在本机可随时断开会话或关闭无人值守访问，也可在 **中继账号 → 管理设备** 移除设备。[远程工作台使用指南](docs/go-rewrite/computer-cluster.md)

## 更新

在目标 Mac 的 **远程访问 → 本机终端与桌面** 可查看录屏和键鼠权限，点击对应的 **请求授权**。系统设置要求手动添加时，点 **在 Finder 中显示 Godbot** 即可定位应用。macOS 提示重新启动时，运行 `godbot restart` 后再确认权限状态。

在 Android 工作台打开团队侧栏，点底部当前电脑卡片中的 **更新与重启**。点 **检查更新**，待签名包校验完成后可立即重启更新。也可以在电脑空闲时单独重启 Godbot。手机重新连接后会显示电脑正在运行的版本。

运行 `godbot upgrade` 手动升级。Godbot 会验证发布者签名和归档的 SHA-256，再替换可执行文件。用 `godbot --version` 查看已安装版本，或在 **设置 → 关于 Godbot** 选择自动更新方式。[更新说明](docs/go-rewrite/update.md#update)

macOS 上，Godbot 使用本机加密凭据库保存新凭据。若已安装宿主的凭据库由 macOS 钥匙串解锁，使用新版 CLI 执行 `godbot stop`、`godbot migrate vault-key`，迁移成功后运行 `godbot start`。迁移时从原系统账号读取并验证密钥，随后宿主使用本地副本。[macOS 凭据迁移说明](docs/go-rewrite/import.md#move-an-existing-macos-vault-to-local-storage)

## 从源码安装

使用 `go.mod` 指定的 Go 版本编译宿主，并在临时工作区运行。

```sh
go build -o ./godbot ./cmd/godbot
GODBOT_HOME="$(mktemp -d)" ./godbot serve --writable --listen 127.0.0.1:3091
```

## 文档与开发

- 浏览器与桌面接管、同事访问、Webhook、备份和故障排查。[Godbot 使用指南](docs/user-guide.zh-CN.md)
- 开发构建、本地测试和候选包验证。[开发与验证](docs/user-guide.zh-CN.md#开发与验证)
- 功能与测试覆盖。[功能对照](FEATURE_PARITY.md) · [验证记录](VERIFICATION.md)

## 许可证

Godbot 采用 MIT 许可证。第三方组件沿用各自的许可证。[MIT 许可证](LICENSE) · [第三方声明](THIRD_PARTY_NOTICES)
