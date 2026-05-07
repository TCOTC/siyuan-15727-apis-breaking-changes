/**
 * 顺序执行：fetch（可选）→ scan → report 上下文 → sources（可选）。
 *
 * 用法：
 *   node scripts/run-pipeline.mjs [--no-fetch] [--no-sources] [--fetch-args "..."]
 */

import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function runNode(scriptName, extraArgs = []) {
  const script = path.join(__dirname, scriptName);
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [script, ...extraArgs], {
      stdio: "inherit",
      shell: false,
    });
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`${scriptName} exit ${code}`))
    );
  });
}

async function main() {
  const argv = process.argv.slice(2);
  const noFetch = argv.includes("--no-fetch");
  const noSources = argv.includes("--no-sources");

  if (!noFetch) {
    const fetchArgs = [];
    const i = argv.indexOf("--fetch-args");
    if (i >= 0 && argv[i + 1]) {
      fetchArgs.push(...argv[i + 1].split(/\s+/).filter(Boolean));
    }
    await runNode("fetch-stage-packages.mjs", fetchArgs);
  }

  await runNode("scan-breaking-apis.mjs");
  await runNode("report-match-context.mjs");
  await runNode("generate-matrix-report.mjs");

  if (!noSources) {
    await runNode("download-sources.mjs");
    await runNode("scan-sources.mjs");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
