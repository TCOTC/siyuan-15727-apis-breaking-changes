/**
 * 从 bazaar stage JSON 读取条目，下载 OSS 上的 package zip 并解压到独立目录。
 *
 * 用法：
 *   node scripts/fetch-stage-packages.mjs [--stage-dir PATH] [--concurrency N] [--limit N]
 *
 * 默认 stage 目录：仓库上级目录下的 bazaar/stage（即 ../../bazaar/stage，相对 apis-breaking-changes 根目录）
 */

import fs from "node:fs/promises";
import path from "node:path";
import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import unzipper from "unzipper";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const DEFAULT_STAGE_PARENT = path.resolve(ROOT, "..", "bazaar", "stage");
const OSS_BASE = "https://oss.b3logfile.com/package/";

const TYPES = ["plugins", "themes", "templates", "icons", "widgets"];

function parseArgs() {
  const args = process.argv.slice(2);
  let stageDir = DEFAULT_STAGE_PARENT;
  let concurrency = 6;
  let limit = Infinity;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--stage-dir" && args[i + 1]) {
      stageDir = path.resolve(args[++i]);
    } else if (args[i] === "--concurrency" && args[i + 1]) {
      concurrency = Math.max(1, parseInt(args[++i], 10) || 6);
    } else if (args[i] === "--limit" && args[i + 1]) {
      limit = parseInt(args[++i], 10) || Infinity;
    }
  }
  return { stageDir, concurrency, limit };
}

function slugFromRepoUrl(repoUrl) {
  return repoUrl.replace(/\//g, "__").replace(/@/g, "_");
}

const DOWNLOAD_TIMEOUT_MS = 600000;
const DOWNLOAD_RETRIES = 5;

async function downloadFile(url, dest) {
  await fs.mkdir(path.dirname(dest), { recursive: true });
  let lastErr;
  for (let attempt = 1; attempt <= DOWNLOAD_RETRIES; attempt++) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), DOWNLOAD_TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "apis-breaking-changes/1.0" },
        redirect: "follow",
        signal: ac.signal,
      });
      clearTimeout(timer);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      await pipeline(res.body, createWriteStream(dest));
      return;
    } catch (e) {
      clearTimeout(timer);
      lastErr = e;
      const msg = e.name === "AbortError" ? "timeout" : String(e.message || e);
      console.error(`下载失败 [${attempt}/${DOWNLOAD_RETRIES}] ${url}: ${msg}`);
      if (attempt < DOWNLOAD_RETRIES) {
        const delay = Math.min(30000, 2000 * 2 ** (attempt - 1));
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }
  throw lastErr;
}

async function unzipTo(zipPath, outDir) {
  await fs.rm(outDir, { recursive: true, force: true });
  await fs.mkdir(outDir, { recursive: true });
  await createReadStream(zipPath)
    .pipe(unzipper.Extract({ path: outDir }))
    .promise();
}

async function loadStageJson(stageDir, typ) {
  const fp = path.join(stageDir, `${typ}.json`);
  const raw = await fs.readFile(fp, "utf8");
  return JSON.parse(raw);
}

async function processOne({ typ, repoUrl, zipRoot, extractedRoot }) {
  const slug = slugFromRepoUrl(repoUrl);
  const zipPath = path.join(zipRoot, typ, `${slug}.zip`);
  const outDir = path.join(extractedRoot, typ, slug);

  try {
    await fs.access(path.join(outDir, ".extracted_ok"));
    return { repoUrl, typ, status: "skipped" };
  } catch {
    /* 继续下载 */
  }

  const url = OSS_BASE + repoUrl;
  await downloadFile(url, zipPath);
  await unzipTo(zipPath, outDir);
  await fs.writeFile(path.join(outDir, ".extracted_ok"), new Date().toISOString(), "utf8");
  await fs.writeFile(path.join(outDir, ".repo_url"), repoUrl, "utf8");
  return { repoUrl, typ, status: "ok" };
}

async function poolMap(items, concurrency, fn) {
  const ret = [];
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      ret[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
  return ret;
}

async function main() {
  const { stageDir, concurrency, limit } = parseArgs();
  const zipRoot = path.join(ROOT, "package-zips");
  const extractedRoot = path.join(ROOT, "extracted");

  await fs.mkdir(zipRoot, { recursive: true });
  await fs.mkdir(extractedRoot, { recursive: true });

  let allTasks = [];
  for (const typ of TYPES) {
    let data;
    try {
      data = await loadStageJson(stageDir, typ);
    } catch (e) {
      console.error(`跳过 ${typ}：无法读取 ${stageDir}/${typ}.json`, e.message);
      continue;
    }
    const repos = data.repos || [];
    for (const r of repos) {
      if (!r.url) continue;
      allTasks.push({ typ, repoUrl: r.url });
    }
  }

  if (Number.isFinite(limit)) {
    allTasks = allTasks.slice(0, limit);
  }

  console.error(`共 ${allTasks.length} 个包，并发 ${concurrency}，OSS 基址 ${OSS_BASE}`);
  const results = await poolMap(allTasks, concurrency, (t) =>
    processOne({ ...t, zipRoot, extractedRoot }).catch((err) => ({
      repoUrl: t.repoUrl,
      typ: t.typ,
      status: "error",
      error: String(err.message || err),
    }))
  );

  const ok = results.filter((r) => r.status === "ok").length;
  const skipped = results.filter((r) => r.status === "skipped").length;
  const err = results.filter((r) => r.status === "error");
  console.error(`完成：成功 ${ok}，跳过 ${skipped}，失败 ${err.length}`);
  if (err.length) {
    console.error("失败示例（最多 20 条）：");
    err.slice(0, 20).forEach((e) => console.error(`  ${e.typ} ${e.repoUrl}: ${e.error}`));
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
