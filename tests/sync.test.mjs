import { test } from "node:test";
import assert from "node:assert/strict";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const script = join(root, "scripts/nemo-ui.mjs");
const v1Script = join(root, "tests/fixtures/v1-nemo-ui.mjs");
const manifest = JSON.parse(await readFile(join(root, "nemo-ui.json"), "utf8"));
const normalize = (text) => text.replaceAll("\r\n", "\n");
const counts = { imagen: 25, nemodrop: 16, jukeroom: 16, nemonote: 17 };
// v1 스크립트가 관리하던 파일 수. 그 뒤에 더해진 파일은 여기에 없다.
const v1Counts = { imagen: 19, nemodrop: 6 };

async function temp(t) {
  const dir = await mkdtemp(join(tmpdir(), "nemo-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}
function runner(dir, theme, file = script) {
  return (...args) =>
    spawnSync(process.execPath, [file, "--theme", theme, ...args], {
      cwd: dir,
      encoding: "utf8",
    });
}
const read = (dir, path) => readFile(join(dir, path), "utf8");
async function put(dir, path, body) {
  await mkdir(dirname(join(dir, path)), { recursive: true });
  await writeFile(join(dir, path), body);
}

for (const theme of Object.keys(counts)) {
  test(
    theme + " 업데이트는 원본과 일치하며 로컬 수정을 보호한다",
    async (t) => {
      const dir = await temp(t);
      const run = runner(dir, theme);
      const update = () => run("--from", root);
      const lock = join(dir, "nemo-ui.lock.json");
      await writeFile(lock, JSON.stringify({ theme, files: {} }));
      const first = update();
      assert.equal(first.status, 0, first.stderr);
      const original = await readFile(lock, "utf8");
      const saved = JSON.parse(original);
      assert.equal(saved.version, 2);
      assert.equal(saved.source, "local");
      assert.equal(Object.keys(saved.files).length, counts[theme]);
      assert.equal(
        Boolean(saved.files["components/ui/data-table.tsx"]),
        theme === "imagen",
      );
      for (const [path, src] of Object.entries(manifest.themes[theme]))
        assert.equal(
          await read(dir, path),
          normalize(await read(root, src)),
          path,
        );
      for (const path of manifest.checks) {
        assert.ok(saved.files[path]);
        assert.equal(await read(dir,path),normalize(await read(root,path)));
      }
      const prefix = "src/styles/nemo.css" in manifest.themes[theme] ? "src/" : "";
      assert.match(
        await read(dir, prefix + "styles/nemo.css"),
        /--comp-control-h-md/,
      );
      assert.equal(run("--check").status, 0);
      assert.equal(update().status, 0);
      assert.equal(await readFile(lock, "utf8"), original);
      const target = join(dir, prefix + "styles/nemo.css");
      await writeFile(target, "/* local */");
      assert.notEqual(run("--check").status, 0);
      assert.match(update().stderr, /로컬 변경/);
      assert.equal(await readFile(target, "utf8"), "/* local */");
    },
  );
}

test("잠금 파일이 없으면 새로 만들고, 잠금에 없는 기존 파일은 --adopt 없이 덮어쓰지 않는다", async (t) => {
  const dir = await temp(t);
  const run = runner(dir, "jukeroom");
  await put(dir, "src/components/ui/button.tsx", "// 앱의 기존 버튼\n");
  const blocked = run("--from", root);
  assert.notEqual(blocked.status, 0);
  assert.match(blocked.stderr, /src\/components\/ui\/button\.tsx/);
  assert.equal(
    await read(dir, "src/components/ui/button.tsx"),
    "// 앱의 기존 버튼\n",
  );
  await assert.rejects(read(dir, "src/styles/nemo.css"));
  await assert.rejects(read(dir, "nemo-ui.lock.json"));
  const adopted = run("--from", root, "--adopt");
  assert.equal(adopted.status, 0, adopted.stderr);
  assert.equal(
    await read(dir, "src/components/ui/button.tsx"),
    normalize(await read(root, "src/components/ui/button.tsx")),
  );
  assert.equal(run("--check").status, 0);
});

// v1 스크립트로 동기화한 앱(관리 파일 19/6개, version 없는 잠금 파일)을 그대로 올린다.
async function v1Source(dir, theme) {
  for (const name of manifest.themes.imagen &&
    Object.keys(manifest.themes.imagen))
    if (
      name.startsWith("components/ui/") &&
      name !== "components/ui/appearance.ts"
    )
      await put(
        dir,
        "src/" + name,
        "// v1\n" + (await read(root, "src/" + name)),
      );
  await put(
    dir,
    "src/themes/" + theme + "/appearance.ts",
    "// v1\n" + (await read(root, "src/themes/" + theme + "/appearance.ts")),
  );
  await cp(
    join(root, "tests/fixtures/v1-" + theme + "-tokens.css"),
    join(dir, "src/themes/" + theme + "/tokens.css"),
  );
}

for (const theme of ["imagen", "nemodrop"]) {
  test(
    theme + " v1 앱을 v2로 안전하게 올리고, 오래된 원본으로 되돌리지 않는다",
    async (t) => {
      const old = await temp(t);
      const app = await temp(t);
      await v1Source(old, theme);
      await writeFile(
        join(app, "nemo-ui.lock.json"),
        JSON.stringify({ theme, files: {} }),
      );
      const v1 = runner(app, theme, v1Script)("--from", old);
      assert.equal(v1.status, 0, v1.stderr);
      const v1Lock = JSON.parse(await read(app, "nemo-ui.lock.json"));
      assert.equal(v1Lock.version, undefined);
      assert.equal(Object.keys(v1Lock.files).length, v1Counts[theme]);

      // 앱에 남아 있는 v1 스크립트는 관리 대상이 아니므로 먼저 새 스크립트로 바꾼다.
      await put(
        app,
        "scripts/nemo-ui.mjs",
        await read(root, "tests/fixtures/v1-nemo-ui.mjs"),
      );
      const run = runner(app, theme, join(app, "scripts/nemo-ui.mjs"));
      const stale = runner(app, theme)("--from", root);
      assert.notEqual(stale.status, 0);
      assert.match(stale.stderr, /scripts\/nemo-ui\.mjs/);
      await put(
        app,
        "scripts/nemo-ui.mjs",
        await read(root, "scripts/nemo-ui.mjs"),
      );
      const upgraded = run("--from", root);
      assert.equal(upgraded.status, 0, upgraded.stderr);
      const lock = JSON.parse(await read(app, "nemo-ui.lock.json"));
      assert.equal(lock.version, 2);
      assert.equal(Object.keys(lock.files).length, counts[theme]);
      assert.equal(
        await read(app, "styles/nemo.css"),
        normalize(await read(root, "src/themes/" + theme + "/tokens.css")),
      );
      assert.equal(run("--check").status, 0);

      const before = await read(app, "styles/nemo.css");
      const downgrade = run("--from", old);
      assert.notEqual(downgrade.status, 0);
      assert.match(downgrade.stderr, /v1 구조/);
      assert.equal(await read(app, "styles/nemo.css"), before);
      assert.deepEqual(JSON.parse(await read(app, "nemo-ui.lock.json")), lock);
    },
  );
}

test("스크립트보다 새 구조의 원본은 받지 않는다", async (t) => {
  const future = await temp(t);
  const app = await temp(t);
  await writeFile(
    join(future, "nemo-ui.json"),
    JSON.stringify({ ...manifest, version: 3 }),
  );
  const result = runner(app, "imagen")("--from", future);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /먼저 바꾸세요/);
  await assert.rejects(read(app, "nemo-ui.lock.json"));
});

test("매니페스트는 허용한 경로만 가리킨다", () => {
  for (const [theme, files] of Object.entries(manifest.themes))
    for (const [path, src] of Object.entries(files)) {
      assert.doesNotMatch(path + src, /\.\./, theme);
      assert.match(src, /^(src\/|scripts\/nemo-ui\.mjs$)/, theme);
    }
});

test("검사기와 테스트를 관리하고 변경된 검사기를 덮어쓰지 않는다", async (t) => {
  const app = await temp(t);
  const run=runner(app,"imagen");
  const path="scripts/check-ui-overrides.mjs";
  await put(app,path,"// local");
  assert.match(run("--from",root).stderr,/check-ui-overrides/);
  assert.equal(run("--from",root,"--adopt").status,0);
  await put(app,path,"// changed");
  assert.equal(run("--check").status,1);
  assert.match(run("--from",root).stderr,/check-ui-overrides/);
  assert.equal(await read(app,path),"// changed");
});
