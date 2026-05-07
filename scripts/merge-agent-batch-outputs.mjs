/**
 * 合并 reports/agent-batches/batch-*-out.json 为单一 verified-findings JSON。
 * 缺省时也会并入 scan-results 中的 typ，并写入 issue。
 *
 * 用法：node scripts/merge-agent-batch-outputs.mjs [--glob reports/agent-batches/batch-*-out.json] [--out PATH]
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs() {
  let patternDir = path.join(ROOT, "reports", "agent-batches");
  let outPath = path.join(ROOT, "reports", "verified-findings.json");
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--dir" && args[i + 1]) patternDir = path.resolve(args[++i]);
    else if (args[i] === "--out" && args[i + 1]) outPath = path.resolve(args[++i]);
  }
  return { patternDir, outPath };
}

async function main() {
  const cfg = JSON.parse(
    await fs.readFile(path.join(ROOT, "breaking-apis.config.json"), "utf8")
  );
  const scan = JSON.parse(
    await fs.readFile(path.join(ROOT, "reports", "scan-results.json"), "utf8")
  );
  const typByRepo = new Map();
  for (const p of scan.packages || []) {
    typByRepo.set(p.repoUrl, p.typ);
  }

  const { patternDir, outPath } = parseArgs();
  const entries = await fs.readdir(patternDir, { withFileTypes: true });
  const outs = entries
    .filter((e) => e.isFile() && /^batch-\d+-out\.json$/.test(e.name))
    .map((e) => path.join(patternDir, e.name))
    .sort();

  if (outs.length === 0) {
    console.error(`未找到 ${patternDir}/batch-*-out.json，请先让子代理写入输出文件。`);
    process.exit(2);
  }

  const merged = {
    issue: cfg.issue,
    agentReviewed: true,
    mergedFrom: outs.map((p) => path.relative(ROOT, p)),
    packages: [],
  };

  const byRepo = new Map();

  for (const file of outs) {
    const raw = await fs.readFile(file, "utf8");
    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      console.error(`解析失败 ${file}: ${e.message}`);
      process.exit(1);
    }
    const pkgs = data.packages || [];
    for (const pkg of pkgs) {
      const url = pkg.repoUrl;
      if (!url) continue;
      if (!byRepo.has(url)) {
        byRepo.set(url, {
          repoUrl: url,
          typ: pkg.typ || typByRepo.get(url) || "",
          findings: [],
          agentNotes: [],
        });
      }
      const slot = byRepo.get(url);
      if (pkg.typ && !slot.typ) slot.typ = pkg.typ;
      if (pkg.summary) slot.agentNotes.push(pkg.summary);
      for (const f of pkg.findings || []) {
        slot.findings.push(f);
      }
    }
  }

  merged.packages = [...byRepo.values()].sort((a, b) =>
    a.repoUrl.localeCompare(b.repoUrl)
  );

  const agentRepo = new Set(merged.packages.map((p) => p.repoUrl));
  for (const p of scan.packages || []) {
    if (agentRepo.has(p.repoUrl)) continue;
    merged.packages.push({
      repoUrl: p.repoUrl,
      typ: p.typ,
      summary:
        "该包在源码树中未出现与规则匹配的内容（未进入子代理批处理任务），但 OSS 集市包扫描仍可能命中；子代理未阅读本仓源码。请对照 `breaking-apis-matrix-report.md` 与 OSS `package.zip`。",
      findings: [],
    });
  }
  merged.packages.sort((a, b) => a.repoUrl.localeCompare(b.repoUrl));

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify(merged, null, 2), "utf8");
  console.error(
    `已合并 ${outs.length} 个文件 → ${outPath}，共 ${merged.packages.length} 个包`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
