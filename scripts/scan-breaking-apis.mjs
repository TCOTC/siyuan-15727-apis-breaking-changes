/**
 * 扫描 extracted 下各集市包源码中的破坏性 API 引用（基于 breaking-apis.config.json）。
 *
 * 用法：
 *   node scripts/scan-breaking-apis.mjs [--extracted DIR]
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

async function readRepoUrl(pkgRoot) {
  try {
    return (await fs.readFile(path.join(pkgRoot, ".repo_url"), "utf8")).trim();
  } catch {
    return null;
  }
}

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
const SKIP_DIR = new Set(["node_modules", ".git", "dist", "build", ".svelte-kit"]);
const MAX_FILE_BYTES = 2 * 1024 * 1024;

function parseArgs() {
  const args = process.argv.slice(2);
  let extractedRoot = path.join(ROOT, "extracted");
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--extracted" && args[i + 1]) {
      extractedRoot = path.resolve(args[++i]);
    }
  }
  return { extractedRoot };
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

async function scanPackage(pkgRoot, meta, rules, rowIDRule) {
  const matches = [];
  for await (const file of walkFiles(pkgRoot)) {
    const lineHits = await scanFile(file, rules, rowIDRule);
    for (const h of lineHits) {
      matches.push({ ...h, ...meta });
    }
  }
  return matches;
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

async function main() {
  const { extractedRoot } = parseArgs();
  const cfg = await loadConfig();
  const { rules, rowID } = compileRules(cfg);

  const summary = {
    extractedRoot,
    issue: cfg.issue,
    scannedPackages: 0,
    packagesWithHits: 0,
    totalHits: 0,
    byRule: {},
    packages: [],
  };

  const types = ["plugins", "themes", "templates", "icons", "widgets"];
  for (const typ of types) {
    const dir = path.join(extractedRoot, typ);
    let entries;
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const ent of entries) {
      if (!ent.isDirectory()) continue;
      const slug = ent.name;
      const pkgRoot = path.join(dir, slug);
      summary.scannedPackages++;
      const repoUrlFromFile = await readRepoUrl(pkgRoot);
      const repoUrlGuess =
        repoUrlFromFile ||
        slug.replace(/__/g, "/").replace(/_([a-f0-9]{7,})$/, "@$1");
      const meta = { typ, slug, repoUrl: repoUrlGuess };

      const matches = await scanPackage(pkgRoot, meta, rules, rowID);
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
        repoUrl: repoUrlGuess,
        matchCount: matches.length,
        byRule: byRuleLocal,
        matches: matches.map(({ file, line, ruleId, note, match }) => ({
          file: path.relative(pkgRoot, file),
          absFile: file,
          line,
          ruleId,
          note,
          match: match.slice(0, 200),
        })),
      });
    }
  }

  const reportDir = path.join(ROOT, "reports");
  await fs.mkdir(reportDir, { recursive: true });
  const outPath = path.join(reportDir, "scan-results.json");
  await fs.writeFile(outPath, JSON.stringify(summary, null, 2), "utf8");
  console.error(`已写入 ${outPath}`);
  console.error(
    `扫描包 ${summary.scannedPackages}，命中包 ${summary.packagesWithHits}，总命中 ${summary.totalHits}`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
