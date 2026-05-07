/**
 * 扫描 sources/ 下已下载的 GitHub 归档（inner root），输出源码相对路径的命中结果。
 *
 * 依赖：breaking-apis.config.json、各 extractDir 下的 .inner_root（由 download-sources 写入）
 *
 * 用法：node scripts/scan-sources.mjs [--sources DIR] [--out PATH]
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const EXT = new Set([
  ".js",
  ".mjs",
  ".cjs",
  ".ts",
  ".tsx",
  ".jsx",
  ".vue",
  ".svelte",
]);
const SKIP_DIR = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".svelte-kit",
  "coverage",
  ".next",
  "out",
]);
/** 源码扫描仍跳过明显产物目录，但保留大多数仓库子目录 */
const MAX_FILE_BYTES = 4 * 1024 * 1024;

function parseArgs() {
  const args = process.argv.slice(2);
  let sourcesRoot = path.join(ROOT, "sources");
  let outPath = path.join(ROOT, "reports", "source-scan-results.json");
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--sources" && args[i + 1]) sourcesRoot = path.resolve(args[++i]);
    else if (args[i] === "--out" && args[i + 1]) outPath = path.resolve(args[++i]);
  }
  return { sourcesRoot, outPath };
}

async function loadConfig() {
  const p = path.join(ROOT, "breaking-apis.config.json");
  const raw = await fs.readFile(p, "utf8");
  return JSON.parse(raw);
}

async function* walkFiles(dir) {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (SKIP_DIR.has(ent.name)) continue;
      yield* walkFiles(full);
    } else if (ent.isFile()) {
      const ext = path.extname(ent.name);
      if (EXT.has(ext)) yield full;
    }
  }
}

async function scanFile(filePath, rules, rowIDRule) {
  let st;
  try {
    st = await fs.stat(filePath);
  } catch {
    return [];
  }
  if (st.size > MAX_FILE_BYTES) return [];

  let content;
  try {
    content = await fs.readFile(filePath, "utf8");
  } catch {
    return [];
  }

  const hits = [];
  for (const rule of rules) {
    const re = new RegExp(rule.regexCompiled, "g");
    let m;
    while ((m = re.exec(content)) !== null) {
      hits.push({
        ruleId: rule.id,
        note: rule.note,
        match: m[0],
        index: m.index,
      });
    }
  }

  if (rowIDRule) {
    const re = new RegExp(rowIDRule.regexCompiled, "g");
    let m;
    while ((m = re.exec(content)) !== null) {
      hits.push({
        ruleId: "rowID-keyword",
        note: rowIDRule.note,
        match: m[0],
        index: m.index,
      });
    }
  }

  return hits.map((h) => ({
    ...h,
    file: filePath,
    line: content.slice(0, h.index).split(/\r\n|\r|\n/).length,
  }));
}

function compileRules(cfg) {
  const rules = cfg.rules.map((r) => ({
    ...r,
    regexCompiled: r.regexSource,
  }));
  const rowID = cfg.rowIDFollowUp
    ? {
        note: cfg.rowIDFollowUp.note,
        regexCompiled: cfg.rowIDFollowUp.regexSource,
      }
    : null;
  return { rules, rowID };
}

async function readInnerRoot(extractDir) {
  try {
    const p = path.join(extractDir, ".inner_root");
    const raw = (await fs.readFile(p, "utf8")).trim();
    if (raw) return raw;
  } catch {
    /* fallthrough */
  }
  return extractDir;
}

async function main() {
  const { sourcesRoot, outPath } = parseArgs();
  const cfg = await loadConfig();
  const { rules, rowID } = compileRules(cfg);

  const summary = {
    sourcesRoot,
    issue: cfg.issue,
    scannedPackages: 0,
    packagesWithHits: 0,
    totalHits: 0,
    byRule: {},
    packages: [],
  };

  const types = ["plugins", "themes", "templates", "icons", "widgets"];
  for (const typ of types) {
    const dir = path.join(sourcesRoot, typ);
    let entries;
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const ent of entries) {
      if (!ent.isDirectory()) continue;
      const slug = ent.name;
      const extractDir = path.join(dir, slug);
      try {
        await fs.access(path.join(extractDir, ".source_ok"));
      } catch {
        continue;
      }

      const innerRoot = await readInnerRoot(extractDir);
      let repoUrl;
      try {
        repoUrl = (await fs.readFile(path.join(extractDir, ".repo_url"), "utf8")).trim();
      } catch {
        repoUrl = "";
      }

      summary.scannedPackages++;
      const matches = [];
      for await (const file of walkFiles(innerRoot)) {
        const lineHits = await scanFile(file, rules, rowID);
        for (const h of lineHits) {
          matches.push({
            ...h,
            file: path.relative(innerRoot, file).replace(/\\/g, "/"),
            absFile: file,
            innerRoot,
            extractDir,
          });
        }
      }

      if (matches.length === 0) continue;

      summary.packagesWithHits++;
      summary.totalHits += matches.length;

      const byRuleLocal = {};
      for (const m of matches) {
        const id = m.ruleId;
        summary.byRule[id] = (summary.byRule[id] || 0) + 1;
        byRuleLocal[id] = (byRuleLocal[id] || 0) + 1;
      }

      summary.packages.push({
        typ,
        slug,
        repoUrl,
        extractDir,
        innerRoot,
        matchCount: matches.length,
        byRule: byRuleLocal,
        matches: matches.map((m) => ({
          file: m.file,
          line: m.line,
          ruleId: m.ruleId,
          note: m.note,
          match:
            typeof m.match === "string" ? m.match.slice(0, 200) : String(m.match),
        })),
      });
    }
  }

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify(summary, null, 2), "utf8");
  console.error(`已写入 ${outPath}`);
  console.error(
    `扫描 sources 包 ${summary.scannedPackages}，命中包 ${summary.packagesWithHits}，总命中 ${summary.totalHits}`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
