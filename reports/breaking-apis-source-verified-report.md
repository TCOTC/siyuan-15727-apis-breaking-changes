# 废弃 API 自动扫描

生成时间：2026-05-07T08:21:33.066Z
依据 issue：[SiYuan #15727](https://github.com/siyuan-note/siyuan/issues/15727)
**核实方式**：已由 Cursor **子代理**按批次阅读 `reports/agent-batches/batch-*.json` 中的源码命中并写入 `batch-*-out.json`，再经 `merge-agent-batch-outputs.mjs` 合并（见本仓库 `verified-findings.json` 的 `mergedFrom`）。未进入源码命中的包见文末说明。
说明：下列 **确认项** 链接指向 **GitHub 源码 blob 指定行**（`confirmed: true`）。
**@ 作者**：已 `--no-github-resolve`，使用 `github-owner-cache.json` 或仓库 URL 中的 owner。

## 摘要

- 已分析包：47 个；**确认存在废弃/需跟进 API 用法** 的包：29 个。

## 详细清单

### Achuan-2/siyuan-plugin-copilot
@Achuan-2

- **类型**：插件
- **版本**：[`Achuan-2/siyuan-plugin-copilot@fda73dab399e8b60b476528f59779b488c5ccd92`](https://github.com/Achuan-2/siyuan-plugin-copilot/tree/fda73dab399e8b60b476528f59779b488c5ccd92) · [OSS package.zip](https://oss.b3logfile.com/package/Achuan-2/siyuan-plugin-copilot@fda73dab399e8b60b476528f59779b488c5ccd92)

#### 移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:768`
- **GitHub（点击跳转）**：https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/src/api.ts#L768
- **说明**：TypeScript 类型仍使用 values[].rowID，与批量接口字段变更相关 请求或组件载荷含 rowID，与 AV 接口同行

```ts
export async function batchSetAttributeViewBlockAttrs(avID: string, values: Array<{ keyID: string, rowID: string, value: any }>): Promise<any> {
```

#### 移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:773`
- **GitHub（点击跳转）**：https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/src/api.ts#L773
- **说明**：TypeScript 类型仍使用 values[].rowID，与批量接口字段变更相关

```ts
let url = '/api/av/batchSetAttributeViewBlockAttrs';
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/index.ts:1504`
- **GitHub（点击跳转）**：https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/src/tools/index.ts#L1504
- **说明**：工具 schema/示例仍指导传入 rowID 至批量接口

```ts
- rowID: 行ID
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/index.ts:1512`
- **GitHub（点击跳转）**：https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/src/tools/index.ts#L1512
- **说明**：工具 schema/示例仍指导传入 rowID 至批量接口

```ts
{ "keyID": "20250716235026-njmx362", "rowID": "20250716235124-6qqlnpw", "value": { "block": { "content": "Test" } } },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/index.ts:1513`
- **GitHub（点击跳转）**：https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/src/tools/index.ts#L1513
- **说明**：工具 schema/示例仍指导传入 rowID 至批量接口

```ts
{ "keyID": "20250716235026-a0v1j35", "rowID": "20250716235124-6qqlnpw", "value": { "number": { "content": 111 } } },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/index.ts:1514`
- **GitHub（点击跳转）**：https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/src/tools/index.ts#L1514
- **说明**：工具 schema/示例仍指导传入 rowID 至批量接口

```ts
{ "keyID": "20250716235026-a0v1j35", "rowID": "20250716235124-6qqlnpw", "value": { "mSelect": [{ "content": "选项1", "color": "2" }] } }
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/index.ts:1535`
- **GitHub（点击跳转）**：https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/src/tools/index.ts#L1535
- **说明**：工具 schema/示例仍指导传入 rowID 至批量接口

```ts
description: '属性值数组，每个元素包含 keyID、rowID 和 value',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/index.ts:1538`
- **GitHub（点击跳转）**：https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/src/tools/index.ts#L1538
- **说明**：工具 schema/示例仍指导传入 rowID 至批量接口

```ts
description: '单元格值对象，如 { "keyID": "列ID", "rowID": "行ID", "value": { "text": { "content": "文本" } } }',
```

#### 移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/index.ts:3675`
- **GitHub（点击跳转）**：https://github.com/Achuan-2/siyuan-plugin-copilot/blob/fda73dab399e8b60b476528f59779b488c5ccd92/src/tools/index.ts#L3675
- **说明**：批量工具透传 values，类型/文档仍用 rowID

```ts
const result = await batchSetAttributeViewBlockAttrs(avID, normalizedValues);
```

---

### AirParty/siyuan-plugin-niop-DataBaseTable
@AirParty

- **类型**：插件
- **版本**：[`AirParty/siyuan-plugin-niop-DataBaseTable@0cecc24224ff16930bc8bcc91cdac9d79ec90f46`](https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/tree/0cecc24224ff16930bc8bcc91cdac9d79ec90f46) · [OSS package.zip](https://oss.b3logfile.com/package/AirParty/siyuan-plugin-niop-DataBaseTable@0cecc24224ff16930bc8bcc91cdac9d79ec90f46)

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:45`
- **GitHub（点击跳转）**：https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/blob/0cecc24224ff16930bc8bcc91cdac9d79ec90f46/index.js#L45
- **说明**：请求体仍包含 rowID 字段调用 setAttributeViewBlockAttr fetchPost 调用 setAttributeViewBlockAttr 且载荷含 rowID

```ts
o,l=null)=>{let a=null;o.checkerResult.result&&(a=o.checkerResult.value,(0,k.fetchPost)("/api/av/setAttributeViewBlockAttr",{avID:e,keyID:t,rowID:n,cellID:s,value:a},r=>{l&&l(r)}))},le=(e,t,n,s,o,l=null)=>{(0,k.fetchPost
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:46`
- **GitHub（点击跳转）**：https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/blob/0cecc24224ff16930bc8bcc91cdac9d79ec90f46/index.js#L46
- **说明**：minified 入口行含 rowID 与 AV 调用

```ts
ce(/\n/g,"<br>"),X=(e,t)=>{const n=Ne(t);n!=null?le(e.resourceAVID,t.getAttribute("keyID"),t.getAttribute("rowID"),t.getAttribute("cellID"),n):console.log(`error with ${t.getAttribute("niotInput")}`),Me(e,t)},Me=(e,t)=>{
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:307`
- **GitHub（点击跳转）**：https://github.com/AirParty/siyuan-plugin-niop-DataBaseTable/blob/0cecc24224ff16930bc8bcc91cdac9d79ec90f46/index.js#L307
- **说明**：渲染模板含 rowID 属性，供编辑回调写入 AV

```ts
e=n.value.block.content,e=L(e),e=`<span contenteditable="${i}"  niopInput="block" keyID="${n.value.keyID}" rowID="${s.id}" cellID="${n.value.id}">${e}</span>`;break;case"text":e=n.value.text.content,e=L(e),e=`<span conte
```

---

### frostime/sy-f-misc
@frostime

- **类型**：插件
- **版本**：[`frostime/sy-f-misc@0b61be5dcb8114d22f864606ed7f5b79e959998d`](https://github.com/frostime/sy-f-misc/tree/0b61be5dcb8114d22f864606ed7f5b79e959998d) · [OSS package.zip](https://oss.b3logfile.com/package/frostime/sy-f-misc@0b61be5dcb8114d22f864606ed7f5b79e959998d)

#### 移除 `/api/av/searchAttributeViewNonRelationKey`。请使用 `/api/av/getAttributeViewKeysByAvID` 并在客户端实现过滤逻辑

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api/av.ts:524`
- **GitHub（点击跳转）**：https://github.com/frostime/sy-f-misc/blob/0b61be5dcb8114d22f864606ed7f5b79e959998d/src/api/av.ts#L524
- **说明**：调用已移除的 searchAttributeViewNonRelationKey

```ts
export const searchAttributeViewNonRelationKey = async (
```

#### 移除 `/api/av/searchAttributeViewNonRelationKey`。请使用 `/api/av/getAttributeViewKeysByAvID` 并在客户端实现过滤逻辑

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api/av.ts:530`
- **GitHub（点击跳转）**：https://github.com/frostime/sy-f-misc/blob/0b61be5dcb8114d22f864606ed7f5b79e959998d/src/api/av.ts#L530
- **说明**：调用已移除的 searchAttributeViewNonRelationKey

```ts
const result = await request('/api/av/searchAttributeViewNonRelationKey', {
```

#### 移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/func/post-doc/core.ts:213`
- **GitHub（点击跳转）**：https://github.com/frostime/sy-f-misc/blob/0b61be5dcb8114d22f864606ed7f5b79e959998d/src/func/post-doc/core.ts#L213
- **说明**：调用已移除的 refreshFiletree 接口

```ts
await request(host, port, token, '/api/filetree/refreshFiletree', {});
```

---

### Glaube-TY/siyuan-douban
@Glaube-TY

- **类型**：插件
- **版本**：[`Glaube-TY/siyuan-douban@6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702`](https://github.com/Glaube-TY/siyuan-douban/tree/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702) · [OSS package.zip](https://oss.b3logfile.com/package/Glaube-TY/siyuan-douban@6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702)

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/utils/bookHandling/bindBookToNote.ts:21`
- **GitHub（点击跳转）**：https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/src/utils/bookHandling/bindBookToNote.ts#L21
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
await fetchSyncPost('/api/av/setAttributeViewBlockAttr', {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/utils/bookHandling/bindBookToNote.ts:24`
- **GitHub（点击跳转）**：https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/src/utils/bookHandling/bindBookToNote.ts#L24
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
"rowID": blockID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/utils/weread/addWereadMpAccounts.ts:337`
- **GitHub（点击跳转）**：https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/src/utils/weread/addWereadMpAccounts.ts#L337
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
rowID: blockID,
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/utils/weread/addWereadMpAccounts.ts:362`
- **GitHub（点击跳转）**：https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/src/utils/weread/addWereadMpAccounts.ts#L362
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
await fetchSyncPost("/api/av/setAttributeViewBlockAttr", updatePayload);
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/utils/weread/addWereadMpAccounts.ts:487`
- **GitHub（点击跳转）**：https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/src/utils/weread/addWereadMpAccounts.ts#L487
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
await fetchSyncPost("/api/av/setAttributeViewBlockAttr", {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/utils/weread/addWereadMpAccounts.ts:490`
- **GitHub（点击跳转）**：https://github.com/Glaube-TY/siyuan-douban/blob/6cc7cfe805ed037a38b3b2196b3fc2cbe2a64702/src/utils/weread/addWereadMpAccounts.ts#L490
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
rowID: blockID,
```

---

### HaoCeans/siyuan-toolbar-customizer
@HaoCeans

- **类型**：插件
- **版本**：[`HaoCeans/siyuan-toolbar-customizer@1ac8676b34e3e96c58c32d3dbffc475388974d1f`](https://github.com/HaoCeans/siyuan-toolbar-customizer/tree/1ac8676b34e3e96c58c32d3dbffc475388974d1f) · [OSS package.zip](https://oss.b3logfile.com/package/HaoCeans/siyuan-toolbar-customizer@1ac8676b34e3e96c58c32d3dbffc475388974d1f)

#### 移除 `/api/system/reloadUI`。请使用 `/api/ui/reloadUI`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/index.ts:432`
- **GitHub（点击跳转）**：https://github.com/HaoCeans/siyuan-toolbar-customizer/blob/1ac8676b34e3e96c58c32d3dbffc475388974d1f/src/index.ts#L432
- **说明**：仍调用已移除的 /api/system/reloadUI

```ts
fetchSyncPost('/api/system/reloadUI', {})
```

#### 移除 `/api/system/reloadUI`。请使用 `/api/ui/reloadUI`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/index.ts:861`
- **GitHub（点击跳转）**：https://github.com/HaoCeans/siyuan-toolbar-customizer/blob/1ac8676b34e3e96c58c32d3dbffc475388974d1f/src/index.ts#L861
- **说明**：仍调用已移除的 /api/system/reloadUI

```ts
await fetchSyncPost('/api/system/reloadUI', {})
```

#### 移除 `/api/system/reloadUI`。请使用 `/api/ui/reloadUI`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/settings/desktop.ts:747`
- **GitHub（点击跳转）**：https://github.com/HaoCeans/siyuan-toolbar-customizer/blob/1ac8676b34e3e96c58c32d3dbffc475388974d1f/src/settings/desktop.ts#L747
- **说明**：仍调用已移除的 /api/system/reloadUI

```ts
await fetchSyncPost('/api/system/reloadUI', {})
```

---

### hito0512/DynamicTodo
@hito0512

- **类型**：挂件
- **版本**：[`hito0512/DynamicTodo@80269ce5923cbe5319365cd56df93530db635573`](https://github.com/hito0512/DynamicTodo/tree/80269ce5923cbe5319365cd56df93530db635573) · [OSS package.zip](https://oss.b3logfile.com/package/hito0512/DynamicTodo@80269ce5923cbe5319365cd56df93530db635573)

#### 移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`script/api.js:1`
- **GitHub（点击跳转）**：https://github.com/hito0512/DynamicTodo/blob/80269ce5923cbe5319365cd56df93530db635573/script/api.js#L1
- **说明**：代码引用 refreshFiletree，与文件树刷新 API 相关

```ts
s httpRequest,httpGet,httpPost,获取文件内容 as getFileContent,写入文件 as putFile,克隆文档 as duplicateDoc,刷新文档树 as refreshFiletree,以id获取完整人类可读路径 as getFullHPathByID,获取块信息 as getBlockInfo,getRefIDs,getBlockDOM,getDocInfo,createBacklin
```

---

### HowcanoeWang/siyuan-plugin-background-cover
@HowcanoeWang

- **类型**：插件
- **版本**：[`HowcanoeWang/siyuan-plugin-background-cover@3e383bb28c21b6427a70c61fedb220763427c4ef`](https://github.com/HowcanoeWang/siyuan-plugin-background-cover/tree/3e383bb28c21b6427a70c61fedb220763427c4ef) · [OSS package.zip](https://oss.b3logfile.com/package/HowcanoeWang/siyuan-plugin-background-cover@3e383bb28c21b6427a70c61fedb220763427c4ef)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/utils/api.ts:331`
- **GitHub（点击跳转）**：https://github.com/HowcanoeWang/siyuan-plugin-background-cover/blob/3e383bb28c21b6427a70c61fedb220763427c4ef/src/utils/api.ts#L331
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
const setResponse = await this.siyuanRequest("/api/storage/setLocalStorage", {
```

---

### hqweay/siyuan-hqweay-go
@hqweay

- **类型**：插件
- **版本**：[`hqweay/siyuan-hqweay-go@190adb71d9e9366d63543a9d3c9db0c33bb2a47a`](https://github.com/hqweay/siyuan-hqweay-go/tree/190adb71d9e9366d63543a9d3c9db0c33bb2a47a) · [OSS package.zip](https://oss.b3logfile.com/package/hqweay/siyuan-hqweay-go@190adb71d9e9366d63543a9d3c9db0c33bb2a47a)

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/myscripts/dbUtil.ts:102`
- **GitHub（点击跳转）**：https://github.com/hqweay/siyuan-hqweay-go/blob/190adb71d9e9366d63543a9d3c9db0c33bb2a47a/src/myscripts/dbUtil.ts#L102
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
rowID: this._getRowIdByBlockId(blockId),
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/myscripts/dbUtil.ts:119`
- **GitHub（点击跳转）**：https://github.com/hqweay/siyuan-hqweay-go/blob/190adb71d9e9366d63543a9d3c9db0c33bb2a47a/src/myscripts/dbUtil.ts#L119
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
"/api/av/setAttributeViewBlockAttr",
```

---

### InEase/siyuan-attributes-panel
@TransMux

- **类型**：插件
- **版本**：[`InEase/siyuan-attributes-panel@48ece4f7268620e49bb2254794e662c099d4d74c`](https://github.com/InEase/siyuan-attributes-panel/tree/48ece4f7268620e49bb2254794e662c099d4d74c) · [OSS package.zip](https://oss.b3logfile.com/package/InEase/siyuan-attributes-panel@48ece4f7268620e49bb2254794e662c099d4d74c)

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:98`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L98
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
const { cellID, keyID, rowID, name, value, type, options } = targetField
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:139`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L139
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
"/api/av/setAttributeViewBlockAttr",
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:144`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L144
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
"rowID": rowID,
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:159`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L159
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
"/api/av/setAttributeViewBlockAttr",
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:164`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L164
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
"rowID": rowID,
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:177`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L177
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
"/api/av/setAttributeViewBlockAttr",
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:182`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L182
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
"rowID": rowID,
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:204`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L204
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
"/api/av/setAttributeViewBlockAttr",
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:209`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L209
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
"rowID": rowID,
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:235`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L235
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
"/api/av/setAttributeViewBlockAttr",
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/DbRow.vue:240`
- **GitHub（点击跳转）**：https://github.com/InEase/siyuan-attributes-panel/blob/48ece4f7268620e49bb2254794e662c099d4d74c/src/components/DbRow.vue#L240
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
"rowID": rowID,
```

---

### Lizhen0628/siyuan-ai
@Lizhen0628

- **类型**：插件
- **版本**：[`Lizhen0628/siyuan-ai@3a18996dab692257f984996683b0b978b38c2685`](https://github.com/Lizhen0628/siyuan-ai/tree/3a18996dab692257f984996683b0b978b38c2685) · [OSS package.zip](https://oss.b3logfile.com/package/Lizhen0628/siyuan-ai@3a18996dab692257f984996683b0b978b38c2685)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:6`
- **GitHub（点击跳转）**：https://github.com/Lizhen0628/siyuan-ai/blob/3a18996dab692257f984996683b0b978b38c2685/index.js#L6
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

---

### lk251066/siyuan-copilot-codex
@lk251066

- **类型**：插件
- **版本**：[`lk251066/siyuan-copilot-codex@0cd011626c54069fafcaae63b82315bf631c634b`](https://github.com/lk251066/siyuan-copilot-codex/tree/0cd011626c54069fafcaae63b82315bf631c634b) · [OSS package.zip](https://oss.b3logfile.com/package/lk251066/siyuan-copilot-codex@0cd011626c54069fafcaae63b82315bf631c634b)

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`mcp/siyuan-mcp/index.cjs:1487`
- **GitHub（点击跳转）**：https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/mcp/siyuan-mcp/index.cjs#L1487
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
return await siyuanFetch('/api/av/setAttributeViewBlockAttr', { avID, keyID, itemID, value });
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:757`
- **GitHub（点击跳转）**：https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/src/api.ts#L757
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
let url = '/api/av/setAttributeViewBlockAttr';
```

#### 移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:766`
- **GitHub（点击跳转）**：https://github.com/lk251066/siyuan-copilot-codex/blob/0cd011626c54069fafcaae63b82315bf631c634b/src/api.ts#L766
- **说明**：批量接口相关代码仍出现 rowID 字段 请求或组件载荷含 rowID，与 AV 接口同行

```ts
export async function batchSetAttributeViewBlockAttrs(avID: string, values: Array<{ keyID: string, rowID: string, value: any }>): Promise<any> {
```

---

### loonghfut/siyuan-database-display
@loonghfut

- **类型**：插件
- **版本**：[`loonghfut/siyuan-database-display@3432878abe41b4511cd1b1031e426573056db64e`](https://github.com/loonghfut/siyuan-database-display/tree/3432878abe41b4511cd1b1031e426573056db64e) · [OSS package.zip](https://oss.b3logfile.com/package/loonghfut/siyuan-database-display@3432878abe41b4511cd1b1031e426573056db64e)

#### 移除 `/api/av/searchAttributeViewNonRelationKey`。请使用 `/api/av/getAttributeViewKeysByAvID` 并在客户端实现过滤逻辑

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/db_pro.ts:425`
- **GitHub（点击跳转）**：https://github.com/loonghfut/siyuan-database-display/blob/3432878abe41b4511cd1b1031e426573056db64e/src/db_pro.ts#L425
- **说明**：调用已移除的 searchAttributeViewNonRelationKey

```ts
return await this.request('searchAttributeViewNonRelationKey', { avID, keyword });
```

---

### LunaNorth/siyuan-deco
@LunaNorth

- **类型**：插件
- **版本**：[`LunaNorth/siyuan-deco@f6bb5e5ace132fdb77d3c063bc5f9051042bca40`](https://github.com/LunaNorth/siyuan-deco/tree/f6bb5e5ace132fdb77d3c063bc5f9051042bca40) · [OSS package.zip](https://oss.b3logfile.com/package/LunaNorth/siyuan-deco@f6bb5e5ace132fdb77d3c063bc5f9051042bca40)

#### 移除 `/api/attr/resetBlockAttrs`。请配合使用 `/api/attr/setBlockAttrs` 与 `/api/attr/getBlockAttrs`。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:4377`
- **GitHub（点击跳转）**：https://github.com/LunaNorth/siyuan-deco/blob/f6bb5e5ace132fdb77d3c063bc5f9051042bca40/index.js#L4377
- **说明**：构建产物含 resetBlockAttrs，对应已移除的 /api/attr/resetBlockAttrs

```ts
const resetResult = await this.callSiyuanAPI('/api/attr/resetBlockAttrs', {
```

---

### Macavity/siyuan-database-properties-panel
@Macavity

- **类型**：插件
- **版本**：[`Macavity/siyuan-database-properties-panel@e88ca1b843eac572bd2ed7ac8737661adeafde5e`](https://github.com/Macavity/siyuan-database-properties-panel/tree/e88ca1b843eac572bd2ed7ac8737661adeafde5e) · [OSS package.zip](https://oss.b3logfile.com/package/Macavity/siyuan-database-properties-panel@e88ca1b843eac572bd2ed7ac8737661adeafde5e)

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:303`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/api.ts#L303
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
rowID: string;
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:316`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/api.ts#L316
- **说明**：封装仍以 rowID 字段组装 setAttributeViewBlockAttr 请求体

```ts
export async function setAttributeViewBlockAttr(
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:319`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/api.ts#L319
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
rowID: string,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:325`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/api.ts#L325
- **说明**：set 请求体字面量含 rowID 字段

```ts
rowID,
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:328`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/api.ts#L328
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
const url = "/api/av/setAttributeViewBlockAttr";
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/AttributeViewValue.vue:29`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/components/AttributeViewValue.vue#L29
- **说明**：运行时调用 set 接口并传入行 ID 参数

```ts
await setAttributeViewBlockAttr(props.avId, props.keyId, props.rowId, {
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/AttributeViewValue.vue:38`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/components/AttributeViewValue.vue#L38
- **说明**：运行时调用 set 接口并传入行 ID 参数

```ts
await setAttributeViewBlockAttr(props.avId, props.keyId, props.rowId, {
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/AttributeViewValue.vue:45`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/components/AttributeViewValue.vue#L45
- **说明**：运行时调用 set 接口并传入行 ID 参数

```ts
await setAttributeViewBlockAttr(props.avId, props.keyId, props.rowId, {
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/AttributeViewValue.vue:52`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/components/AttributeViewValue.vue#L52
- **说明**：运行时调用 set 接口并传入行 ID 参数

```ts
await setAttributeViewBlockAttr(props.avId, props.keyId, props.rowId, {
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/AttributeViewValue.vue:59`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/components/AttributeViewValue.vue#L59
- **说明**：运行时调用 set 接口并传入行 ID 参数

```ts
await setAttributeViewBlockAttr(props.avId, props.keyId, props.rowId, {
```

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/components/AttributeViewValue.vue:67`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/components/AttributeViewValue.vue#L67
- **说明**：运行时调用 set 接口并传入行 ID 参数

```ts
await setAttributeViewBlockAttr(props.avId, props.keyId, props.rowId, {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/PluginPanel.vue:61`
- **GitHub（点击跳转）**：https://github.com/Macavity/siyuan-database-properties-panel/blob/e88ca1b843eac572bd2ed7ac8737661adeafde5e/src/PluginPanel.vue#L61
- **说明**：请求或组件载荷含 rowID，与 AV 接口同行

```ts
rowID: string;
```

---

### notesynchelper/siyuan-notehelper
@notesynchelper

- **类型**：插件
- **版本**：[`notesynchelper/siyuan-notehelper@76f7a18ad1ae59b77cccf13d52d3781e9499a022`](https://github.com/notesynchelper/siyuan-notehelper/tree/76f7a18ad1ae59b77cccf13d52d3781e9499a022) · [OSS package.zip](https://oss.b3logfile.com/package/notesynchelper/siyuan-notehelper@76f7a18ad1ae59b77cccf13d52d3781e9499a022)

#### 移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/sync/syncManager.ts:171`
- **GitHub（点击跳转）**：https://github.com/notesynchelper/siyuan-notehelper/blob/76f7a18ad1ae59b77cccf13d52d3781e9499a022/src/sync/syncManager.ts#L171
- **说明**：代码引用 refreshFiletree，与文件树刷新 API 相关

```ts
await this.refreshFiletree();
```

#### 移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/sync/syncManager.ts:258`
- **GitHub（点击跳转）**：https://github.com/notesynchelper/siyuan-notehelper/blob/76f7a18ad1ae59b77cccf13d52d3781e9499a022/src/sync/syncManager.ts#L258
- **说明**：代码引用 refreshFiletree，与文件树刷新 API 相关

```ts
private async refreshFiletree(): Promise<void> {
```

#### 移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/sync/syncManager.ts:263`
- **GitHub（点击跳转）**：https://github.com/notesynchelper/siyuan-notehelper/blob/76f7a18ad1ae59b77cccf13d52d3781e9499a022/src/sync/syncManager.ts#L263
- **说明**：调用已移除的 refreshFiletree 接口

```ts
await fetch('/api/filetree/refreshFiletree', {
```

#### 移除 `/api/filetree/refreshFiletree`。请使用 `/api/system/rebuildDataIndex`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/sync/syncManager.ts:282`
- **GitHub（点击跳转）**：https://github.com/notesynchelper/siyuan-notehelper/blob/76f7a18ad1ae59b77cccf13d52d3781e9499a022/src/sync/syncManager.ts#L282
- **说明**：调用已移除的 refreshFiletree 接口

```ts
await fetch('/api/filetree/refreshFiletree', {
```

---

### Szerelem0617/siyuan-plugins-index
@Szerelem0617

- **类型**：插件
- **版本**：[`Szerelem0617/siyuan-plugins-index@b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422`](https://github.com/Szerelem0617/siyuan-plugins-index/tree/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422) · [OSS package.zip](https://oss.b3logfile.com/package/Szerelem0617/siyuan-plugins-index@b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422)

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:130`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L130
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
const rowID = isHeader ? null : row?.getAttribute("data-id")!;
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:150`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L150
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
updateCellValue(protyleInstance, avID, rowID!, colID, val);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:161`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L161
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
click: () => openEmojiDialog(protyleInstance, avID, rowID || "", colID, isHeader, avBlockID, event)
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:173`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L173
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
click: () => openBuiltInImagesDialog(protyleInstance, avID, rowID || "", colID, isHeader, avBlockID)
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:179`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L179
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
click: () => openAssetDialog(protyleInstance, avID, rowID || "", colID, isHeader, avBlockID)
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:204`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L204
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
click: () => openTemplateDialog(protyleInstance, avID, rowID || "", colID, avBlockID, isHeader)
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:255`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L255
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
click: () => syncAttribute(avID, rowID || "first", colID, "level", avBlockID)
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:260`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L260
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
click: () => syncAttribute(avID, rowID || "first", colID, "siblings", avBlockID)
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:265`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L265
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
click: () => syncAttribute(avID, rowID || "first", colID, "descendants", avBlockID)
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:270`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L270
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
click: () => syncAttribute(avID, rowID || "first", colID, "filtered", avBlockID)
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/events.ts:285`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/events.ts#L285
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
click: () => syncAttribute(avID, rowID || "first", colID, "filtered", avBlockID)
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:103`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L103
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
export async function updateCellValue(protyleInstance: any, avID: string, rowID: string, colID: string, newValue: string) {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:105`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L105
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
console.log(`[Data] Updating cell: Row [${rowID}], Col [${colID}]`, { newValue });
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:109`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L109
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
const row = rows.find((r: any) => r.id === rowID);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:131`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L131
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
id: cellData.id, avID: avID, keyID: colID, rowID: rowID, data: updateData
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:150`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L150
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
export function openEmojiDialog(protyleInstance: any, avID: string, rowID: string, colID: string, isBatch = false, avBlockID = "", event?: MouseEvent) {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:165`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L165
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
updateCellValue(protyleInstance, avID, rowID, colID, decodedEmoji);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:175`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L175
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
export function openBuiltInImagesDialog(protyleInstance: any, avID: string, rowID: string, colID: string, isBatch = false, avBlockID = "") {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:195`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L195
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
updateCellValue(protyleInstance, avID, rowID, colID, bgStyle);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:202`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L202
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
export function openAssetDialog(protyleInstance: any, avID: string, rowID: string, colID: string, isBatch = false, avBlockID = "") {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:275`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L275
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
updateCellValue(protyleInstance, avID, rowID, colID, finalVal);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:312`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L312
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
export function openTemplateDialog(protyleInstance: any, avID: string, rowID: string, colID: string, avBlockID: string, isBatch = false) {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/special/special-handlers.ts:388`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/special/special-handlers.ts#L388
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
updateCellValue(protyleInstance, avID, rowID, colID, content);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/sync/attribute-sync.ts:9`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/sync/attribute-sync.ts#L9
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
export async function syncAttribute(avID: string, rowID: string, colID: string, mode: "level" | "siblings" | "descendants" | "filtered", avBlockID: string) {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/sync/attribute-sync.ts:11`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/sync/attribute-sync.ts#L11
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
console.log(`[Sync-V2] Starting sync. Mode: ${mode}, Source RowID: ${rowID}, ColID: ${colID}`);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/features/data/attribute-view/sync/attribute-sync.ts:21`
- **GitHub（点击跳转）**：https://github.com/Szerelem0617/siyuan-plugins-index/blob/b5e6e99c7f75d9ff514a0c890bd9cf6bec26b422/src/features/data/attribute-view/sync/attribute-sync.ts#L21
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
const sourceRow = (rowID === "first") ? sourceRows[0] : sourceRows.find((r: any) => r.id === rowID);
```

---

### TCOTC/install-package
@TCOTC

- **类型**：插件
- **版本**：[`TCOTC/install-package@3d8388ba7af59fc6ecfa4ea182c78a141b866ba9`](https://github.com/TCOTC/install-package/tree/3d8388ba7af59fc6ecfa4ea182c78a141b866ba9) · [OSS package.zip](https://oss.b3logfile.com/package/TCOTC/install-package@3d8388ba7af59fc6ecfa4ea182c78a141b866ba9)

#### 移除 `/api/system/reloadUI`。请使用 `/api/ui/reloadUI`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/index.ts:1061`
- **GitHub（点击跳转）**：https://github.com/TCOTC/install-package/blob/3d8388ba7af59fc6ecfa4ea182c78a141b866ba9/src/index.ts#L1061
- **说明**：仍调用已移除的 /api/system/reloadUI

```ts
//             fetchPost('/api/system/reloadUI');
```

#### 移除 `/api/system/reloadUI`。请使用 `/api/ui/reloadUI`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/index.ts:1134`
- **GitHub（点击跳转）**：https://github.com/TCOTC/install-package/blob/3d8388ba7af59fc6ecfa4ea182c78a141b866ba9/src/index.ts#L1134
- **说明**：仍调用已移除的 /api/system/reloadUI

```ts
console.log('User confirmed UI reload, calling /api/system/reloadUI API...');
```

#### 移除 `/api/system/reloadUI`。请使用 `/api/ui/reloadUI`

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/index.ts:1135`
- **GitHub（点击跳转）**：https://github.com/TCOTC/install-package/blob/3d8388ba7af59fc6ecfa4ea182c78a141b866ba9/src/index.ts#L1135
- **说明**：仍调用已移除的 /api/system/reloadUI

```ts
fetchPost('/api/system/reloadUI');
```

---

### xueweizhong/siyuan-plugin-kanban-archiver
@xueweizhong

- **类型**：插件
- **版本**：[`xueweizhong/siyuan-plugin-kanban-archiver@52a9db72baef252830fe5fbfd18864dacfa6497d`](https://github.com/xueweizhong/siyuan-plugin-kanban-archiver/tree/52a9db72baef252830fe5fbfd18864dacfa6497d) · [OSS package.zip](https://oss.b3logfile.com/package/xueweizhong/siyuan-plugin-kanban-archiver@52a9db72baef252830fe5fbfd18864dacfa6497d)

#### 移除 `/api/av/setAttributeViewBlockAttr` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:716`
- **GitHub（点击跳转）**：https://github.com/xueweizhong/siyuan-plugin-kanban-archiver/blob/52a9db72baef252830fe5fbfd18864dacfa6497d/src/api.ts#L716
- **说明**：与 setAttributeViewBlockAttr 相关，需关注 rowID 迁移

```ts
let url = '/api/av/setAttributeViewBlockAttr';
```

#### 移除 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数。请使用 `itemID` 参数

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/api.ts:725`
- **GitHub（点击跳转）**：https://github.com/xueweizhong/siyuan-plugin-kanban-archiver/blob/52a9db72baef252830fe5fbfd18864dacfa6497d/src/api.ts#L725
- **说明**：批量接口相关代码仍出现 rowID 字段 请求或组件载荷含 rowID，与 AV 接口同行

```ts
export async function batchSetAttributeViewBlockAttrs(avID: string, values: Array<{ keyID: string, rowID: string, value: any }>): Promise<any> {
```

---

### yangmingyuan380/siyuan-plugin-task-management
@yangmingyuan380

- **类型**：插件
- **版本**：[`yangmingyuan380/siyuan-plugin-task-management@096c43673f102f4ad386794324b973115e7d10ef`](https://github.com/yangmingyuan380/siyuan-plugin-task-management/tree/096c43673f102f4ad386794324b973115e7d10ef) · [OSS package.zip](https://oss.b3logfile.com/package/yangmingyuan380/siyuan-plugin-task-management@096c43673f102f4ad386794324b973115e7d10ef)

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/services/databaseService.ts:390`
- **GitHub（点击跳转）**：https://github.com/yangmingyuan380/siyuan-plugin-task-management/blob/096c43673f102f4ad386794324b973115e7d10ef/src/services/databaseService.ts#L390
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
rowID: rowId,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/services/databaseService.ts:451`
- **GitHub（点击跳转）**：https://github.com/yangmingyuan380/siyuan-plugin-task-management/blob/096c43673f102f4ad386794324b973115e7d10ef/src/services/databaseService.ts#L451
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
rowID: rowId,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/services/databaseService.ts:484`
- **GitHub（点击跳转）**：https://github.com/yangmingyuan380/siyuan-plugin-task-management/blob/096c43673f102f4ad386794324b973115e7d10ef/src/services/databaseService.ts#L484
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
rowID: rowId,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/services/databaseService.ts:513`
- **GitHub（点击跳转）**：https://github.com/yangmingyuan380/siyuan-plugin-task-management/blob/096c43673f102f4ad386794324b973115e7d10ef/src/services/databaseService.ts#L513
- **说明**：属性视图/数据库业务代码中的行 ID

```ts
rowID: rowId,
```

---

### yangtaihong59/siyuan-plugins-mcp-sisyphus
@yangtaihong59

- **类型**：插件
- **版本**：[`yangtaihong59/siyuan-plugins-mcp-sisyphus@cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c`](https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/tree/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c) · [OSS package.zip](https://oss.b3logfile.com/package/yangtaihong59/siyuan-plugins-mcp-sisyphus@cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c)

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:56`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L56
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID?: string;
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:69`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L69
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rows: Array<{ blockID?: string; primaryKeyText?: string; rowID?: string; rowIDs?: string[]; status?: 'resolved' | 'missing' | 'ambiguous' }>;
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:148`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L148
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
return getStringField(value, ['blockID', 'itemId', 'itemID', 'rowID'])
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:180`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L180
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
const rowID = extractRowIdFromValue(value);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:181`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L181
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
if (!rowID) return;
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:183`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L183
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
let row = rowsById.get(rowID);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:185`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L185
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
row = { rowID, valueIDs: [] };
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:186`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L186
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowsById.set(rowID, row);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:197`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L197
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
const rows = rowsInOrder.filter((row) => row.rowID || row.sourceBlockID || row.valueIDs.length > 0);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:203`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L203
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
if (row.rowID) rowIDs.add(row.rowID);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:204`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L204
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
if (row.sourceBlockID && row.rowID) {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:206`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L206
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
if (!matches.includes(row.rowID)) {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:207`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L207
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
matches.push(row.rowID);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:211`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L211
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
if (!row.rowID) continue;
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:214`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L214
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
if (!matches.includes(row.rowID)) {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:215`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L215
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
matches.push(row.rowID);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:266`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L266
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
on="add_rows") or wait briefly and re-read the database. Only call set_cells after add_rows returns rows[].rowID.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:278`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L278
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
return { blockID, rowID: matchedRowIDs[0] };
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:286`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L286
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
.filter((row) => !('rowID' in row))
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:293`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L293
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rows: Array<{ primaryKeyText: string; rowID: string }>,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:296`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L296
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowLookup.rowIDs.has(row.rowID)
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:302`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L302
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
.map((row) => row.rowID);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:310`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L310
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
detachedRows: Array<{ primaryKeyText: string; rowID: string }> = [],
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:318`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L318
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
unresolvedRowIDs: detachedRows.map((row) => row.rowID),
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:348`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L348
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
): { ok: true; rowID: string } | { ok: false; result: ToolResult } {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:350`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L350
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
return { ok: true, rowID: requestedRowID };
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:359`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L359
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
message: `rowID "${requestedRowID}" is a cell value ID in attribute view "${avID}", not the database row item ID.`,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:361`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L361
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: requestedRowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:365`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L365
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
hint: 'Use the AV row item ID stored in each value.blockID, or the rowID returned by av(action="add_rows"). Do not reuse value.id from set_cells responses as rowID.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:375`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L375
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
message: `rowID "${requestedRowID}" matches multiple cell value records in attribute view "${avID}". Pass a concrete row item ID instead.`,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:377`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L377
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: requestedRowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:392`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L392
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
message: `rowID "${requestedRowID}" is a source block ID in attribute view "${avID}". Use the row item ID instead.`,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:394`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L394
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: requestedRowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:398`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L398
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
hint: 'Use the row item ID stored in value.blockID, or the rowID returned by av(action="add_rows"). The source block ID lives in block.id and is not writable as rowID.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:408`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L408
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
message: `rowID "${requestedRowID}" matches multiple rows in attribute view "${avID}". Pass a concrete row item ID instead of the source block ID.`,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:410`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L410
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: requestedRowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:423`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L423
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
message: `rowID "${requestedRowID}" is not a valid database row item ID in attribute view "${avID}". Pass the canonical row item ID stored in value.blockID.`,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:425`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L425
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: requestedRowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:427`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L427
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
hint: 'Use the rowID returned by av(action="add_rows"), or inspect the block column in av(action="get"): value.blockID is the writable row item ID, while value.id is only the cell value ID.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:885`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L885
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: string,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:890`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L890
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
blockID: rowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:970`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L970
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: row.rowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1182`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1182
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: generateSiYuanNodeId(),
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1190`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1190
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
itemID: row.rowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1213`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1213
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
...detachedRows.map((row) => row.rowID),
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1225`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1225
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
detachedRows.map((row) => ({ primaryKeyText: row.primaryKeyText, rowID: row.rowID })),
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1336`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1336
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: parsed.rowID!,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1358`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1358
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
const validatedRowID = validateRowIdForAv(parsed.avID, 'set_cells', rowLookup, item.rowID, isSingleCellCall ? undefined : index);
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1366`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1366
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: validatedRowID.rowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1367`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1367
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
data: buildStrongCellValue(item.columnID, validatedRowID.rowID, item),
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1377`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1377
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: item.rowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1386`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1386
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
rowID: validatedRowID.rowID,
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`src/tools/av/handlers.ts:1387`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/src/tools/av/handlers.ts#L1387
- **说明**：MCP AV 处理器解析并使用 rowID 定位行以调用内核接口

```ts
data: buildStrongCellValue(item.columnID, validatedRowID.rowID, item),
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:183`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L183
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:194`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L194
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:212`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L212
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:235`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L235
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:248`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L248
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:267`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L267
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:291`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L291
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:303`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L303
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:321`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L321
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
it('rejects set_cells when rowID is a source block ID and suggests the row item ID', async () => {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:338`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L338
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'block-source',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:351`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L351
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
message: 'rowID "block-source" is a source block ID in attribute view "av-1". Use the row item ID instead.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:353`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L353
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'block-source',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:356`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L356
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
hint: 'Use the row item ID stored in value.blockID, or the rowID returned by av(action="add_rows"). The source block ID lives in block.id and is not writable as rowID.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:361`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L361
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
it('rejects set_cells when rowID is a cell value ID and suggests the row item ID', async () => {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:382`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L382
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'value-title-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:395`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L395
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
message: 'rowID "value-title-1" is a cell value ID in attribute view "av-1", not the database row item ID.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:397`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L397
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'value-title-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:400`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L400
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
hint: 'Use the AV row item ID stored in each value.blockID, or the rowID returned by av(action="add_rows"). Do not reuse value.id from set_cells responses as rowID.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:432`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L432
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-2',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:442`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L442
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-2',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:456`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L456
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-2',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:486`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L486
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:497`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L497
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:509`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L509
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:533`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L533
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'row-1', sourceBlockID: 'block-1', valueIDs: ['val-1'] },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:601`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L601
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
it('resolves rows by canonical rowID even when column value order is misaligned', async () => {
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:664`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L664
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'row-1', sourceBlockID: 'block-1', valueIDs: ['value-block-1', 'value-title-1', 'value-cover-1'] },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:665`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L665
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'row-2', sourceBlockID: 'block-2', valueIDs: ['value-block-2', 'value-title-2'] },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1170`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1170
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1263`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1263
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'row-1', columnID: 'col-text', valueType: 'text', text: '早餐' },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1354`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1354
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ blockID: 'block-a', rowID: 'row-a' },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1355`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1355
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ blockID: 'block-b', rowID: 'row-b' },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1421`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1421
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rows: [{ primaryKeyText: 'saaa', rowID: (addOperation?.srcs[0] as { itemID: string }).itemID }],
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1483`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1483
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rows: [{ blockID: 'block-new', rowID: 'row-new' }],
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1540`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1540
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
on="add_rows") or wait briefly and re-read the database. Only call set_cells after add_rows returns rows[].rowID.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1588`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1588
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
on="add_rows") or wait briefly and re-read the database. Only call set_cells after add_rows returns rows[].rowID.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1683`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1683
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'row-1', columnID: 'col-text', valueType: 'text', text: '早餐' },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1684`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1684
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'row-2', columnID: 'col-check', valueType: 'checkbox', checked: true },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1694`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1694
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1706`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1706
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-2',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1752`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1752
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'row-1', columnID: 'col-text', valueType: 'text', text: '早餐' },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1753`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1753
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'row-2', columnID: 'col-check', valueType: 'checkbox', checked: true },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1764`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1764
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1776`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1776
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-2',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1815`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1815
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'row-1', columnID: 'col-text', valueType: 'text', text: '早餐' },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1816`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1816
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'block-2', columnID: 'col-check', valueType: 'checkbox', checked: true },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1827`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1827
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
message: 'rowID "block-2" is a source block ID in attribute view "av-1". Use the row item ID instead.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1829`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1829
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'block-2',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:1833`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L1833
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
hint: 'Use the row item ID stored in value.blockID, or the rowID returned by av(action="add_rows"). The source block ID lives in block.id and is not writable as rowID.',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/av.test.ts:2710`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/av.test.ts#L2710
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ rowID: 'row-stale', sourceBlockID: 'missing-row-block', valueIDs: ['value-stale'] },
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/ui-refresh.test.ts:355`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/ui-refresh.test.ts#L355
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/ui-refresh.test.ts:427`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/ui-refresh.test.ts#L427
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
rowID: 'row-1',
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/validation.test.ts:16`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/validation.test.ts#L16
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
const value = { cells: [{ rowID: 'row-1' }] };
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/validation.test.ts:18`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/validation.test.ts#L18
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
expect(formatIssuePath(['cells', 0, 'rowID'])).toBe('cells[0].rowID');
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/validation.test.ts:19`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/validation.test.ts#L19
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
expect(getValueAtPath(value, ['cells', 0, 'rowID'])).toBe('row-1');
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/validation.test.ts:20`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/validation.test.ts#L20
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
expect(getValueAtPath(value, ['cells', 1, 'rowID'])).toBeUndefined();
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/validation.test.ts:27`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/validation.test.ts#L27
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
cells: z.array(z.object({ rowID: z.string() })),
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/validation.test.ts:29`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/validation.test.ts#L29
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
const result = schema.safeParse({ cells: [{ rowID: 123 }], extra: true });
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/validation.test.ts:33`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/validation.test.ts#L33
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
expect(formatZodIssues(result.error, { cells: [{ rowID: 123 }], extra: true })).toEqual([
```

#### 源码中出现 `rowID` 时对照 #15727：移除 `/api/av/setAttributeViewBlockAttr` 与 `/api/av/batchSetAttributeViewBlockAttrs` 的 `rowID` 参数，请使用 `itemID` 参数。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`tests/unit/tools/validation.test.ts:35`
- **GitHub（点击跳转）**：https://github.com/yangtaihong59/siyuan-plugins-mcp-sisyphus/blob/cea8c46ccdd85b6f47dcf5e4f27bb84fe92e264c/tests/unit/tools/validation.test.ts#L35
- **说明**：测试用例校验基于 rowID 的 AV 工具行为

```ts
{ path: 'cells[0].rowID', message: 'cells[0].rowID has an invalid type.' },
```

---

### Zuoqiu-Yingyi/siyuan-plugin-custom-block
@Zuoqiu-Yingyi

- **类型**：插件
- **版本**：[`Zuoqiu-Yingyi/siyuan-plugin-custom-block@0b44cad3eee9ba9b171ec79aa7a791cb891d6e27`](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-custom-block/tree/0b44cad3eee9ba9b171ec79aa7a791cb891d6e27) · [OSS package.zip](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-custom-block@0b44cad3eee9ba9b171ec79aa7a791cb891d6e27)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:6`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-custom-block/blob/0b44cad3eee9ba9b171ec79aa7a791cb891d6e27/index.js#L6
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

---

### Zuoqiu-Yingyi/siyuan-plugin-custom-fonts
@Zuoqiu-Yingyi

- **类型**：插件
- **版本**：[`Zuoqiu-Yingyi/siyuan-plugin-custom-fonts@698960959902f0a40fc3334f8f42f33ae6b082a5`](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-custom-fonts/tree/698960959902f0a40fc3334f8f42f33ae6b082a5) · [OSS package.zip](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-custom-fonts@698960959902f0a40fc3334f8f42f33ae6b082a5)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:6`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-custom-fonts/blob/698960959902f0a40fc3334f8f42f33ae6b082a5/index.js#L6
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

---

### Zuoqiu-Yingyi/siyuan-plugin-inbox
@Zuoqiu-Yingyi

- **类型**：插件
- **版本**：[`Zuoqiu-Yingyi/siyuan-plugin-inbox@b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42`](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-inbox/tree/b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42) · [OSS package.zip](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-inbox@b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`assets/inbox-aHbzAbC0.js:39`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-inbox/blob/b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42/assets/inbox-aHbzAbC0.js#L39
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:15`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-inbox/blob/b29aef3b4eb9557b1047300ef5a0b4c1b8c6cd42/index.js#L15
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

---

### Zuoqiu-Yingyi/siyuan-plugin-jupyter-client
@Zuoqiu-Yingyi

- **类型**：插件
- **版本**：[`Zuoqiu-Yingyi/siyuan-plugin-jupyter-client@4a93ba6a384162b79e520871f776702346b7d8d8`](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-jupyter-client/tree/4a93ba6a384162b79e520871f776702346b7d8d8) · [OSS package.zip](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-jupyter-client@4a93ba6a384162b79e520871f776702346b7d8d8)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:281`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-jupyter-client/blob/4a93ba6a384162b79e520871f776702346b7d8d8/index.js#L281
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`workers/jupyter.js:2973`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-jupyter-client/blob/4a93ba6a384162b79e520871f776702346b7d8d8/workers/jupyter.js#L2973
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
setLocalStorage: { pathname: "/api/storage/setLocalStorage", method: "POST" },
```

---

### Zuoqiu-Yingyi/siyuan-plugin-keepass
@Zuoqiu-Yingyi

- **类型**：插件
- **版本**：[`Zuoqiu-Yingyi/siyuan-plugin-keepass@361f318cd2cb89f25fee2f42e318aadc8d9c0bdb`](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-keepass/tree/361f318cd2cb89f25fee2f42e318aadc8d9c0bdb) · [OSS package.zip](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-keepass@361f318cd2cb89f25fee2f42e318aadc8d9c0bdb)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:5`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-keepass/blob/361f318cd2cb89f25fee2f42e318aadc8d9c0bdb/index.js#L5
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`keeweb/plugins/siyuan/plugin.js:5`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-keepass/blob/361f318cd2cb89f25fee2f42e318aadc8d9c0bdb/keeweb/plugins/siyuan/plugin.js#L5
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

---

### Zuoqiu-Yingyi/siyuan-plugin-monaco-editor
@Zuoqiu-Yingyi

- **类型**：插件
- **版本**：[`Zuoqiu-Yingyi/siyuan-plugin-monaco-editor@f1f3beabe29993fdb061f097788483bf009afdf5`](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-monaco-editor/tree/f1f3beabe29993fdb061f097788483bf009afdf5) · [OSS package.zip](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-monaco-editor@f1f3beabe29993fdb061f097788483bf009afdf5)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`assets/vditor-CIzTyJV1.js:279`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-monaco-editor/blob/f1f3beabe29993fdb061f097788483bf009afdf5/assets/vditor-CIzTyJV1.js#L279
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:5211`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-monaco-editor/blob/f1f3beabe29993fdb061f097788483bf009afdf5/index.js#L5211
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

---

### Zuoqiu-Yingyi/siyuan-plugin-typewriter
@Zuoqiu-Yingyi

- **类型**：插件
- **版本**：[`Zuoqiu-Yingyi/siyuan-plugin-typewriter@cbc6ec85d42567ad5db1df67007f669ba478a339`](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-typewriter/tree/cbc6ec85d42567ad5db1df67007f669ba478a339) · [OSS package.zip](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-typewriter@cbc6ec85d42567ad5db1df67007f669ba478a339)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:6`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-typewriter/blob/cbc6ec85d42567ad5db1df67007f669ba478a339/index.js#L6
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

---

### Zuoqiu-Yingyi/siyuan-plugin-wakatime
@Zuoqiu-Yingyi

- **类型**：插件
- **版本**：[`Zuoqiu-Yingyi/siyuan-plugin-wakatime@20572b49bd184572571f4c58364b037a34638dd1`](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-wakatime/tree/20572b49bd184572571f4c58364b037a34638dd1) · [OSS package.zip](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-wakatime@20572b49bd184572571f4c58364b037a34638dd1)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:142`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-wakatime/blob/20572b49bd184572571f4c58364b037a34638dd1/index.js#L142
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`workers/wakatime.js:3021`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-wakatime/blob/20572b49bd184572571f4c58364b037a34638dd1/workers/wakatime.js#L3021
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
setLocalStorage: { pathname: "/api/storage/setLocalStorage", method: "POST" },
```

---

### Zuoqiu-Yingyi/siyuan-plugin-webview
@Zuoqiu-Yingyi

- **类型**：插件
- **版本**：[`Zuoqiu-Yingyi/siyuan-plugin-webview@ab5943973dfcea9d30f7abfab98ea33f2e28befd`](https://github.com/Zuoqiu-Yingyi/siyuan-plugin-webview/tree/ab5943973dfcea9d30f7abfab98ea33f2e28befd) · [OSS package.zip](https://oss.b3logfile.com/package/Zuoqiu-Yingyi/siyuan-plugin-webview@ab5943973dfcea9d30f7abfab98ea33f2e28befd)

#### 移除 `/api/storage/setLocalStorage`。请使用 `/api/storage/setLocalStorageVal` 设置单个键值对。`app` 参数可在插件中通过 `Constants.SIYUAN_APPID` 或 `this.app.appId` 获取。如需设置多个键，请多次调用该接口。

- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。
- **源码路径**：`index.js:5`
- **GitHub（点击跳转）**：https://github.com/Zuoqiu-Yingyi/siyuan-plugin-webview/blob/ab5943973dfcea9d30f7abfab98ea33f2e28befd/index.js#L5
- **说明**：构建产物或路由表中包含已移除的 setLocalStorage 接口路径

```ts
,getRecentDocs:{pathname:"/api/storage/getRecentDocs",method:"POST"},setLocalStorage:{pathname:"/api/storage/setLocalStorage",method:"POST"},setLocalStorageVal:{pathname:"/api/storage/setLocalStorageVal",method:"POST"}},
```

---

## 未确认或已排除的包

本节所列包均无 `confirmed: true` 命中。说明依据本仓库已下载的 `sources/**/innerRoot`（`scan-sources.mjs` 不扫 `node_modules`）。
- `@siyuan-community/siyuan-sdk` 的 `Client.api` 带有 `/api/storage/setLocalStorage` 等路径字面量，打进 `index.js` 后 OSS 易命中 storage 规则，多为依赖内常量；SDK 无 `/api/av/*` 封装。
- 动态 URL、`eval`、用户脚本等无法仅靠静态检索排除。

- `akkuman/siyuan-ext-importer`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。
- `BryceAndJuly/Whiteboard`：命中为主题 theme/config.js 中渲染模板变量 rowID（HTML data-row-id），非向内核发起 setAttributeViewBlockAttr / batchSetAttributeViewBlockAttrs 的 HTTP 请求载荷；与 #15727 AV 参数弃用无关（findings 均为 confirmed:false）。
- `byname4321/siyuan-plugin-note-to-website`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。
- `ebAobS/mymind`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。
- `famotime/siyuan-sou-easy`：源码中 rowID 仅用于搜索/替换领域模型与标识合成（见 findings），未向 AV set/batch 接口构造 rowID 请求参数（均为 confirmed:false）。
- `FEUAZUR/notion-importer`：唯一命中为 TypeScript 类型谓词中的参数名 (rowID): rowID is string，非 #15727 相关 HTTP 请求载荷（findings 均为 confirmed:false）。
- `frostime/sy-run-js`：与上文 SDK 说明一致。reports/scan-results.json 对该版本仅报 storage-setLocalStorage，未见 AV 规则；插件 src 未检出 #15727 业务调用。动态 URL 等无法静态穷尽。
- `hausen1012/siyuan-plugin-pic-bed-manager`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。
- `IAliceBobI/sy-progressive-plugin`：命中位于类型/声明与业务结构体字段，非运行时向 /api/av 发送的 JSON body；与 #15727 AV 弃用参数无直接对应（findings 均为 confirmed:false）。
- `onemorework/SiyuanWechatSync`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。
- `peng1999/siyuan-web-archive-plugin`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。
- `shijianjs/siyuan-plugin-iconify-emoji`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。
- `shijianjs/siyuan-plugin-markmap-view`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。
- `syh19/siyuan-plugin-task-list`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。
- `WingDr/siyuan-plugin-citation`：kernel-api 已对 set/batch 使用 itemID，请求体无 rowID（findings 均为 confirmed:false）；不按「需改 AV rowID 参数」跟进。
- `xstarling/sy-git-sync-plugin`：GitHub 归档已下载至 sources/plugins/xstarling__sy-git-sync-plugin__5144003（含 .source_ok）。该 commit 解压目录内几乎仅有 README、plugin.json、静态资源等，无可扫的 src/ts/js 业务源码；与本插件在集市中的 index.js 不一致，故 scan-sources 无规则命中、未进入 source-scan-results。OSS 矩阵命中来自打包产物。对照请以 OSS package.zip 为准。动态 URL 等无法静态穷尽。
- `zuoez02/siyuan-plugin-slide`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。
- `zuoez02/siyuan-plugin-webview-flomo`：对本仓库已下载的插件源码（sources，不含 node_modules）全文检索：业务代码未见 #15727 所列弃用路径（含 /api/av、reloadUI、refreshFiletree、searchAttributeViewNonRelationKey、resetBlockAttrs 等）。依赖 @siyuan-community/siyuan-sdk；其 Client.api 内置 /api/storage/setLocalStorage 等 pathname，打入 index.js 后 OSS 易命中 storage 规则，属依赖内常量而非插件手写调用。SDK 无 /api/av 封装。流水线未命中源码规则故未进子代理。动态 URL 等无法静态穷尽。