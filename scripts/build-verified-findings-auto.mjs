/**
 * 结合 source-scan-results.json 与 scan-results.json，生成 verified-findings.json 草案。
 *
 * 策略（保守、可复查）：
 * - 非 rowID 规则：若源码扫描命中，则视为「确认相关符号/路径出现在源码」，confirmed=true。
 * - rowID-keyword：仅当同文件存在 av 相关规则命中，且该行上下文含对象属性或请求体中的 rowID 时 confirmed=true。
 * - 已下载源码但源码扫描无命中：写入 confirmed=false 的说明，提示对照 OSS 构建产物。
 *
 * 用法：node scripts/build-verified-findings-auto.mjs
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const AV_RULES = new Set([
  "av-setAttributeViewBlockAttr-rowID",
  "av-batchSetAttributeViewBlockAttrs-rowID",
]);

function parseArgs() {
  const args = process.argv.slice(2);
  let sourceScanPath = path.join(ROOT, "reports", "source-scan-results.json");
  let scanResultsPath = path.join(ROOT, "reports", "scan-results.json");
  let outPath = path.join(ROOT, "reports", "verified-findings.json");
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--source-scan" && args[i + 1])
      sourceScanPath = path.resolve(args[++i]);
    else if (args[i] === "--scan-results" && args[i + 1])
      scanResultsPath = path.resolve(args[++i]);
    else if (args[i] === "--out" && args[i + 1]) outPath = path.resolve(args[++i]);
  }
  return { sourceScanPath, scanResultsPath, outPath };
}

function contextWindow(content, line1Based, before, after) {
  const lines = content.split(/\r\n|\r|\n/);
  const i = line1Based - 1;
  const from = Math.max(0, i - before);
  const to = Math.min(lines.length, i + after + 1);
  return lines.slice(from, to).join("\n");
}

function lineLooksCommentOnly(line) {
  const t = line.trim();
  return (
    t.startsWith("//") ||
    t.startsWith("*") ||
    t.startsWith("/*") ||
    t.startsWith("* ") ||
    t === ""
  );
}

/** .md 嵌入或文档块：Markdown 标题行中的 API 描述不算运行时调用 */
function lineLooksMarkdownDoc(line) {
  const t = line.trim();
  if (/^#{1,6}\s/.test(t)) return true;
  if (/^>\s/.test(t)) return true;
  return false;
}

/** rowID：在同文件存在 av 规则前提下，判断该行是否在传 rowID 相关 payload */
function rowIDConfirmed(fileContent, line1Based, fileHasAvHit) {
  if (!fileHasAvHit) return false;
  const line =
    fileContent.split(/\r\n|\r|\n/)[line1Based - 1] ?? "";
  if (lineLooksCommentOnly(line) || lineLooksMarkdownDoc(line)) return false;
  const region = contextWindow(fileContent, line1Based, 40, 40);
  if (!/\browID\b/.test(region)) return false;
  // 粗略：对象键、参数名、或模板字符串附近出现 rowID
  if (/rowID\s*:/.test(region) || /\{\s*rowID/.test(region)) return true;
  if (/['"]rowID['"]/.test(region)) return true;
  return /\browID\b/.test(line);
}

/** 读取 download-manifest，将成功/跳过的包映射到 innerRoot */
async function loadDownloadManifest() {
  const p = path.join(ROOT, "sources", "download-manifest.json");
  const raw = await fs.readFile(p, "utf8");
  const arr = JSON.parse(raw);
  const map = new Map();
  for (const e of arr) {
    if (e.status === "ok" || e.status === "skipped") {
      map.set(e.repoUrl, e);
    }
  }
  return map;
}

async function main() {
  const cfg = JSON.parse(
    await fs.readFile(path.join(ROOT, "breaking-apis.config.json"), "utf8")
  );
  const { sourceScanPath, scanResultsPath, outPath } = parseArgs();

  const scan = JSON.parse(await fs.readFile(scanResultsPath, "utf8"));
  const sourceScan = JSON.parse(await fs.readFile(sourceScanPath, "utf8"));
  const manifestByRepo = await loadDownloadManifest();

  const sourceByRepo = new Map();
  for (const p of sourceScan.packages || []) {
    sourceByRepo.set(p.repoUrl, p);
  }

  const out = {
    issue: cfg.issue,
    packages: [],
  };

  const scanPkgs = scan.packages || [];

  for (const sp of scanPkgs) {
    const repoUrl = sp.repoUrl;
    const srcPkg = sourceByRepo.get(repoUrl);
    const manifestEntry = manifestByRepo.get(repoUrl);
    const findings = [];

    let innerRoot = "";
    let matches = [];

    if (srcPkg) {
      innerRoot = srcPkg.innerRoot;
      matches = srcPkg.matches || [];
    } else if (
      manifestEntry?.innerRoot &&
      (manifestEntry.status === "ok" || manifestEntry.status === "skipped")
    ) {
      innerRoot = manifestEntry.innerRoot;
      matches = [];
    } else if (manifestEntry?.status === "error") {
      out.packages.push({
        repoUrl,
        typ: sp.typ,
        summary: `源码归档下载失败：${manifestEntry.error || "unknown"}。可稍后执行 pnpm run sources 重试。`,
        findings: [],
      });
      continue;
    } else {
      out.packages.push({
        repoUrl,
        typ: sp.typ,
        summary:
          "未在 download-manifest 中找到成功记录。请运行 node scripts/download-sources.mjs。",
        findings: [],
      });
      continue;
    }

    if (matches.length === 0) {
      out.packages.push({
        repoUrl,
        typ: sp.typ,
        summary:
          "已下载源码，但 **源码树中未命中** 破坏性规则（可能仅在集市构建产物 / 依赖 bundle 中出现）。建议对照 OSS package.zip 内 index.js。",
        findings: [],
      });
      continue;
    }

    const filesContent = new Map();
    async function readFileCached(rel) {
      const key = rel.replace(/\\/g, "/");
      if (filesContent.has(key)) return filesContent.get(key);
      const abs = path.join(innerRoot, rel);
      let text;
      try {
        text = await fs.readFile(abs, "utf8");
      } catch {
        text = "";
      }
      filesContent.set(key, text);
      return text;
    }

    const seen = new Set();
    for (const m of matches) {
      const key = `${m.file}:${m.line}:${m.ruleId}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const ruleId = m.ruleId;
      const rel = m.file.replace(/\\/g, "/");
      const content = await readFileCached(rel);
      const lineArr = content.split(/\r\n|\r|\n/);
      const lineText = lineArr[m.line - 1] ?? "";
      const snippet = lineText.trim().slice(0, 400);

      if (ruleId === "rowID-keyword") {
        const hasAvInSameFile = matches.some(
          (x) =>
            AV_RULES.has(x.ruleId) &&
            x.file.replace(/\\/g, "/") === rel
        );
        const confirmed = rowIDConfirmed(
          content,
          m.line,
          hasAvInSameFile
        );
        findings.push({
          ruleId,
          confirmed,
          file: rel,
          line: m.line,
          snippet,
          reason: confirmed
            ? "同文件存在属性视图相关 API 调用，且该行上下文出现 rowID 传参/字段（需发版前再人工扫一眼）。"
            : "同文件未同时满足 av API + rowID 传参条件，或命中在注释/无关上下文；未标记为确认。",
        });
        continue;
      }

      const confirmed =
        !lineLooksCommentOnly(lineText) && !lineLooksMarkdownDoc(lineText);
      const reason = confirmed
        ? "源码行出现匹配片段（非注释/Markdown 标题）；视为实际引用相关 API 名称或路径。"
        : lineLooksMarkdownDoc(lineText)
          ? "疑似 Markdown 文档标题或引用，非运行时调用。"
          : "疑似注释或空行，未标记为确认。";

      findings.push({
        ruleId,
        confirmed,
        file: rel,
        line: m.line,
        snippet,
        reason,
      });
    }

    out.packages.push({
      repoUrl,
      typ: sp.typ,
      findings,
    });
  }

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify(out, null, 2), "utf8");
  console.error(`已写入 ${outPath}`);

  let confirmedPkgs = 0;
  for (const p of out.packages) {
    if ((p.findings || []).some((f) => f.confirmed)) confirmedPkgs++;
  }
  console.error(
    `包总数 ${out.packages.length}，其中至少有一条 confirmed 的包：${confirmedPkgs}`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
