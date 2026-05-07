/**
 * 将 reports/subagent-input.json 拆成多份，供子代理分批阅读（每批 BATCH_SIZE 个包）。
 *
 * 用法：node scripts/prepare-agent-batches.mjs [--batch-size N]
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs() {
  let batchSize = 5;
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--batch-size" && args[i + 1])
      batchSize = Math.max(1, parseInt(args[++i], 10) || 5);
  }
  return { batchSize };
}

async function main() {
  const { batchSize } = parseArgs();
  const raw = await fs.readFile(
    path.join(ROOT, "reports", "subagent-input.json"),
    "utf8"
  );
  const { tasks } = JSON.parse(raw);
  const outDir = path.join(ROOT, "reports", "agent-batches");
  await fs.rm(outDir, { recursive: true, force: true });
  await fs.mkdir(outDir, { recursive: true });

  let idx = 1;
  for (let i = 0; i < tasks.length; i += batchSize) {
    const chunk = tasks.slice(i, i + batchSize);
    const name = `batch-${String(idx).padStart(2, "0")}.json`;
    await fs.writeFile(
      path.join(outDir, name),
      JSON.stringify(
        {
          batchIndex: idx,
          batchCount: Math.ceil(tasks.length / batchSize),
          packagesInBatch: chunk.length,
          tasks: chunk,
        },
        null,
        2
      ),
      "utf8"
    );
    idx++;
  }

  console.error(
    `已写入 ${outDir}，共 ${idx - 1} 个文件，每批最多 ${batchSize} 个包，总包 ${tasks.length}`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
