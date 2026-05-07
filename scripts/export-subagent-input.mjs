/**
 * 从 source-scan-results.json 导出子代理逐包分析所需的精简 JSON。
 *
 * 用法：node scripts/export-subagent-input.mjs [--source-scan PATH] [--out PATH]
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs() {
  let sourceScan = path.join(ROOT, "reports", "source-scan-results.json");
  let outPath = path.join(ROOT, "reports", "subagent-input.json");
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--source-scan" && args[i + 1]) sourceScan = path.resolve(args[++i]);
    else if (args[i] === "--out" && args[i + 1]) outPath = path.resolve(args[++i]);
  }
  return { sourceScan, outPath };
}

async function main() {
  const { sourceScan, outPath } = parseArgs();
  const data = JSON.parse(await fs.readFile(sourceScan, "utf8"));
  const pkgs = data.packages || [];

  const tasks = pkgs.map((p) => ({
    repoUrl: p.repoUrl,
    typ: p.typ,
    slug: p.slug,
    innerRoot: p.innerRoot,
    extractDir: p.extractDir,
    matchCount: p.matchCount,
    byRule: p.byRule,
    matches: p.matches,
  }));

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify({ tasks }, null, 2), "utf8");
  console.error(`已写入 ${outPath}，共 ${tasks.length} 个包`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
