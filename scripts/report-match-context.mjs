/**
 * 读取 scan-results.json，为每条命中附带源代码上下文（±3 行），便于人工或 AI 复核。
 *
 * 用法：
 *   node scripts/report-match-context.mjs [--results PATH] [--out PATH]
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs() {
  const args = process.argv.slice(2);
  let resultsPath = path.join(ROOT, "reports", "scan-results.json");
  let outPath = path.join(ROOT, "reports", "scan-results-with-context.json");
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--results" && args[i + 1]) resultsPath = path.resolve(args[++i]);
    if (args[i] === "--out" && args[i + 1]) outPath = path.resolve(args[++i]);
  }
  return { resultsPath, outPath };
}

function contextLines(content, line1Based, radius) {
  const lines = content.split(/\r\n|\r|\n/);
  const i = line1Based - 1;
  const start = Math.max(0, i - radius);
  const end = Math.min(lines.length, i + radius + 1);
  const slice = lines.slice(start, end).map((text, idx) => ({
    num: start + idx + 1,
    text,
  }));
  return slice;
}

async function main() {
  const { resultsPath, outPath } = parseArgs();
  const data = JSON.parse(await fs.readFile(resultsPath, "utf8"));
  const out = { ...data, packages: [] };

  for (const pkg of data.packages || []) {
    const enriched = { ...pkg, matches: [] };
    for (const m of pkg.matches) {
      const abs = m.absFile;
      let content;
      try {
        content = await fs.readFile(abs, "utf8");
      } catch {
        enriched.matches.push({ ...m, context: null, error: "read failed" });
        continue;
      }
      const ctx = contextLines(content, m.line, 3);
      enriched.matches.push({ ...m, context: ctx, contextLine: m.line });
    }
    out.packages.push(enriched);
  }

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify(out, null, 2), "utf8");
  console.error(`已写入 ${outPath}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
