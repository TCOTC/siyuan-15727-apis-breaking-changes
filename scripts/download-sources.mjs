/**
 * 根据 scan-results.json，对「至少有一条规则命中」的包下载 GitHub 源码归档（非 git clone）。
 *
 * 用法：
 *   node scripts/download-sources.mjs [--results PATH] [--out DIR] [--concurrency N] [--force]
 *
 * --force：忽略已有 .source_ok，强制重新下载（用于修复失败项）。
 */

import fs from "node:fs/promises";
import path from "node:path";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import unzipper from "unzipper";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const DOWNLOAD_TIMEOUT_MS = 600000;
const DOWNLOAD_RETRIES = 5;

function parseArgs() {
  const args = process.argv.slice(2);
  let resultsPath = path.join(ROOT, "reports", "scan-results.json");
  let outRoot = path.join(ROOT, "sources");
  let concurrency = 4;
  let force = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--results" && args[i + 1]) resultsPath = path.resolve(args[++i]);
    else if (args[i] === "--out" && args[i + 1]) outRoot = path.resolve(args[++i]);
    else if (args[i] === "--concurrency" && args[i + 1])
      concurrency = Math.max(1, parseInt(args[++i], 10) || 4);
    else if (args[i] === "--force") force = true;
  }
  return { resultsPath, outRoot, concurrency, force };
}

function parseRepoSpec(repoUrl) {
  const at = repoUrl.lastIndexOf("@");
  if (at <= 0) return null;
  const ownerRepo = repoUrl.slice(0, at);
  const hash = repoUrl.slice(at + 1);
  const slash = ownerRepo.indexOf("/");
  if (slash <= 0) return null;
  const owner = ownerRepo.slice(0, slash);
  const repo = ownerRepo.slice(slash + 1);
  return { owner, repo, hash };
}

function archiveUrlVariants(spec) {
  const { owner, repo, hash } = spec;
  return [
    `https://github.com/${owner}/${repo}/archive/${hash}.zip`,
    `https://codeload.github.com/${owner}/${repo}/zip/${hash}`,
  ];
}

async function downloadArchiveFirstOk(urls, destZip) {
  await fs.mkdir(path.dirname(destZip), { recursive: true });
  let lastErr;
  for (const url of urls) {
    for (let attempt = 1; attempt <= DOWNLOAD_RETRIES; attempt++) {
      const ac = new AbortController();
      const t = setTimeout(() => ac.abort(), DOWNLOAD_TIMEOUT_MS);
      try {
        const res = await fetch(url, {
          headers: { "User-Agent": "apis-breaking-changes/1.0" },
          redirect: "follow",
          signal: ac.signal,
        });
        clearTimeout(t);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        await pipeline(res.body, createWriteStream(destZip));
        return url;
      } catch (e) {
        clearTimeout(t);
        lastErr = e;
        const msg = e.name === "AbortError" ? "timeout" : String(e.message || e);
        console.error(`下载失败 [${attempt}/${DOWNLOAD_RETRIES}] ${url}: ${msg}`);
        if (attempt < DOWNLOAD_RETRIES) {
          const delay = Math.min(30000, 2000 * 2 ** (attempt - 1));
          await new Promise((r) => setTimeout(r, delay));
        }
      }
    }
  }
  throw lastErr ?? new Error("download failed");
}

async function unzip(zipPath, outDir) {
  await fs.rm(outDir, { recursive: true, force: true });
  await fs.mkdir(outDir, { recursive: true });
  const { createReadStream } = await import("node:fs");
  await createReadStream(zipPath).pipe(unzipper.Extract({ path: outDir })).promise();
}

/** GitHub archive 解压后通常有一层 owner-repo-hash/，定位真正的仓库根目录 */
async function resolveInnerRepoRoot(extractDir) {
  const entries = await fs.readdir(extractDir, { withFileTypes: true });
  const dirs = entries.filter(
    (e) => e.isDirectory() && !e.name.startsWith(".")
  );
  const topFiles = entries.filter(
    (e) => e.isFile() && !e.name.startsWith(".")
  );

  async function hasPkgJson(dir) {
    try {
      await fs.access(path.join(dir, "package.json"));
      return true;
    } catch {
      return false;
    }
  }
  async function hasPluginJson(dir) {
    try {
      await fs.access(path.join(dir, "plugin.json"));
      return true;
    } catch {
      return false;
    }
  }

  if ((await hasPkgJson(extractDir)) || (await hasPluginJson(extractDir))) {
    return extractDir;
  }

  if (dirs.length === 1 && topFiles.length === 0) {
    return path.join(extractDir, dirs[0].name);
  }

  for (const d of dirs) {
    const sub = path.join(extractDir, d.name);
    if ((await hasPkgJson(sub)) || (await hasPluginJson(sub))) return sub;
  }

  if (dirs.length >= 1) {
    return path.join(extractDir, dirs[0].name);
  }

  return extractDir;
}

async function poolMap(items, concurrency, fn) {
  let i = 0;
  const ret = [];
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
  const { resultsPath, outRoot, concurrency, force } = parseArgs();
  const raw = await fs.readFile(resultsPath, "utf8");
  const data = JSON.parse(raw);
  const pkgs = data.packages || [];

  const tasks = [];
  const seen = new Set();
  for (const p of pkgs) {
    const url = p.repoUrl;
    if (!url || seen.has(url)) continue;
    seen.add(url);
    const spec = parseRepoSpec(url);
    if (!spec) continue;

    /** 凡 scan 命中任意规则（含仅 rowID）均下载源码，便于二次确认 */
    const hasHit = p.matches && p.matches.length > 0;
    if (!hasHit) continue;

    tasks.push({ ...spec, repoUrl: url, typ: p.typ, slug: p.slug });
  }

  console.error(`待下载源码包 ${tasks.length} 个（scan-results 中有命中的 repo）`);

  const results = await poolMap(tasks, concurrency, async (t) => {
    const urls = archiveUrlVariants(t);
    const slug = `${t.owner}__${t.repo}__${t.hash.slice(0, 7)}`;
    const zipPath = path.join(outRoot, "_zips", `${slug}.zip`);
    const extractDir = path.join(outRoot, t.typ || "misc", slug);

    if (!force) {
      try {
        await fs.access(path.join(extractDir, ".source_ok"));
        let innerRoot = "";
        try {
          innerRoot = (await fs.readFile(path.join(extractDir, ".inner_root"), "utf8")).trim();
        } catch {
          innerRoot = "";
        }
        if (!innerRoot) {
          innerRoot = await resolveInnerRepoRoot(extractDir);
          await fs.writeFile(path.join(extractDir, ".inner_root"), innerRoot, "utf8");
        }
        return {
          repoUrl: t.repoUrl,
          status: "skipped",
          extractDir,
          innerRoot,
        };
      } catch {
        /* 继续下载 */
      }
    }

    try {
      const usedUrl = await downloadArchiveFirstOk(urls, zipPath);
      await unzip(zipPath, extractDir);
      const innerRoot = await resolveInnerRepoRoot(extractDir);
      await fs.writeFile(path.join(extractDir, ".source_ok"), usedUrl, "utf8");
      await fs.writeFile(path.join(extractDir, ".repo_url"), t.repoUrl, "utf8");
      await fs.writeFile(path.join(extractDir, ".inner_root"), innerRoot, "utf8");
      return {
        repoUrl: t.repoUrl,
        status: "ok",
        extractDir,
        innerRoot,
      };
    } catch (e) {
      return {
        repoUrl: t.repoUrl,
        status: "error",
        error: String(e.message || e),
      };
    }
  });

  const ok = results.filter((r) => r.status === "ok").length;
  const skipped = results.filter((r) => r.status === "skipped").length;
  const err = results.filter((r) => r.status === "error");
  console.error(`源码下载完成：成功 ${ok}，跳过 ${skipped}，失败 ${err.length}`);
  err.slice(0, 30).forEach((e) => console.error(`  ${e.repoUrl}: ${e.error}`));

  const manifestPath = path.join(outRoot, "download-manifest.json");
  await fs.writeFile(manifestPath, JSON.stringify(results, null, 2), "utf8");
  console.error(`清单：${manifestPath}`);

  if (err.length > 0) {
    process.exitCode = 2;
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
