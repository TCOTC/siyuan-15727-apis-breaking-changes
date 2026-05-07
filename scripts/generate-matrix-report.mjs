/**
 * 生成破坏性 API 命中报告（三级标题按 API 分组 + 无序列表）。
 *
 * GitHub `blob/.../path#Lx` 常为 404：集市 package.zip 内的路径多为构建产物，
 * 不一定存在于该 commit 的仓库源码树中。报告中优先给出可用的 tree、commit、OSS 链接。
 *
 * 依赖：reports/scan-results.json
 *
 * 用法：node scripts/generate-matrix-report.mjs [--out PATH]
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DEFAULT_STAGE_DIR = path.resolve(ROOT, "..", "bazaar", "stage");
const OSS_BASE = "https://oss.b3logfile.com/package/";

function parseArgs() {
  let outPath = path.join(ROOT, "reports", "breaking-apis-matrix-report.md");
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--out" && args[i + 1]) outPath = path.resolve(args[++i]);
  }
  return { outPath };
}

function parseRepoSpec(repoUrl) {
  const at = repoUrl.lastIndexOf("@");
  if (at <= 0) return null;
  const ownerRepo = repoUrl.slice(0, at);
  const hash = repoUrl.slice(at + 1);
  const slash = ownerRepo.indexOf("/");
  if (slash <= 0) return null;
  return {
    owner: ownerRepo.slice(0, slash),
    repo: ownerRepo.slice(slash + 1),
    hash,
  };
}

function githubTree(spec) {
  return `https://github.com/${spec.owner}/${spec.repo}/tree/${spec.hash}`;
}

function githubCommit(spec) {
  return `https://github.com/${spec.owner}/${spec.repo}/commit/${spec.hash}`;
}

/** 行级 blob：仓库内若无同名路径则会 404（常见于打包后的 index.js） */
function githubBlobAttempt(spec, relFile, line) {
  const rel = relFile.replace(/\\/g, "/");
  const enc = rel
    .split("/")
    .map((s) => encodeURIComponent(s))
    .join("/");
  return `https://github.com/${spec.owner}/${spec.repo}/blob/${spec.hash}/${enc}#L${line}`;
}

function ossPackage(repoUrl) {
  return OSS_BASE + repoUrl;
}

const TYPES = ["plugins", "themes", "templates", "icons", "widgets"];

async function countStageRepos(stageDir) {
  let n = 0;
  for (const typ of TYPES) {
    try {
      const raw = await fs.readFile(
        path.join(stageDir, `${typ}.json`),
        "utf8"
      );
      const data = JSON.parse(raw);
      for (const r of data.repos || []) {
        if (r.url) n++;
      }
    } catch {
      /* 忽略 */
    }
  }
  return n;
}

function typZh(typ) {
  const map = {
    plugins: "插件",
    themes: "主题",
    templates: "模板",
    icons: "图标",
    widgets: "挂件",
  };
  return map[typ] || typ;
}

async function main() {
  const { outPath } = parseArgs();

  const cfg = JSON.parse(
    await fs.readFile(path.join(ROOT, "breaking-apis.config.json"), "utf8")
  );
  const scan = JSON.parse(
    await fs.readFile(path.join(ROOT, "reports", "scan-results.json"), "utf8")
  );

  const ruleOrder = [...cfg.rules.map((r) => r.id), "rowID-keyword"];
  const ruleLabel = new Map(cfg.rules.map((r) => [r.id, r.note]));
  ruleLabel.set("rowID-keyword", cfg.rowIDFollowUp.note);

  const pkgs = [...(scan.packages || [])].sort((a, b) =>
    a.repoUrl.localeCompare(b.repoUrl)
  );

  /** rid -> Map(repoUrl -> matches[]) */
  const byRule = new Map();
  for (const rid of ruleOrder) byRule.set(rid, new Map());

  for (const pkg of pkgs) {
    const repoUrl = pkg.repoUrl;
    for (const m of pkg.matches || []) {
      const rid = m.ruleId;
      if (!byRule.has(rid)) byRule.set(rid, new Map());
      const mp = byRule.get(rid);
      if (!mp.has(repoUrl)) mp.set(repoUrl, []);
      mp.get(repoUrl).push({ ...m, typ: pkg.typ });
    }
  }

  const stageTotal = await countStageRepos(DEFAULT_STAGE_DIR);
  const issue = scan.issue || cfg.issue;

  const lines = [];
  lines.push(`# 集市包破坏性 API 命中报告（#15727）`);
  lines.push(``);
  lines.push(`生成时间：${new Date().toISOString()}`);
  lines.push(`说明：[SiYuan issue #15727](${issue})`);
  lines.push(
    `Stage 清单条目 ${stageTotal} 个；已解压并扫描 ${scan.scannedPackages} 个。下列仅列出至少命中一条规则的包（${pkgs.length} 个）。`
  );
  lines.push(``);
  lines.push(
    `## 关于「代码链接」为何经常 404`
  );
  lines.push(``);
  lines.push(
    `扫描对象是 **OSS 上下载的 package.zip（与集市安装内容一致）**。其中的 \`index.js\` 等多为 **构建产物**，不一定提交到 GitHub 仓库，因此 **按路径拼出来的 GitHub \`blob\` 行链接常会 404**。`
  );
  lines.push(``);
  lines.push(
    `下文每个包会给出 **GitHub 该 commit 的目录树**、**commit 页** 与 **OSS 上同版本的 package.zip** 链接，这些一般可正常打开。`
  );
  lines.push(
    `行级 \`blob\` 链接仅作对照尝试；若 404 属正常现象。`
  );
  lines.push(``);

  const activeRules = ruleOrder.filter(
    (rid) => (scan.byRule && scan.byRule[rid] > 0) || byRule.get(rid)?.size
  );

  for (const rid of activeRules) {
    const mp = byRule.get(rid);
    if (!mp || mp.size === 0) continue;

    const title = ruleLabel.get(rid) || rid;
    lines.push(`### ${title}`);
    lines.push(``);

    const repoUrls = [...mp.keys()].sort();

    for (const repoUrl of repoUrls) {
      const matchList = mp.get(repoUrl);
      const typ = matchList[0]?.typ || "";
      const spec = parseRepoSpec(repoUrl);
      if (!spec) continue;

      lines.push(
        `- **包**：\`${repoUrl.split("@")[0]}\`（${typZh(typ)}）`
      );
      lines.push(`  - **问题**：${matchList[0].note || title}`);
      lines.push(
        `  - **本版本在线**： [GitHub 目录树](${githubTree(
          spec
        )}) · [commit](${githubCommit(spec)}) · [OSS package.zip（与本解压一致）](${ossPackage(
          repoUrl
        )})`
      );
      lines.push(`  - **命中位置**（相对集市包根目录；本地对照：\`extracted/\`）`);

      const seen = new Set();
      for (const m of matchList) {
        const displayPath = m.file.replace(/\\/g, "/");
        const key = `${displayPath}:${m.line}`;
        if (seen.has(key)) continue;
        seen.add(key);

        const blob = githubBlobAttempt(spec, m.file, m.line);
        lines.push(
          `    - \`${displayPath}:${m.line}\` — [按仓库路径打开（常为构建产物，易 404）](${blob})`
        );
      }
      lines.push(``);
    }
  }

  lines.push(`---`);
  lines.push(``);
  lines.push(`## 包索引（repo@commit）`);
  lines.push(``);
  pkgs.forEach((p, i) => {
    lines.push(`${i + 1}. \`${p.repoUrl}\`（${typZh(p.typ)}）`);
  });

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, lines.join("\n"), "utf8");
  console.error(`已写入 ${outPath}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
