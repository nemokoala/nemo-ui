import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const source = "storybook-static";
const repo = "https://github.com/nemokoala/nemo-ui.git";
const domain = "storybook.nemokoala.com";
const args = process.argv.slice(2);
const preview = args.length === 1 && args[0] === "--dry-run";
if (args.length && !preview) throw Error("지원하는 옵션은 --dry-run입니다.");
const files = readdirSync(source, { withFileTypes: true }).filter(
  (entry) => entry.name !== "project.json",
);
for (const name of ["index.html", "index.json", "iframe.html", "assets"]) {
  if (!existsSync(join(source, name))) throw Error("빌드 누락 " + name);
}
for (const entry of files) {
  if (
    entry.isSymbolicLink() ||
    !(entry.isDirectory()
      ? ["assets", "sb-addons", "sb-common-assets", "sb-manager"].includes(
          entry.name,
        )
      : /^[\w-]+\.(html|json|svg|woff2|js)$/.test(entry.name))
  )
    throw Error("공개 파일 확인 필요 " + entry.name);
}
const work = mkdtempSync(join(tmpdir(), "nemo-pages-"));
const git = (...args) =>
  execFileSync("git", args, {
    cwd: work,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
  }).trim();
try {
  // 기존 브랜치의 이력은 유지하고 이번 빌드에서 사라진 청크는 제외한다.
  git(
    "clone",
    "--quiet",
    "--depth=1",
    "--single-branch",
    "--branch",
    "gh-pages",
    "--no-checkout",
    repo,
    ".",
  );
  for (const { name } of files)
    cpSync(join(source, name), join(work, name), {
      recursive: true,
      filter: (file) =>
        !/[\\/](?:\.git|\.env[^\\/]*)$|\.(?:map|pem|key)$/i.test(file),
    });
  writeFileSync(join(work, ".nojekyll"), "");
  // 빌드에 없는 파일은 지워지므로 커스텀 도메인 파일도 매번 쓴다.
  writeFileSync(join(work, "CNAME"), domain);
  git("-c", "core.autocrlf=false", "add", "-A");
  const changes = git("diff", "--cached", "--shortstat");
  console.info(changes || "공개된 빌드와 동일합니다.");
  if (changes && !preview) {
    git("commit", "-m", "chore: Storybook 정적 빌드 갱신");
    git("push", "origin", "HEAD:gh-pages");
    console.info("GitHub Pages에 배포를 요청했습니다.");
  }
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 3 });
}
