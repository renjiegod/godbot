# 请另一台电脑的 Bot 复现测试失败

[English](README.md) · [自建中继](../../relay/README.zh-CN.md) · [回到 Godbot](../../README.zh-CN.md)

项目里有个文件叫 `Case.json`，测试用 `case.json` 读取它。同一个 Git 提交在两台电脑上可能得到不同的结果。

## 只有一台电脑

准备根目录 `go.mod` 对应的 Go 工具链和 Node 24，在仓库根目录运行以下命令，无需模型密钥。

```sh
npm ci
npm run demo:cross-machine
```

命令会启动两个临时工作台、本机中继和两套模拟模型，验证同名 Bot 的跨机选择、重试去重、原会话追问和双向文件内容。退出时自动清理临时工作区。要看 Web 选择器的自动验证，先用 `npx --no-install playwright-core install chromium` 安装浏览器，再运行 `npm run demo:cross-machine -- --browser`。

## 有两台电脑

示例需要 Node 22 或以上。两端各准备一个独立测试用的仓库副本，切到同一提交。分别在仓库根目录运行以下命令。

```sh
git rev-parse --short HEAD
npm --prefix examples/cross-machine test
```

不区分大小写的文件系统下测试通过，区分大小写时会报 `ENOENT`。结果取决于文件系统。也可以用以下命令复现 Linux 端的行为。把提交内容解包到容器内部，避免直接挂载时沿用宿主文件系统的规则。

```sh
git archive HEAD examples/cross-machine | docker run --rm -i -w /tmp/demo node:24-bookworm-slim \
  sh -ec 'tar xf - && npm --prefix examples/cross-machine test'
```

1. 两端打开 Godbot，登录同一中继账号。各选一个可见的 Bot，工作目录设为本机测试副本的仓库根目录。要回传附件，两端工作台需兼容，两个 Bot 均未绑定沙箱。
2. 在单聊里输入 `@`，按电脑名选中测试 Bot，发送下面这段话。

   > 请运行 git rev-parse --short HEAD 和 npm --prefix examples/cross-machine test。把提交号、第一个失败用例、报错原文发回原对话，并附上 test.log。先不要改代码。

3. 在原对话核对回复和日志，在测试副本的根目录应用修复。

   ```sh
   git apply examples/cross-machine/fix.patch
   npm --prefix examples/cross-machine test
   ```

4. 用 Git 将修复同步到另一端，或在另一端应用同一补丁。Bot 消息不会自动同步源文件。请同一个 Bot 复测，两边都应通过。容器命令读的是**已提交**的文件，复测前请先在测试副本中提交修复。
5. 要让多个 Bot 讨论，可邀请远程 Bot 入群。它会收到公告和入群后的近期文字，附件用单聊传递。已配对的手机可以进入同一团队，在原会话查看结果。
