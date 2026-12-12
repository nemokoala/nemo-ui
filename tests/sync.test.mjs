import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
for (const theme of ["imagen", "nemodrop"]) {
  test(
    theme + " 업데이트는 원본과 일치하며 로컬 수정을 보호한다",
    async (t) => {
      const dir = await mkdtemp(join(tmpdir(), "nemo-"));
      t.after(() => rm(dir, { recursive: true, force: true }));
      const run = (...args) =>
        spawnSync(
          process.execPath,
          [join(root, "scripts/nemo-ui.mjs"), "--theme", theme, ...args],
          { cwd: dir, encoding: "utf8" },
        );
      const update = () => run("--from", root);
      const lock = join(dir, "nemo-ui.lock.json");
      await writeFile(lock, JSON.stringify({ theme, files: {} }));
      const first = update();
      assert.equal(first.status, 0, first.stderr);
      const original = await readFile(lock, "utf8");
      const files = JSON.parse(original).files;
      assert.equal(Object.keys(files).length, theme === "imagen" ? 19 : 6);
      assert.equal(
        Boolean(files["components/ui/dialog.tsx"]),
        theme === "imagen",
      );
      for (const name of ["button", "input", "card", "textarea"]) {
        const path = "components/ui/" + name + ".tsx";
        assert.equal(
          await readFile(join(dir, path), "utf8"),
          (await readFile(join(root, "src", path), "utf8")).replaceAll(
            "\r\n",
            "\n",
          ),
        );
      }
      assert.equal(run("--check").status, 0);
      assert.equal(update().status, 0);
      assert.equal(await readFile(lock, "utf8"), original);
      const target = join(dir, "styles/nemo.css");
      await writeFile(target, "/* local */");
      assert.notEqual(run("--check").status, 0);
      assert.match(update().stderr, /로컬 변경/);
      assert.equal(await readFile(target, "utf8"), "/* local */");
    },
  );
}
