import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { parseArgs } from "node:util";

const {
  values: { theme, from, check },
} = parseArgs({
  options: {
    theme: { type: "string" },
    from: { type: "string" },
    check: { type: "boolean" },
  },
});
if (!["imagen", "nemodrop"].includes(theme)) throw Error("테마를 지정하세요.");
const controls = ["button", "input", "card", "textarea"];
const extra = [
  "badge",
  "checkbox",
  "data-table",
  "dialog",
  "label",
  "loading-button",
  "plain-button",
  "select",
  "skeleton",
  "sliding-indicator",
  "switch",
  "table",
  "tabs",
];
const files = new Map();
for (const name of theme === "imagen" ? [...controls, ...extra] : controls) {
  const path = "components/ui/" + name + ".tsx";
  files.set(path, "src/" + path);
}
files.set(
  "components/ui/appearance.ts",
  "src/themes/" + theme + "/appearance.ts",
);
files.set("styles/nemo.css", "src/themes/" + theme + "/tokens.css");

const lockPath = "nemo-ui.lock.json";
const hash = (text) =>
  createHash("sha256").update(text.replaceAll("\r\n", "\n")).digest("hex");
async function local(path) {
  try {
    return await readFile(path, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return undefined;
    throw error;
  }
}
async function request(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw Error("nemo-ui 다운로드 실패 " + r.status + " " + url);
  return r;
}
const lock = JSON.parse(await readFile(lockPath, "utf8"));
if (lock.theme !== theme) throw Error("잠금 파일의 테마가 다릅니다.");
const current = new Map();
for (const path of files.keys()) {
  const value = await local(path);
  if (
    value === undefined
      ? lock.files[path] !== undefined
      : hash(value) !== lock.files[path]
  )
    throw Error("로컬 변경을 먼저 확인하세요. " + path);
  current.set(path, value);
}
if (check) {
  for (const path of files.keys())
    if (!current.get(path)) throw Error("파일 누락 " + path);
  console.info("nemo-ui 일치", theme, files.size);
} else {
  // 모든 파일을 같은 커밋에서 받아야 업데이트 도중 버전이 섞이지 않는다.
  const sha = from
    ? null
    : (
        await (
          await request(
            "https://api.github.com/repos/nemokoala/nemo-ui/commits/main",
          )
        ).json()
      ).sha;
  if (!from && !/^[a-f0-9]{40}$/.test(sha))
    throw Error("커밋을 확인하지 못했습니다.");
  const next = await Promise.all(
    [...files].map(async ([path, src]) => {
      const body = from
        ? await readFile(join(from, src), "utf8")
        : await (
            await request(
              "https://raw.githubusercontent.com/nemokoala/nemo-ui/" +
                sha +
                "/" +
                src,
            )
          ).text();
      if (!body.trim()) throw Error("빈 파일 " + src);
      return [path, body.replaceAll("\r\n", "\n")];
    }),
  );
  const hashes = {};
  let changed = 0;
  for (const [path, body] of next) {
    hashes[path] = hash(body);
    if (hashes[path] === lock.files[path]) continue;
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, body);
    changed++;
  }
  await writeFile(
    lockPath,
    JSON.stringify({ theme, files: hashes }, null, 2) + "\n",
  );
  console.info("nemo-ui 반영", theme, changed, sha ?? "local");
}
