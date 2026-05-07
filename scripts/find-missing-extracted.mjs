/**
 * 对比 stage JSON 与 extracted/，列出尚未成功解压（无 .extracted_ok）的条目。
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DEFAULT_STAGE = path.resolve(ROOT, "..", "bazaar", "stage");
const TYPES = ["plugins", "themes", "templates", "icons", "widgets"];

function slugFromRepoUrl(repoUrl) {
  return repoUrl.replace(/\//g, "__").replace(/@/g, "_");
}

async function loadStage(stageDir, typ) {
  const raw = await fs.readFile(path.join(stageDir, `${typ}.json`), "utf8");
  return JSON.parse(raw);
}

async function main() {
  const stageDir = process.argv[2]
    ? path.resolve(process.argv[2])
    : DEFAULT_STAGE;
  const extractedRoot = path.join(ROOT, "extracted");
  const missing = [];

  for (const typ of TYPES) {
    let data;
    try {
      data = await loadStage(stageDir, typ);
    } catch {
      continue;
    }
    for (const r of data.repos || []) {
      if (!r.url) continue;
      const slug = slugFromRepoUrl(r.url);
      const marker = path.join(extractedRoot, typ, slug, ".extracted_ok");
      try {
        await fs.access(marker);
      } catch {
        missing.push({ typ, repoUrl: r.url, slug });
      }
    }
  }

  console.log(JSON.stringify({ count: missing.length, missing }, null, 2));
  if (missing.length) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
