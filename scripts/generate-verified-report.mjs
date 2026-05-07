/**
 * 根据人工或子代理写入的「已核实命中」JSON，生成 Markdown 报告（GitHub blob 行链接）。
 *
 * 输入 JSON 结构示例（reports/verified-findings.json）：
 * {
 *   "issue": "https://github.com/...",
 *   "packages": [
 *     {
 *       "repoUrl": "owner/repo@fullhash",
 *       "typ": "plugins",
 *       "findings": [
 *         {
 *           "ruleId": "system-reloadUI",
 *           "note": "可选；默认取 breaking-apis.config.json",
 *           "confirmed": true,
 *           "file": "src/x.ts",
 *           "line": 12,
 *           "reason": "fetch 调用 /api/system/reloadUI",
 *           "snippet": "可选，一行摘要"
 *         }
 *       ]
 *     }
 *   ]
 * }
 *
 * 用法：node scripts/generate-verified-report.mjs [--findings PATH] [--out PATH] [--no-github-resolve] [--refresh-github-cache] [--no-gh]
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  loadOwnerCache,
  saveOwnerCache,
  fetchCanonicalOwnerLogin,
} from "./resolve-github-repo-owner.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OSS_BASE = "https://oss.b3logfile.com/package/";

function parseArgs() {
  let findingsPath = path.join(ROOT, "reports", "verified-findings.json");
  let outPath = path.join(ROOT, "reports", "breaking-apis-source-verified-report.md");
  let noGithubResolve = false;
  let refreshGithubCache = false;
  let noGh = false;
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--findings" && args[i + 1]) findingsPath = path.resolve(args[++i]);
    else if (args[i] === "--out" && args[i + 1]) outPath = path.resolve(args[++i]);
    else if (args[i] === "--no-github-resolve") noGithubResolve = true;
    else if (args[i] === "--refresh-github-cache") refreshGithubCache = true;
    else if (args[i] === "--no-gh") noGh = true;
  }
  return { findingsPath, outPath, noGithubResolve, refreshGithubCache, noGh };
}

function parseRepoSpec(repoUrl) {
  const at = repoUrl.lastIndexOf("@");
  if (at <= 0) return null;
  const ownerRepo = repoUrl.slice(0, at);
  const hash = repoUrl.slice(at + 1);
  const slash = ownerRepo.indexOf("/");
  if (slash <= 0) return null;
  return {
    owner: ownerRepo.slice(0, slash),
    repo: ownerRepo.slice(slash + 1),
    hash,
  };
}

function githubBlob(spec, relFile, line) {
  const rel = relFile.replace(/\\/g, "/");
  const enc = rel
    .split("/")
    .map((s) => encodeURIComponent(s))
    .join("/");
  return `https://github.com/${spec.owner}/${spec.repo}/blob/${spec.hash}/${enc}#L${line}`;
}

function githubTree(spec) {
  return `https://github.com/${spec.owner}/${spec.repo}/tree/${spec.hash}`;
}

function ossPackage(repoUrl) {
  return OSS_BASE + repoUrl;
}

function typZh(typ) {
  const map = {
    plugins: "插件",
    themes: "主题",
    templates: "模板",
    icons: "图标",
    widgets: "挂件",
  };
  return map[typ] || typ;
}

const AV_ROW_RULES = new Set([
  "av-setAttributeViewBlockAttr-rowID",
  "av-batchSetAttributeViewBlockAttrs-rowID",
]);

/** 同一文件行若同时命中 AV 规则与 rowID 关键字，issue 条文已含 rowID→itemID，标题不再重复叠加大段「辅助扫描」说明 */
function reportTitlesForGroup(group, ruleNote) {
  const ruleIds = group.map((f) => f.ruleId || "");
  const hasAv = ruleIds.some((id) => AV_ROW_RULES.has(id));
  const titles = [];
  const seen = new Set();
  for (const f of group) {
    const rid = f.ruleId || "";
    if (hasAv && rid === "rowID-keyword") continue;
    const t = ruleNote.get(rid) || rid;
    if (!seen.has(t)) {
      seen.add(t);
      titles.push(t);
    }
  }
  return titles;
}

async function main() {
  const {
    findingsPath,
    outPath,
    noGithubResolve,
    refreshGithubCache,
    noGh,
  } = parseArgs();
  const raw = await fs.readFile(findingsPath, "utf8");
  const data = JSON.parse(raw);

  const cfg = JSON.parse(
    await fs.readFile(path.join(ROOT, "breaking-apis.config.json"), "utf8")
  );
  const ruleNote = new Map(cfg.rules.map((r) => [r.id, r.note]));
  ruleNote.set("rowID-keyword", cfg.rowIDFollowUp.note);

  const issue = data.issue || cfg.issue;
  const pkgs = data.packages || [];

  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
  const ownerCachePath = path.join(ROOT, "github-owner-cache.json");
  let ownerCache = await loadOwnerCache(ownerCachePath);
  const repoKeys = new Set();
  for (const pkg of pkgs) {
    const s = parseRepoSpec(pkg.repoUrl);
    if (!s) continue;
    if (!(pkg.findings || []).some((f) => f.confirmed === true)) continue;
    repoKeys.add(`${s.owner}/${s.repo}`);
  }

  const canonicalByKey = new Map();
  if (!noGithubResolve && repoKeys.size > 0) {
    for (const key of [...repoKeys].sort()) {
      const slash = key.indexOf("/");
      const own = key.slice(0, slash);
      const rep = key.slice(slash + 1);
      const login = await fetchCanonicalOwnerLogin(own, rep, {
        token,
        cache: ownerCache,
        forceRefresh: refreshGithubCache,
        useGh: !noGh,
      });
      canonicalByKey.set(key, login);
      await new Promise((r) => setTimeout(r, 150));
    }
    await saveOwnerCache(ownerCachePath, ownerCache);
  } else {
    for (const key of repoKeys) {
      const slash = key.indexOf("/");
      const own = key.slice(0, slash);
      const cached = ownerCache[key];
      canonicalByKey.set(
        key,
        cached?.login && typeof cached.login === "string" ? cached.login : own
      );
    }
  }

  const lines = [];
  lines.push(`# 废弃 API 自动扫描`);
  lines.push(``);
  lines.push(`生成时间：${new Date().toISOString()}`);
  lines.push(`依据 issue：[SiYuan #15727](${issue})`);
  if (data.agentReviewed === true) {
    lines.push(
      `**核实方式**：已由 Cursor **子代理**按批次阅读 \`reports/agent-batches/batch-*.json\` 中的源码命中并写入 \`batch-*-out.json\`，再经 \`merge-agent-batch-outputs.mjs\` 合并（见本仓库 \`verified-findings.json\` 的 \`mergedFrom\`）。未进入源码命中的包见文末说明。`
    );
  } else {
    lines.push(
      `流水线（自动化）：**OSS 包正则扫描** → **GitHub 归档下载** → **源码树二次扫描** → **build-verified-findings-auto.mjs 行级过滤**。逐包子代理可将 \`reports/subagent-input.json\` 中单条 \`task\` 交给独立代理复核。`
    );
  }
  lines.push(
    `说明：下列 **确认项** 链接指向 **GitHub 源码 blob 指定行**（\`confirmed: true\`）。`
  );
  if (!noGithubResolve && repoKeys.size > 0) {
    lines.push(
      `**\@ 作者**：优先用本机 \`gh api repos/{owner}/{repo}\`（[GitHub CLI](https://cli.github.com/)，沿用 \`gh auth login\`）；失败时再用 REST API 与可选环境变量 \`GITHUB_TOKEN\` / \`GH_TOKEN\`。[\`owner.login\` 说明](https://docs.github.com/en/rest/repos/repos#get-a-repository)。缓存在 \`github-owner-cache.json\`；\`--no-gh\` 跳过 gh 仅用 HTTPS；\`--no-github-resolve\` 仅用缓存或 URL 中 owner；\`--refresh-github-cache\` 强制重新请求。`
    );
  } else if (noGithubResolve && repoKeys.size > 0) {
    lines.push(
      `**\@ 作者**：已 \`--no-github-resolve\`，使用 \`github-owner-cache.json\` 或仓库 URL 中的 owner。`
    );
  }
  lines.push(``);

  const withConfirmed = pkgs.filter((p) =>
    (p.findings || []).some((f) => f.confirmed === true)
  );

  lines.push(`## 摘要`);
  lines.push(``);
  lines.push(
    `- 已分析包：${pkgs.length} 个；**确认存在废弃/需跟进 API 用法** 的包：${withConfirmed.length} 个。`
  );
  lines.push(``);

  lines.push(`## 详细清单`);
  lines.push(``);

  let firstDetailedPackage = true;
  for (const pkg of pkgs) {
    const repoUrl = pkg.repoUrl;
    const spec = parseRepoSpec(repoUrl);
    if (!spec) continue;

    const findings = (pkg.findings || []).filter((f) => f.confirmed === true);
    if (findings.length === 0) continue;

    if (!firstDetailedPackage) {
      lines.push(`---`);
      lines.push(``);
    }
    firstDetailedPackage = false;

    const name = repoUrl.split("@")[0];
    const repoKey = `${spec.owner}/${spec.repo}`;
    const atLogin = canonicalByKey.get(repoKey) || spec.owner;
    lines.push(`### ${name}`);
    lines.push(`@${atLogin}`);
    lines.push(``);
    lines.push(`- **类型**：${typZh(pkg.typ || "")}`);
    lines.push(
      `- **版本**：[\`${repoUrl}\`](${githubTree(spec)}) · [OSS package.zip](${ossPackage(repoUrl)})`
    );
    lines.push(``);

    const byLoc = new Map();
    for (const f of findings) {
      const key = JSON.stringify([f.file, f.line]);
      if (!byLoc.has(key)) byLoc.set(key, []);
      byLoc.get(key).push(f);
    }
    const sortedKeys = [...byLoc.keys()].sort((a, b) => {
      const [fa, la] = JSON.parse(a);
      const [fb, lb] = JSON.parse(b);
      if (fa !== fb) return fa.localeCompare(fb);
      return Number(la) - Number(lb);
    });

    for (const key of sortedKeys) {
      const group = byLoc.get(key);
      const [file, lineStr] = JSON.parse(key);
      const line = Number(lineStr);
      const noteTitles = reportTitlesForGroup(group, ruleNote);
      const title = noteTitles.join("；");
      const blob = githubBlob(spec, file, line);
      const snippet =
        group.map((g) => g.snippet).find((s) => s && String(s).trim()) || "";
      const reasonText = [
        ...new Set(group.map((g) => g.reason).filter(Boolean)),
      ].join(" ");

      lines.push(`#### ${title}`);
      lines.push(``);
      lines.push(`- **结论**：源码中确认相关用法（或需跟进 rowID 传参）。`);
      lines.push(`- **源码路径**：\`${file}:${line}\``);
      lines.push(`- **GitHub（点击跳转）**：${blob}`);
      if (reasonText) lines.push(`- **说明**：${reasonText}`);
      if (snippet) lines.push(``);
      if (snippet) lines.push("```ts");
      if (snippet) lines.push(snippet);
      if (snippet) lines.push("```");
      lines.push(``);
    }
  }

  lines.push(`---`);
  lines.push(``);
  lines.push(`## 未确认或已排除的包`);
  lines.push(``);
  lines.push(
    `本节所列包均无 \`confirmed: true\` 命中。说明依据本仓库已下载的 \`sources/**/innerRoot\`（\`scan-sources.mjs\` 不扫 \`node_modules\`）。`
  );
  lines.push(
    `- \`@siyuan-community/siyuan-sdk\` 的 \`Client.api\` 带有 \`/api/storage/setLocalStorage\` 等路径字面量，打进 \`index.js\` 后 OSS 易命中 storage 规则，多为依赖内常量；SDK 无 \`/api/av/*\` 封装。`
  );
  lines.push(
    `- 动态 URL、\`eval\`、用户脚本等无法仅靠静态检索排除。`
  );
  lines.push(``);

  for (const pkg of pkgs) {
    const findings = pkg.findings || [];
    const hasConfirmed = findings.some((f) => f.confirmed === true);
    if (hasConfirmed) continue;
    const spec = parseRepoSpec(pkg.repoUrl);
    const uniqReasons = [
      ...new Set((findings.map((f) => f.reason).filter(Boolean))),
    ];
    lines.push(
      `- \`${pkg.repoUrl.split("@")[0]}\`：${
        pkg.summary ||
        (uniqReasons.length ? uniqReasons.join(" ") : "无 findings 条目")
      }`
    );
  }

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, lines.join("\n"), "utf8");
  console.error(`已写入 ${outPath}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
