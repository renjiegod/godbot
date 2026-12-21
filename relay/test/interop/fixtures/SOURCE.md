# godbot-link/

`godbot-link/*.ts` 原样复制自 Godbot 仓库的 `src/link/*.ts`，包含 Android 共用的加密链路和 `push.fcm.v1`。Node 24 直接加载这些文件，测试使用本目录所属 npm 项目的锁定依赖。

| 项 | 值 |
|---|---|
| 来源 | `renjiegod/godbot` 稳定版 `v1.1.10`，提交 `89bfb55331ddcd44b9933f109308a707a7167c47` |
| 许可 | Godbot（MIT），链路代码改编自 DS Bot（Apache-2.0），见[中继声明](../../../NOTICE) |

更新时，从选定提交的 checkout 复制 `src/link/*.ts`，移除已不存在的文件，并更新上表。要测试其他版本，可把 `GODBOT_LINK_BUNDLE` 指向已安装依赖的 checkout 内的 `src/link/index.ts`，或指向生成的 JavaScript bundle。
