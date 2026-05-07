/**
 * 解析 GitHub 仓库当前属主登录名（owner.login），用于 \@ 提及；
 * 用户名改名或仓库转移后，API / gh 返回的均为当前规范命名空间。
 *
 * 优先使用本地 **GitHub CLI**（`gh api`），沿用 `gh auth login` 的凭证；失败时再请求 HTTPS API。
 *
 * @see https://docs.github.com/en/rest/repos/repos#get-a-repository
 */

import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const GH_API = "https://api.github.com";

function ghHeaders(token) {
  const h = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "apis-breaking-changes/1.0",
  };
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

/** @returns {Promise<{ login: string, htmlUrl?: string } | null>} */
async function tryGitHubCli(owner, repo) {
  try {
    const { stdout } = await execFileAsync(
      "gh",
      ["api", `repos/${owner}/${repo}`],
      {
        timeout: 25000,
        windowsHide: true,
        encoding: "utf8",
        maxBuffer: 5 * 1024 * 1024,
        env: process.env,
      }
    );
    const data = JSON.parse(stdout);
    const login = data?.owner?.login;
    if (!login || typeof login !== "string") return null;
    return { login, htmlUrl: data?.html_url };
  } catch {
    return null;
  }
}

export async function loadOwnerCache(cachePath) {
  try {
    const raw = await fs.readFile(cachePath, "utf8");
    const data = JSON.parse(raw);
    return typeof data === "object" && data !== null ? data : {};
  } catch {
    return {};
  }
}

export async function saveOwnerCache(cachePath, cache) {
  await fs.mkdir(path.dirname(cachePath), { recursive: true });
  await fs.writeFile(cachePath, JSON.stringify(cache, null, 2), "utf8");
}

/**
 * @param {string} owner URL 中的 owner 片段
 * @param {string} repo 仓库名
 * @param {{
 *   token?: string,
 *   cache?: Record<string, unknown>,
 *   forceRefresh?: boolean,
 *   useGh?: boolean,
 * }} opts useGh 默认 true：优先 gh cli
 * @returns {Promise<string>} owner.login，失败时返回原始 owner
 */
export async function fetchCanonicalOwnerLogin(owner, repo, opts = {}) {
  const { token, cache = {}, forceRefresh, useGh = true } = opts;
  const key = `${owner}/${repo}`;
  if (
    !forceRefresh &&
    cache[key]?.login &&
    typeof cache[key].login === "string"
  ) {
    return cache[key].login;
  }

  if (useGh) {
    const viaGh = await tryGitHubCli(owner, repo);
    if (viaGh) {
      cache[key] = {
        login: viaGh.login,
        fetchedAt: new Date().toISOString(),
        htmlUrl: viaGh.htmlUrl,
        via: "gh",
      };
      return viaGh.login;
    }
  }

  const url = `${GH_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  try {
    const res = await fetch(url, {
      headers: ghHeaders(token),
      redirect: "follow",
    });
    if (!res.ok) {
      console.error(
        `GitHub API ${res.status} ${key}，\@ 仍使用 URL 中的 owner：${owner}`
      );
      return owner;
    }
    const data = await res.json();
    const login = data?.owner?.login || owner;
    cache[key] = {
      login,
      fetchedAt: new Date().toISOString(),
      htmlUrl: data?.html_url,
      via: "api",
    };
    return login;
  } catch (e) {
    console.error(`请求 ${key} 失败：${e.message || e}，\@ 使用 ${owner}`);
    return owner;
  }
}
