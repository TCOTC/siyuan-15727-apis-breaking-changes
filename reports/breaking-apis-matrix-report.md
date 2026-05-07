# 集市包破坏性 API 命中报告（#15727）

生成时间：2026-05-07T07:53:31.124Z
说明：[SiYuan issue #15727](https://github.com/siyuan-note/siyuan/issues/15727)
Stage 清单条目 493 个；已解压并扫描 493 个。下列仅列出至少命中一条规则的包（47 个）。

## 关于「代码链接」为何经常 404

扫描对象是 **OSS 上下载的 package.zip（与集市安装内容一致）**。其中的 `index.js` 等多为 **构建产物**，不一定提交到 GitHub 仓库，因此 **按路径拼出来的 GitHub `blob` 行链接常会 404**。

下文每个包会给出 **GitHub 该 commit 的目录树**、**commit 页** 与 **OSS 上同版本的 package.zip** 链接，这些一般可正常打开。
行级 `blob` 链接仅作对照尝试；若 404 属正常现象。

### 移除 `/api/system/reloadUI`。请使用 `/api/ui/reloadUI`

- **包**：`HaoCeans/siyuan-toolbar-customizer`（插件）
  - **问题**：移除 `/api/system/reloadUI`。请使用 `/api/ui/reloadUI`
  - **本版本在线**： [GitHub 目录树](https://github.com/HaoCeans/siyuan-toolbar-customizer/tree/1ac8676b34e3e96c58c32d3dbffc475388974d1f) · [commit](https://github.com/HaoCeans/siyuan-toolbar-customizer/commit/1ac8676b34e3e96c58c32d3dbffc475388974d1f) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/HaoCeans/siyuan-toolbar-customizer@1ac8676b34e3e96c58c32d3dbffc475388974d1f)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:2573` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/HaoCeans/siyuan-toolbar-customizer/blob/1ac8676b34e3e96c58c32d3dbffc475388974d1f/index.js#L2573)
    - `index.js:3061` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/HaoCeans/siyuan-toolbar-customizer/blob/1ac8676b34e3e96c58c32d3dbffc475388974d1f/index.js#L3061)
    - `index.js:3081` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/HaoCeans/siyuan-toolbar-customizer/blob/1ac8676b34e3e96c58c32d3dbffc475388974d1f/index.js#L3081)

- **包**：`TCOTC/install-package`（插件）
  - **问题**：移除 `/api/system/reloadUI`。请使用 `/api/ui/reloadUI`
  - **本版本在线**： [GitHub 目录树](https://github.com/TCOTC/install-package/tree/3d8388ba7af59fc6ecfa4ea182c78a141b866ba9) · [commit](https://github.com/TCOTC/install-package/commit/3d8388ba7af59fc6ecfa4ea182c78a141b866ba9) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/TCOTC/install-package@3d8388ba7af59fc6ecfa4ea182c78a141b866ba9)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:36` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/TCOTC/install-package/blob/3d8388ba7af59fc6ecfa4ea182c78a141b866ba9/index.js#L36)

### 移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`

- **包**：`frostime/sy-f-misc`（插件）
  - **问题**：移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`
  - **本版本在线**： [GitHub 目录树](https://github.com/frostime/sy-f-misc/tree/0b61be5dcb8114d22f864606ed7f5b79e959998d) · [commit](https://github.com/frostime/sy-f-misc/commit/0b61be5dcb8114d22f864606ed7f5b79e959998d) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/frostime/sy-f-misc@0b61be5dcb8114d22f864606ed7f5b79e959998d)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:2255` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/frostime/sy-f-misc/blob/0b61be5dcb8114d22f864606ed7f5b79e959998d/index.js#L2255)

- **包**：`hito0512/DynamicTodo`（挂件）
  - **问题**：移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`
  - **本版本在线**： [GitHub 目录树](https://github.com/hito0512/DynamicTodo/tree/80269ce5923cbe5319365cd56df93530db635573) · [commit](https://github.com/hito0512/DynamicTodo/commit/80269ce5923cbe5319365cd56df93530db635573) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/hito0512/DynamicTodo@80269ce5923cbe5319365cd56df93530db635573)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `script/api.js:1` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/hito0512/DynamicTodo/blob/80269ce5923cbe5319365cd56df93530db635573/script/api.js#L1)

- **包**：`notesynchelper/siyuan-notehelper`（插件）
  - **问题**：移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`
  - **本版本在线**： [GitHub 目录树](https://github.com/notesynchelper/siyuan-notehelper/tree/76f7a18ad1ae59b77cccf13d52d3781e9499a022) · [commit](https://github.com/notesynchelper/siyuan-notehelper/commit/76f7a18ad1ae59b77cccf13d52d3781e9499a022) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/notesynchelper/siyuan-notehelper@76f7a18ad1ae59b77cccf13d52d3781e9499a022)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:137` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/notesynchelper/siyuan-notehelper/blob/76f7a18ad1ae59b77cccf13d52d3781e9499a022/index.js#L137)

- **包**：`xstarling/sy-git-sync-plugin`（插件）
  - **问题**：移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`
  - **本版本在线**： [GitHub 目录树](https://github.com/xstarling/sy-git-sync-plugin/tree/51440034f386779aeaf8a7a047526edae47e3968) · [commit](https://github.com/xstarling/sy-git-sync-plugin/commit/51440034f386779aeaf8a7a047526edae47e3968) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/xstarling/sy-git-sync-plugin@51440034f386779aeaf8a7a047526edae47e3968)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:3` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/xstarling/sy-git-sync-plugin/blob/51440034f386779aeaf8a7a047526edae47e3968/index.js#L3)

### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **包**：`Achuan-2/siyuan-plugin-copilot`（插件）
  - **问题**：移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/Achuan-2/siyuan-plugin-copilot/tree/fda73dab399e8b60b476528f59779b488c5ccd92) · [commit](https://github.com/Achuan-2/siyuan-plugin-copilot/commit/fda73dab399e8b60b476528f59779b488c5ccd92) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Achuan-2/siyuan-plugin-copilot@fda73dab399e8b60b476528f59779b488c5ccd92)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:1` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/index.js#L1)
    - `index.js:1692` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/index.js#L1692)

- **包**：`AirParty/siyuan-plugin-niop-DataBaseTable`（插件）
  - **问题**：移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/tree/0cecc24224ff16930bc8bcc91cdac9d79ec90f46) · [commit](https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/commit/0cecc24224ff16930bc8bcc91cdac9d79ec90f46) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/AirParty/siyuan-plugin-niop-DataBaseTable@0cecc24224ff16930bc8bcc91cdac9d79ec90f46)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:45` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/blob/0cecc24224ff16930bc8bcc91cdac9d79ec90f46/index.js#L45)

- **包**：`Glaube-TY/siyuan-douban`（插件）
  - **问题**：移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/Glaube-TY/siyuan-douban/tree/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702) · [commit](https://github.com/Glaube-TY/siyuan-douban/commit/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Glaube-TY/siyuan-douban@6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:99` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/index.js#L99)
    - `index.js:156` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/index.js#L156)

- **包**：`InEase/siyuan-attributes-panel`（插件）
  - **问题**：移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/InEase/siyuan-attributes-panel/tree/48ece4f7268620e49bb2254794e662c099d4d74c) · [commit](https://github.com/InEase/siyuan-attributes-panel/commit/48ece4f7268620e49bb2254794e662c099d4d74c) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/InEase/siyuan-attributes-panel@48ece4f7268620e49bb2254794e662c099d4d74c)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:942` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/index.js#L942)

- **包**：`Macavity/siyuan-database-properties-panel`（插件）
  - **问题**：移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/Macavity/siyuan-database-properties-panel/tree/e88ca1b843eac572bd2ed7ac8737661adeafde5e) · [commit](https://github.com/Macavity/siyuan-database-properties-panel/commit/e88ca1b843eac572bd2ed7ac8737661adeafde5e) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Macavity/siyuan-database-properties-panel@e88ca1b843eac572bd2ed7ac8737661adeafde5e)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:17` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/index.js#L17)

- **包**：`WingDr/siyuan-plugin-citation`（插件）
  - **问题**：移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/WingDr/siyuan-plugin-citation/tree/fda43b4460b63bb0f917dff657033575f397a7f8) · [commit](https://github.com/WingDr/siyuan-plugin-citation/commit/fda43b4460b63bb0f917dff657033575f397a7f8) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/WingDr/siyuan-plugin-citation@fda43b4460b63bb0f917dff657033575f397a7f8)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:205` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/WingDr/siyuan-plugin-citation/blob/fda43b4460b63bb0f917dff657033575f397a7f8/index.js#L205)

- **包**：`hqweay/siyuan-hqweay-go`（插件）
  - **问题**：移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/hqweay/siyuan-hqweay-go/tree/190adb71d9e9366d63543a9d3c9db0c33bb2a47a) · [commit](https://github.com/hqweay/siyuan-hqweay-go/commit/190adb71d9e9366d63543a9d3c9db0c33bb2a47a) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/hqweay/siyuan-hqweay-go@190adb71d9e9366d63543a9d3c9db0c33bb2a47a)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:593` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/hqweay/siyuan-hqweay-go/blob/190adb71d9e9366d63543a9d3c9db0c33bb2a47a/index.js#L593)

- **包**：`lk251066/siyuan-copilot-codex`（插件）
  - **问题**：移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/lk251066/siyuan-copilot-codex/tree/0cd011626c54069fafcaae63b82315bf631c634b) · [commit](https://github.com/lk251066/siyuan-copilot-codex/commit/0cd011626c54069fafcaae63b82315bf631c634b) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/lk251066/siyuan-copilot-codex@0cd011626c54069fafcaae63b82315bf631c634b)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:1` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/index.js#L1)
    - `mcp/index.cjs:1487` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/mcp/index.cjs#L1487)
    - `mcp/siyuan-mcp/index.cjs:1487` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/mcp/siyuan-mcp/index.cjs#L1487)

- **包**：`loonghfut/siyuan-database-display`（插件）
  - **问题**：移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/loonghfut/siyuan-database-display/tree/3432878abe41b4511cd1b1031e426573056db64e) · [commit](https://github.com/loonghfut/siyuan-database-display/commit/3432878abe41b4511cd1b1031e426573056db64e) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/loonghfut/siyuan-database-display@3432878abe41b4511cd1b1031e426573056db64e)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:34` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/loonghfut/siyuan-database-display/blob/3432878abe41b4511cd1b1031e426573056db64e/index.js#L34)

- **包**：`xueweizhong/siyuan-plugin-kanban-archiver`（插件）
  - **问题**：移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/xueweizhong/siyuan-plugin-kanban-archiver/tree/52a9db72baef252830fe5fbfd18864dacfa6497d) · [commit](https://github.com/xueweizhong/siyuan-plugin-kanban-archiver/commit/52a9db72baef252830fe5fbfd18864dacfa6497d) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/xueweizhong/siyuan-plugin-kanban-archiver@52a9db72baef252830fe5fbfd18864dacfa6497d)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:1` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/xueweizhong/siyuan-plugin-kanban-archiver/blob/52a9db72baef252830fe5fbfd18864dacfa6497d/index.js#L1)

### 移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数

- **包**：`Achuan-2/siyuan-plugin-copilot`（插件）
  - **问题**：移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/Achuan-2/siyuan-plugin-copilot/tree/fda73dab399e8b60b476528f59779b488c5ccd92) · [commit](https://github.com/Achuan-2/siyuan-plugin-copilot/commit/fda73dab399e8b60b476528f59779b488c5ccd92) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Achuan-2/siyuan-plugin-copilot@fda73dab399e8b60b476528f59779b488c5ccd92)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:1` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/index.js#L1)
    - `index.js:1699` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/index.js#L1699)

- **包**：`Szerelem0617/siyuan-plugins-index`（插件）
  - **问题**：移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/Szerelem0617/siyuan-plugins-index/tree/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422) · [commit](https://github.com/Szerelem0617/siyuan-plugins-index/commit/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Szerelem0617/siyuan-plugins-index@b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:23` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/index.js#L23)
    - `index.js:41` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/index.js#L41)
    - `index.js:76` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/index.js#L76)

- **包**：`WingDr/siyuan-plugin-citation`（插件）
  - **问题**：移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/WingDr/siyuan-plugin-citation/tree/fda43b4460b63bb0f917dff657033575f397a7f8) · [commit](https://github.com/WingDr/siyuan-plugin-citation/commit/fda43b4460b63bb0f917dff657033575f397a7f8) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/WingDr/siyuan-plugin-citation@fda43b4460b63bb0f917dff657033575f397a7f8)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:205` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/WingDr/siyuan-plugin-citation/blob/fda43b4460b63bb0f917dff657033575f397a7f8/index.js#L205)
    - `index.js:259` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/WingDr/siyuan-plugin-citation/blob/fda43b4460b63bb0f917dff657033575f397a7f8/index.js#L259)

- **包**：`lk251066/siyuan-copilot-codex`（插件）
  - **问题**：移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/lk251066/siyuan-copilot-codex/tree/0cd011626c54069fafcaae63b82315bf631c634b) · [commit](https://github.com/lk251066/siyuan-copilot-codex/commit/0cd011626c54069fafcaae63b82315bf631c634b) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/lk251066/siyuan-copilot-codex@0cd011626c54069fafcaae63b82315bf631c634b)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:1` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/index.js#L1)
    - `mcp/index.cjs:1494` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/mcp/index.cjs#L1494)
    - `mcp/siyuan-mcp/index.cjs:1494` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/mcp/siyuan-mcp/index.cjs#L1494)

- **包**：`loonghfut/siyuan-database-display`（插件）
  - **问题**：移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数
  - **本版本在线**： [GitHub 目录树](https://github.com/loonghfut/siyuan-database-display/tree/3432878abe41b4511cd1b1031e426573056db64e) · [commit](https://github.com/loonghfut/siyuan-database-display/commit/3432878abe41b4511cd1b1031e426573056db64e) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/loonghfut/siyuan-database-display@3432878abe41b4511cd1b1031e426573056db64e)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:34` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/loonghfut/siyuan-database-display/blob/3432878abe41b4511cd1b1031e426573056db64e/index.js#L34)

### 移除 `/api/av/searchAttributeViewNonRelationKey`。请使用 `/api/av/getAttributeViewKeysByAvID` 并在客户端实现过滤逻辑

- **包**：`loonghfut/siyuan-database-display`（插件）
  - **问题**：移除 `/api/av/searchAttributeViewNonRelationKey`。请使用 `/api/av/getAttributeViewKeysByAvID` 并在客户端实现过滤逻辑
  - **本版本在线**： [GitHub 目录树](https://github.com/loonghfut/siyuan-database-display/tree/3432878abe41b4511cd1b1031e426573056db64e) · [commit](https://github.com/loonghfut/siyuan-database-display/commit/3432878abe41b4511cd1b1031e426573056db64e) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/loonghfut/siyuan-database-display@3432878abe41b4511cd1b1031e426573056db64e)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:34` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/loonghfut/siyuan-database-display/blob/3432878abe41b4511cd1b1031e426573056db64e/index.js#L34)

### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **包**：`FEUAZUR/notion-importer`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/FEUAZUR/notion-importer/tree/a2490af9c164bc362ff3cc9c97bb95cbbc03c373) · [commit](https://github.com/FEUAZUR/notion-importer/commit/a2490af9c164bc362ff3cc9c97bb95cbbc03c373) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/FEUAZUR/notion-importer@a2490af9c164bc362ff3cc9c97bb95cbbc03c373)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:7` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/FEUAZUR/notion-importer/blob/a2490af9c164bc362ff3cc9c97bb95cbbc03c373/index.js#L7)

- **包**：`Glaube-TY/siyuan-douban`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Glaube-TY/siyuan-douban/tree/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702) · [commit](https://github.com/Glaube-TY/siyuan-douban/commit/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Glaube-TY/siyuan-douban@6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:184` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/index.js#L184)

- **包**：`HowcanoeWang/siyuan-plugin-background-cover`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/HowcanoeWang/siyuan-plugin-background-cover/tree/3e383bb28c21b6427a70c61fedb220763427c4ef) · [commit](https://github.com/HowcanoeWang/siyuan-plugin-background-cover/commit/3e383bb28c21b6427a70c61fedb220763427c4ef) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/HowcanoeWang/siyuan-plugin-background-cover@3e383bb28c21b6427a70c61fedb220763427c4ef)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:28` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/HowcanoeWang/siyuan-plugin-background-cover/blob/3e383bb28c21b6427a70c61fedb220763427c4ef/index.js#L28)

- **包**：`Lizhen0628/siyuan-ai`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Lizhen0628/siyuan-ai/tree/3a18996dab692257f984996683b0b978b38c2685) · [commit](https://github.com/Lizhen0628/siyuan-ai/commit/3a18996dab692257f984996683b0b978b38c2685) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Lizhen0628/siyuan-ai@3a18996dab692257f984996683b0b978b38c2685)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:6` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Lizhen0628/siyuan-ai/blob/3a18996dab692257f984996683b0b978b38c2685/index.js#L6)

- **包**：`Szerelem0617/siyuan-plugins-index`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Szerelem0617/siyuan-plugins-index/tree/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422) · [commit](https://github.com/Szerelem0617/siyuan-plugins-index/commit/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Szerelem0617/siyuan-plugins-index@b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:13` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/index.js#L13)

- **包**：`Zuoqiu-Yingyi/siyuan-plugin-custom-block`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-custom-block/tree/0b44cad3eee9ba9b171ec79aa7a791cb891d6e27) · [commit](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-custom-block/commit/0b44cad3eee9ba9b171ec79aa7a791cb891d6e27) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-custom-block@0b44cad3eee9ba9b171ec79aa7a791cb891d6e27)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:6` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-custom-block/blob/0b44cad3eee9ba9b171ec79aa7a791cb891d6e27/index.js#L6)

- **包**：`Zuoqiu-Yingyi/siyuan-plugin-custom-fonts`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-custom-fonts/tree/698960959902f0a40fc3334f8f42f33ae6b082a5) · [commit](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-custom-fonts/commit/698960959902f0a40fc3334f8f42f33ae6b082a5) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-custom-fonts@698960959902f0a40fc3334f8f42f33ae6b082a5)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:6` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-custom-fonts/blob/698960959902f0a40fc3334f8f42f33ae6b082a5/index.js#L6)

- **包**：`Zuoqiu-Yingyi/siyuan-plugin-inbox`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-inbox/tree/b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42) · [commit](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-inbox/commit/b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-inbox@b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `assets/inbox-aHbzAbC0.js:39` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-inbox/blob/b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42/assets/inbox-aHbzAbC0.js#L39)
    - `index.js:15` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-inbox/blob/b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42/index.js#L15)

- **包**：`Zuoqiu-Yingyi/siyuan-plugin-jupyter-client`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-jupyter-client/tree/4a93ba6a384162b79e520871f776702346b7d8d8) · [commit](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-jupyter-client/commit/4a93ba6a384162b79e520871f776702346b7d8d8) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-jupyter-client@4a93ba6a384162b79e520871f776702346b7d8d8)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:281` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-jupyter-client/blob/4a93ba6a384162b79e520871f776702346b7d8d8/index.js#L281)
    - `workers/jupyter.js:2973` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-jupyter-client/blob/4a93ba6a384162b79e520871f776702346b7d8d8/workers/jupyter.js#L2973)

- **包**：`Zuoqiu-Yingyi/siyuan-plugin-keepass`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-keepass/tree/361f318cd2cb89f25fee2f42e318aadc8d9c0bdb) · [commit](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-keepass/commit/361f318cd2cb89f25fee2f42e318aadc8d9c0bdb) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-keepass@361f318cd2cb89f25fee2f42e318aadc8d9c0bdb)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:5` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-keepass/blob/361f318cd2cb89f25fee2f42e318aadc8d9c0bdb/index.js#L5)
    - `keeweb/plugins/siyuan/plugin.js:5` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-keepass/blob/361f318cd2cb89f25fee2f42e318aadc8d9c0bdb/keeweb/plugins/siyuan/plugin.js#L5)

- **包**：`Zuoqiu-Yingyi/siyuan-plugin-monaco-editor`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-monaco-editor/tree/f1f3beabe29993fdb061f097788483bf009afdf5) · [commit](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-monaco-editor/commit/f1f3beabe29993fdb061f097788483bf009afdf5) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-monaco-editor@f1f3beabe29993fdb061f097788483bf009afdf5)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `assets/vditor-CIzTyJV1.js:279` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-monaco-editor/blob/f1f3beabe29993fdb061f097788483bf009afdf5/assets/vditor-CIzTyJV1.js#L279)

- **包**：`Zuoqiu-Yingyi/siyuan-plugin-typewriter`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-typewriter/tree/cbc6ec85d42567ad5db1df67007f669ba478a339) · [commit](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-typewriter/commit/cbc6ec85d42567ad5db1df67007f669ba478a339) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-typewriter@cbc6ec85d42567ad5db1df67007f669ba478a339)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:6` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-typewriter/blob/cbc6ec85d42567ad5db1df67007f669ba478a339/index.js#L6)

- **包**：`Zuoqiu-Yingyi/siyuan-plugin-wakatime`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-wakatime/tree/20572b49bd184572571f4c58364b037a34638dd1) · [commit](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-wakatime/commit/20572b49bd184572571f4c58364b037a34638dd1) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-wakatime@20572b49bd184572571f4c58364b037a34638dd1)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:142` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-wakatime/blob/20572b49bd184572571f4c58364b037a34638dd1/index.js#L142)
    - `workers/wakatime.js:3021` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-wakatime/blob/20572b49bd184572571f4c58364b037a34638dd1/workers/wakatime.js#L3021)

- **包**：`Zuoqiu-Yingyi/siyuan-plugin-webview`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-webview/tree/ab5943973dfcea9d30f7abfab98ea33f2e28befd) · [commit](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-webview/commit/ab5943973dfcea9d30f7abfab98ea33f2e28befd) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-webview@ab5943973dfcea9d30f7abfab98ea33f2e28befd)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:5` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-webview/blob/ab5943973dfcea9d30f7abfab98ea33f2e28befd/index.js#L5)

- **包**：`akkuman/siyuan-ext-importer`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/akkuman/siyuan-ext-importer/tree/5e64ea23b074f4ec3dba96175b4b3c10bb84d57c) · [commit](https://github.com/akkuman/siyuan-ext-importer/commit/5e64ea23b074f4ec3dba96175b4b3c10bb84d57c) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/akkuman/siyuan-ext-importer@5e64ea23b074f4ec3dba96175b4b3c10bb84d57c)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:17` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/akkuman/siyuan-ext-importer/blob/5e64ea23b074f4ec3dba96175b4b3c10bb84d57c/index.js#L17)

- **包**：`byname4321/siyuan-plugin-note-to-website`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/byname4321/siyuan-plugin-note-to-website/tree/5dd646f06b1a09ced6863a2a523b6f4747aa6144) · [commit](https://github.com/byname4321/siyuan-plugin-note-to-website/commit/5dd646f06b1a09ced6863a2a523b6f4747aa6144) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/byname4321/siyuan-plugin-note-to-website@5dd646f06b1a09ced6863a2a523b6f4747aa6144)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:6` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/byname4321/siyuan-plugin-note-to-website/blob/5dd646f06b1a09ced6863a2a523b6f4747aa6144/index.js#L6)

- **包**：`ebAobS/mymind`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/ebAobS/mymind/tree/f18ce8d2ae4754850115aebb880aa0508d23b5b1) · [commit](https://github.com/ebAobS/mymind/commit/f18ce8d2ae4754850115aebb880aa0508d23b5b1) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/ebAobS/mymind@f18ce8d2ae4754850115aebb880aa0508d23b5b1)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:6` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/ebAobS/mymind/blob/f18ce8d2ae4754850115aebb880aa0508d23b5b1/index.js#L6)

- **包**：`frostime/sy-run-js`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/frostime/sy-run-js/tree/25590d87274f3d922f59fc93a8309ecf3cb3fb56) · [commit](https://github.com/frostime/sy-run-js/commit/25590d87274f3d922f59fc93a8309ecf3cb3fb56) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/frostime/sy-run-js@25590d87274f3d922f59fc93a8309ecf3cb3fb56)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:6` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/frostime/sy-run-js/blob/25590d87274f3d922f59fc93a8309ecf3cb3fb56/index.js#L6)

- **包**：`hausen1012/siyuan-plugin-pic-bed-manager`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/hausen1012/siyuan-plugin-pic-bed-manager/tree/021471fc75a085710b69bb1bf9a9f897f222b873) · [commit](https://github.com/hausen1012/siyuan-plugin-pic-bed-manager/commit/021471fc75a085710b69bb1bf9a9f897f222b873) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/hausen1012/siyuan-plugin-pic-bed-manager@021471fc75a085710b69bb1bf9a9f897f222b873)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:22` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/hausen1012/siyuan-plugin-pic-bed-manager/blob/021471fc75a085710b69bb1bf9a9f897f222b873/index.js#L22)

- **包**：`hqweay/siyuan-hqweay-go`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/hqweay/siyuan-hqweay-go/tree/190adb71d9e9366d63543a9d3c9db0c33bb2a47a) · [commit](https://github.com/hqweay/siyuan-hqweay-go/commit/190adb71d9e9366d63543a9d3c9db0c33bb2a47a) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/hqweay/siyuan-hqweay-go@190adb71d9e9366d63543a9d3c9db0c33bb2a47a)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:9` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/hqweay/siyuan-hqweay-go/blob/190adb71d9e9366d63543a9d3c9db0c33bb2a47a/index.js#L9)

- **包**：`onemorework/SiyuanWechatSync`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/onemorework/SiyuanWechatSync/tree/a8ec6ee23d2344286fdb03912d44ca91e399fa33) · [commit](https://github.com/onemorework/SiyuanWechatSync/commit/a8ec6ee23d2344286fdb03912d44ca91e399fa33) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/onemorework/SiyuanWechatSync@a8ec6ee23d2344286fdb03912d44ca91e399fa33)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:6` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/onemorework/SiyuanWechatSync/blob/a8ec6ee23d2344286fdb03912d44ca91e399fa33/index.js#L6)

- **包**：`peng1999/siyuan-web-archive-plugin`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/peng1999/siyuan-web-archive-plugin/tree/0ec6be706c26a076591443fccb830814a9fa8d90) · [commit](https://github.com/peng1999/siyuan-web-archive-plugin/commit/0ec6be706c26a076591443fccb830814a9fa8d90) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/peng1999/siyuan-web-archive-plugin@0ec6be706c26a076591443fccb830814a9fa8d90)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:5` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/peng1999/siyuan-web-archive-plugin/blob/0ec6be706c26a076591443fccb830814a9fa8d90/index.js#L5)

- **包**：`shijianjs/siyuan-plugin-iconify-emoji`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/shijianjs/siyuan-plugin-iconify-emoji/tree/e18638060331fdbed6f3f89ccc40da1af3ad5838) · [commit](https://github.com/shijianjs/siyuan-plugin-iconify-emoji/commit/e18638060331fdbed6f3f89ccc40da1af3ad5838) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/shijianjs/siyuan-plugin-iconify-emoji@e18638060331fdbed6f3f89ccc40da1af3ad5838)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:6` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/shijianjs/siyuan-plugin-iconify-emoji/blob/e18638060331fdbed6f3f89ccc40da1af3ad5838/index.js#L6)

- **包**：`shijianjs/siyuan-plugin-markmap-view`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/shijianjs/siyuan-plugin-markmap-view/tree/70577789fceefb312f4870811dd2297ea95fb087) · [commit](https://github.com/shijianjs/siyuan-plugin-markmap-view/commit/70577789fceefb312f4870811dd2297ea95fb087) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/shijianjs/siyuan-plugin-markmap-view@70577789fceefb312f4870811dd2297ea95fb087)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:427` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/shijianjs/siyuan-plugin-markmap-view/blob/70577789fceefb312f4870811dd2297ea95fb087/index.js#L427)

- **包**：`syh19/siyuan-plugin-task-list`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/syh19/siyuan-plugin-task-list/tree/746f391824503adaf6adda1953531e2fb69c1d80) · [commit](https://github.com/syh19/siyuan-plugin-task-list/commit/746f391824503adaf6adda1953531e2fb69c1d80) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/syh19/siyuan-plugin-task-list@746f391824503adaf6adda1953531e2fb69c1d80)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:6` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/syh19/siyuan-plugin-task-list/blob/746f391824503adaf6adda1953531e2fb69c1d80/index.js#L6)

- **包**：`zuoez02/siyuan-plugin-slide`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/zuoez02/siyuan-plugin-slide/tree/350b669a13bd9b5f10140d6e9b47c53db6684390) · [commit](https://github.com/zuoez02/siyuan-plugin-slide/commit/350b669a13bd9b5f10140d6e9b47c53db6684390) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/zuoez02/siyuan-plugin-slide@350b669a13bd9b5f10140d6e9b47c53db6684390)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:5` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/zuoez02/siyuan-plugin-slide/blob/350b669a13bd9b5f10140d6e9b47c53db6684390/index.js#L5)

- **包**：`zuoez02/siyuan-plugin-webview-flomo`（插件）
  - **问题**：移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。
  - **本版本在线**： [GitHub 目录树](https://github.com/zuoez02/siyuan-plugin-webview-flomo/tree/4e76e1c21c5780448b098997c63096f63c391895) · [commit](https://github.com/zuoez02/siyuan-plugin-webview-flomo/commit/4e76e1c21c5780448b098997c63096f63c391895) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/zuoez02/siyuan-plugin-webview-flomo@4e76e1c21c5780448b098997c63096f63c391895)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:119` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/zuoez02/siyuan-plugin-webview-flomo/blob/4e76e1c21c5780448b098997c63096f63c391895/index.js#L119)

### 移除 `/api/attr/resetBlockAttrs`。请配合使用 `/api/attr/setBlockAttrs` 与 `/api/attr/getBlockAttrs`。

- **包**：`LunaNorth/siyuan-deco`（插件）
  - **问题**：移除 `/api/attr/resetBlockAttrs`。请配合使用 `/api/attr/setBlockAttrs` 与 `/api/attr/getBlockAttrs`。
  - **本版本在线**： [GitHub 目录树](https://github.com/LunaNorth/siyuan-deco/tree/f6bb5e5ace132fdb77d3c063bc5f9051042bca40) · [commit](https://github.com/LunaNorth/siyuan-deco/commit/f6bb5e5ace132fdb77d3c063bc5f9051042bca40) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/LunaNorth/siyuan-deco@f6bb5e5ace132fdb77d3c063bc5f9051042bca40)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:4377` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/LunaNorth/siyuan-deco/blob/f6bb5e5ace132fdb77d3c063bc5f9051042bca40/index.js#L4377)

### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **包**：`Achuan-2/siyuan-plugin-copilot`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/Achuan-2/siyuan-plugin-copilot/tree/fda73dab399e8b60b476528f59779b488c5ccd92) · [commit](https://github.com/Achuan-2/siyuan-plugin-copilot/commit/fda73dab399e8b60b476528f59779b488c5ccd92) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Achuan-2/siyuan-plugin-copilot@fda73dab399e8b60b476528f59779b488c5ccd92)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:806` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/index.js#L806)
    - `index.js:814` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/index.js#L814)
    - `index.js:815` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/index.js#L815)
    - `index.js:816` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/index.js#L816)
    - `index.js:827` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/index.js#L827)
    - `index.js:1702` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/index.js#L1702)

- **包**：`AirParty/siyuan-plugin-niop-DataBaseTable`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/tree/0cecc24224ff16930bc8bcc91cdac9d79ec90f46) · [commit](https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/commit/0cecc24224ff16930bc8bcc91cdac9d79ec90f46) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/AirParty/siyuan-plugin-niop-DataBaseTable@0cecc24224ff16930bc8bcc91cdac9d79ec90f46)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:45` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/blob/0cecc24224ff16930bc8bcc91cdac9d79ec90f46/index.js#L45)
    - `index.js:46` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/blob/0cecc24224ff16930bc8bcc91cdac9d79ec90f46/index.js#L46)
    - `index.js:307` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/blob/0cecc24224ff16930bc8bcc91cdac9d79ec90f46/index.js#L307)

- **包**：`BryceAndJuly/Whiteboard`（挂件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/BryceAndJuly/Whiteboard/tree/a649873020f7e0db26f168ca858fa00e8d883acc) · [commit](https://github.com/BryceAndJuly/Whiteboard/commit/a649873020f7e0db26f168ca858fa00e8d883acc) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/BryceAndJuly/Whiteboard@a649873020f7e0db26f168ca858fa00e8d883acc)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `theme/config.js:521` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/BryceAndJuly/Whiteboard/blob/a649873020f7e0db26f168ca858fa00e8d883acc/theme/config.js#L521)
    - `theme/config.js:523` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/BryceAndJuly/Whiteboard/blob/a649873020f7e0db26f168ca858fa00e8d883acc/theme/config.js#L523)
    - `theme/config.js:526` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/BryceAndJuly/Whiteboard/blob/a649873020f7e0db26f168ca858fa00e8d883acc/theme/config.js#L526)

- **包**：`Glaube-TY/siyuan-douban`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/Glaube-TY/siyuan-douban/tree/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702) · [commit](https://github.com/Glaube-TY/siyuan-douban/commit/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Glaube-TY/siyuan-douban@6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:99` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/index.js#L99)
    - `index.js:156` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/index.js#L156)

- **包**：`IAliceBobI/sy-progressive-plugin`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/IAliceBobI/sy-progressive-plugin/tree/ff3c33143ede828471f3c99afd7eab9bd7175c9a) · [commit](https://github.com/IAliceBobI/sy-progressive-plugin/commit/ff3c33143ede828471f3c99afd7eab9bd7175c9a) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/IAliceBobI/sy-progressive-plugin@ff3c33143ede828471f3c99afd7eab9bd7175c9a)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:257` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/IAliceBobI/sy-progressive-plugin/blob/ff3c33143ede828471f3c99afd7eab9bd7175c9a/index.js#L257)

- **包**：`InEase/siyuan-attributes-panel`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/InEase/siyuan-attributes-panel/tree/48ece4f7268620e49bb2254794e662c099d4d74c) · [commit](https://github.com/InEase/siyuan-attributes-panel/commit/48ece4f7268620e49bb2254794e662c099d4d74c) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/InEase/siyuan-attributes-panel@48ece4f7268620e49bb2254794e662c099d4d74c)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:37` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/index.js#L37)
    - `index.js:942` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/index.js#L942)

- **包**：`Macavity/siyuan-database-properties-panel`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/Macavity/siyuan-database-properties-panel/tree/e88ca1b843eac572bd2ed7ac8737661adeafde5e) · [commit](https://github.com/Macavity/siyuan-database-properties-panel/commit/e88ca1b843eac572bd2ed7ac8737661adeafde5e) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Macavity/siyuan-database-properties-panel@e88ca1b843eac572bd2ed7ac8737661adeafde5e)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:17` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/index.js#L17)
    - `index.js:22` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/index.js#L22)
    - `index.js:29` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/index.js#L29)

- **包**：`Szerelem0617/siyuan-plugins-index`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/Szerelem0617/siyuan-plugins-index/tree/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422) · [commit](https://github.com/Szerelem0617/siyuan-plugins-index/commit/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/Szerelem0617/siyuan-plugins-index@b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:23` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/index.js#L23)
    - `index.js:41` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/index.js#L41)

- **包**：`famotime/siyuan-sou-easy`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/famotime/siyuan-sou-easy/tree/19726141d326c9bf26e8f61f3fd19a53553b4ea4) · [commit](https://github.com/famotime/siyuan-sou-easy/commit/19726141d326c9bf26e8f61f3fd19a53553b4ea4) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/famotime/siyuan-sou-easy@19726141d326c9bf26e8f61f3fd19a53553b4ea4)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:9` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/famotime/siyuan-sou-easy/blob/19726141d326c9bf26e8f61f3fd19a53553b4ea4/index.js#L9)

- **包**：`hqweay/siyuan-hqweay-go`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/hqweay/siyuan-hqweay-go/tree/190adb71d9e9366d63543a9d3c9db0c33bb2a47a) · [commit](https://github.com/hqweay/siyuan-hqweay-go/commit/190adb71d9e9366d63543a9d3c9db0c33bb2a47a) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/hqweay/siyuan-hqweay-go@190adb71d9e9366d63543a9d3c9db0c33bb2a47a)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:593` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/hqweay/siyuan-hqweay-go/blob/190adb71d9e9366d63543a9d3c9db0c33bb2a47a/index.js#L593)

- **包**：`lk251066/siyuan-copilot-codex`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/lk251066/siyuan-copilot-codex/tree/0cd011626c54069fafcaae63b82315bf631c634b) · [commit](https://github.com/lk251066/siyuan-copilot-codex/commit/0cd011626c54069fafcaae63b82315bf631c634b) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/lk251066/siyuan-copilot-codex@0cd011626c54069fafcaae63b82315bf631c634b)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:633` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/index.js#L633)
    - `index.js:648` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/index.js#L648)
    - `index.js:653` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/index.js#L653)

- **包**：`loonghfut/siyuan-database-display`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/loonghfut/siyuan-database-display/tree/3432878abe41b4511cd1b1031e426573056db64e) · [commit](https://github.com/loonghfut/siyuan-database-display/commit/3432878abe41b4511cd1b1031e426573056db64e) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/loonghfut/siyuan-database-display@3432878abe41b4511cd1b1031e426573056db64e)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:34` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/loonghfut/siyuan-database-display/blob/3432878abe41b4511cd1b1031e426573056db64e/index.js#L34)

- **包**：`yangmingyuan380/siyuan-plugin-task-management`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/yangmingyuan380/siyuan-plugin-task-management/tree/096c43673f102f4ad386794324b973115e7d10ef) · [commit](https://github.com/yangmingyuan380/siyuan-plugin-task-management/commit/096c43673f102f4ad386794324b973115e7d10ef) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/yangmingyuan380/siyuan-plugin-task-management@096c43673f102f4ad386794324b973115e7d10ef)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:108` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/yangmingyuan380/siyuan-plugin-task-management/blob/096c43673f102f4ad386794324b973115e7d10ef/index.js#L108)

- **包**：`yangtaihong59/siyuan-plugins-mcp-sisyphus`（插件）
  - **问题**：源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。
  - **本版本在线**： [GitHub 目录树](https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/tree/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c) · [commit](https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/commit/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c) · [OSS package.zip（与本解压一致）](https://oss.b3logfile.com/package/yangtaihong59/siyuan-plugins-mcp-sisyphus@cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c)
  - **命中位置**（相对集市包根目录；本地对照：`extracted/`）
    - `index.js:9` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/index.js#L9)
    - `index.js:72` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/index.js#L72)
    - `index.js:78` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/index.js#L78)
    - `index.js:79` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/index.js#L79)
    - `mcp-server.cjs:192` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/mcp-server.cjs#L192)
    - `mcp-server.cjs:200` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/mcp-server.cjs#L200)
    - `mcp-server.cjs:201` — [按仓库路径打开（常为构建产物，易 404）](https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/mcp-server.cjs#L201)

---

## 包索引（repo@commit）

1. `Achuan-2/siyuan-plugin-copilot@fda73dab399e8b60b476528f59779b488c5ccd92`（插件）
2. `AirParty/siyuan-plugin-niop-DataBaseTable@0cecc24224ff16930bc8bcc91cdac9d79ec90f46`（插件）
3. `akkuman/siyuan-ext-importer@5e64ea23b074f4ec3dba96175b4b3c10bb84d57c`（插件）
4. `BryceAndJuly/Whiteboard@a649873020f7e0db26f168ca858fa00e8d883acc`（挂件）
5. `byname4321/siyuan-plugin-note-to-website@5dd646f06b1a09ced6863a2a523b6f4747aa6144`（插件）
6. `ebAobS/mymind@f18ce8d2ae4754850115aebb880aa0508d23b5b1`（插件）
7. `famotime/siyuan-sou-easy@19726141d326c9bf26e8f61f3fd19a53553b4ea4`（插件）
8. `FEUAZUR/notion-importer@a2490af9c164bc362ff3cc9c97bb95cbbc03c373`（插件）
9. `frostime/sy-f-misc@0b61be5dcb8114d22f864606ed7f5b79e959998d`（插件）
10. `frostime/sy-run-js@25590d87274f3d922f59fc93a8309ecf3cb3fb56`（插件）
11. `Glaube-TY/siyuan-douban@6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702`（插件）
12. `HaoCeans/siyuan-toolbar-customizer@1ac8676b34e3e96c58c32d3dbffc475388974d1f`（插件）
13. `hausen1012/siyuan-plugin-pic-bed-manager@021471fc75a085710b69bb1bf9a9f897f222b873`（插件）
14. `hito0512/DynamicTodo@80269ce5923cbe5319365cd56df93530db635573`（挂件）
15. `HowcanoeWang/siyuan-plugin-background-cover@3e383bb28c21b6427a70c61fedb220763427c4ef`（插件）
16. `hqweay/siyuan-hqweay-go@190adb71d9e9366d63543a9d3c9db0c33bb2a47a`（插件）
17. `IAliceBobI/sy-progressive-plugin@ff3c33143ede828471f3c99afd7eab9bd7175c9a`（插件）
18. `InEase/siyuan-attributes-panel@48ece4f7268620e49bb2254794e662c099d4d74c`（插件）
19. `Lizhen0628/siyuan-ai@3a18996dab692257f984996683b0b978b38c2685`（插件）
20. `lk251066/siyuan-copilot-codex@0cd011626c54069fafcaae63b82315bf631c634b`（插件）
21. `loonghfut/siyuan-database-display@3432878abe41b4511cd1b1031e426573056db64e`（插件）
22. `LunaNorth/siyuan-deco@f6bb5e5ace132fdb77d3c063bc5f9051042bca40`（插件）
23. `Macavity/siyuan-database-properties-panel@e88ca1b843eac572bd2ed7ac8737661adeafde5e`（插件）
24. `notesynchelper/siyuan-notehelper@76f7a18ad1ae59b77cccf13d52d3781e9499a022`（插件）
25. `onemorework/SiyuanWechatSync@a8ec6ee23d2344286fdb03912d44ca91e399fa33`（插件）
26. `peng1999/siyuan-web-archive-plugin@0ec6be706c26a076591443fccb830814a9fa8d90`（插件）
27. `shijianjs/siyuan-plugin-iconify-emoji@e18638060331fdbed6f3f89ccc40da1af3ad5838`（插件）
28. `shijianjs/siyuan-plugin-markmap-view@70577789fceefb312f4870811dd2297ea95fb087`（插件）
29. `syh19/siyuan-plugin-task-list@746f391824503adaf6adda1953531e2fb69c1d80`（插件）
30. `Szerelem0617/siyuan-plugins-index@b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422`（插件）
31. `TCOTC/install-package@3d8388ba7af59fc6ecfa4ea182c78a141b866ba9`（插件）
32. `WingDr/siyuan-plugin-citation@fda43b4460b63bb0f917dff657033575f397a7f8`（插件）
33. `xstarling/sy-git-sync-plugin@51440034f386779aeaf8a7a047526edae47e3968`（插件）
34. `xueweizhong/siyuan-plugin-kanban-archiver@52a9db72baef252830fe5fbfd18864dacfa6497d`（插件）
35. `yangmingyuan380/siyuan-plugin-task-management@096c43673f102f4ad386794324b973115e7d10ef`（插件）
36. `yangtaihong59/siyuan-plugins-mcp-sisyphus@cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c`（插件）
37. `zuoez02/siyuan-plugin-slide@350b669a13bd9b5f10140d6e9b47c53db6684390`（插件）
38. `zuoez02/siyuan-plugin-webview-flomo@4e76e1c21c5780448b098997c63096f63c391895`（插件）
39. `Zuoqiu-Yingyi/siyuan-plugin-custom-block@0b44cad3eee9ba9b171ec79aa7a791cb891d6e27`（插件）
40. `Zuoqiu-Yingyi/siyuan-plugin-custom-fonts@698960959902f0a40fc3334f8f42f33ae6b082a5`（插件）
41. `Zuoqiu-Yingyi/siyuan-plugin-inbox@b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42`（插件）
42. `Zuoqiu-Yingyi/siyuan-plugin-jupyter-client@4a93ba6a384162b79e520871f776702346b7d8d8`（插件）
43. `Zuoqiu-Yingyi/siyuan-plugin-keepass@361f318cd2cb89f25fee2f42e318aadc8d9c0bdb`（插件）
44. `Zuoqiu-Yingyi/siyuan-plugin-monaco-editor@f1f3beabe29993fdb061f097788483bf009afdf5`（插件）
45. `Zuoqiu-Yingyi/siyuan-plugin-typewriter@cbc6ec85d42567ad5db1df67007f669ba478a339`（插件）
46. `Zuoqiu-Yingyi/siyuan-plugin-wakatime@20572b49bd184572571f4c58364b037a34638dd1`（插件）
47. `Zuoqiu-Yingyi/siyuan-plugin-webview@ab5943973dfcea9d30f7abfab98ea33f2e28befd`（插件）