// 빌드된 Storybook 두 벌의 화면을 비교한다. 기준 이미지를 저장하지 않고,
// 같은 기기에서 기준(main) 빌드와 새 빌드를 찍어 견주므로 OS·글꼴 차이가 끼지 않는다.
//   node scripts/visual.mjs shoot <storybook-static> <이미지 폴더>
//   node scripts/visual.mjs compare <기준 폴더> <새 폴더> <결과 폴더>
// 1px 이내로 밀린 차이는 같다고 본다.
// compare는 화면이 달라졌으면 3으로 끝난다. 그 밖의 0이 아닌 코드는 실행 오류다.
const DIFFERENT = 3;
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";
import { each } from "./stories.mjs";

const [command, ...args] = process.argv.slice(2);

async function shoot(dir, out) {
  mkdirSync(out, { recursive: true });
  let count = 0;
  const failed = await each(dir, async (page, item) => {
    await page.screenshot({
      path: join(out, item.name + ".png"),
      fullPage: true,
    });
    count += 1;
  });
  for (const line of failed) console.log("열지 못함  " + line);
  console.log(`화면 ${count}개 저장, 열지 못한 화면 ${failed.length}개`);
  if (failed.length) process.exit(1);
}

// 브라우저 안에서 두 PNG를 캔버스로 읽어 견준다. 다른 픽셀 수와 차이를 칠한 PNG를 돌려준다.
async function differ(before, after) {
  const read = async (data) => {
    const image = await createImageBitmap(
      await (await fetch("data:image/png;base64," + data)).blob(),
    );
    const canvas = new OffscreenCanvas(image.width, image.height);
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0);
    return context.getImageData(0, 0, image.width, image.height);
  };
  const [a, b] = [await read(before), await read(after)];
  const width = Math.max(a.width, b.width);
  const height = Math.max(a.height, b.height);
  const limit = 6; // 채널별 허용 차이
  // (x, y)의 색이 다른 그림의 주변 1px 안에 있으면 같은 픽셀로 본다.
  const near = (from, to, x, y) => {
    if (x >= from.width || y >= from.height) return false;
    const i = (y * from.width + x) * 4;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= to.width || ny >= to.height) continue;
        const j = (ny * to.width + nx) * 4;
        if (
          Math.abs(from.data[i] - to.data[j]) <= limit &&
          Math.abs(from.data[i + 1] - to.data[j + 1]) <= limit &&
          Math.abs(from.data[i + 2] - to.data[j + 2]) <= limit
        ) {
          return true;
        }
      }
    }
    return false;
  };
  const canvas = new OffscreenCanvas(width, height);
  const context = canvas.getContext("2d");
  const image = context.createImageData(width, height);
  let different = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // 크기가 1px 넘게 달라 한쪽에만 있는 영역도 차이로 센다.
      const inA = x < a.width && y < a.height;
      const inB = x < b.width && y < b.height;
      const edge =
        Math.abs(a.width - b.width) <= 1 && Math.abs(a.height - b.height) <= 1;
      const same = inA && inB ? near(a, b, x, y) && near(b, a, x, y) : edge;
      const o = (y * width + x) * 4;
      if (same) {
        // 바뀌지 않은 곳은 새 화면을 흐리게 깔아 위치를 알아볼 수 있게 한다.
        const source = inB ? b : a;
        const s = inB || inA ? (y * source.width + x) * 4 : -1;
        for (let c = 0; c < 3; c++) {
          image.data[o + c] =
            s < 0 ? 255 : 255 - (255 - source.data[s + c]) / 4;
        }
      } else {
        different += 1;
        image.data[o] = 230;
        image.data[o + 1] = 0;
        image.data[o + 2] = 60;
      }
      image.data[o + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  const bytes = new Uint8Array(
    await (await canvas.convertToBlob({ type: "image/png" })).arrayBuffer(),
  );
  let text = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    text += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return {
    different,
    size: [a.width, a.height, b.width, b.height],
    png: btoa(text),
  };
}

async function compare(before, after, out) {
  const list = (dir) =>
    readdirSync(dir).filter((name) => name.endsWith(".png"));
  const [old, now] = [new Set(list(before)), new Set(list(after))];
  const added = [...now].filter((name) => !old.has(name));
  const removed = [...old].filter((name) => !now.has(name));
  const changed = [];
  mkdirSync(out, { recursive: true });

  const browser = await chromium.launch({
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
  });
  const page = await browser.newPage();
  for (const name of [...now].filter((name) => old.has(name)).sort()) {
    const a = readFileSync(join(before, name));
    const b = readFileSync(join(after, name));
    if (a.equals(b)) continue;
    const result = await page.evaluate(
      ([x, y, fn]) => new Function("return " + fn)()(x, y),
      [a.toString("base64"), b.toString("base64"), differ.toString()],
    );
    if (!result.different) continue;
    const base = name.slice(0, -4);
    writeFileSync(join(out, base + ".before.png"), a);
    writeFileSync(join(out, base + ".after.png"), b);
    writeFileSync(
      join(out, base + ".diff.png"),
      Buffer.from(result.png, "base64"),
    );
    changed.push({ name: base, pixels: result.different, size: result.size });
  }
  await browser.close();

  const lines = [
    `## 화면 비교`,
    ``,
    `같은 화면 ${[...now].filter((name) => old.has(name)).length - changed.length}개, 달라진 화면 ${changed.length}개, 새 화면 ${added.length}개, 없어진 화면 ${removed.length}개`,
  ];
  if (changed.length) {
    lines.push(
      ``,
      `| 달라진 화면 (스토리.테마.모드) | 다른 픽셀 | 크기 |`,
      `| --- | ---: | --- |`,
    );
    for (const { name, pixels, size } of changed) {
      const [aw, ah, bw, bh] = size;
      lines.push(
        `| ${name} | ${pixels} | ${aw === bw && ah === bh ? `${bw}×${bh}` : `${aw}×${ah} → ${bw}×${bh}`} |`,
      );
    }
  }
  if (added.length)
    lines.push(
      ``,
      `새 화면: ${added.map((name) => name.slice(0, -4)).join(", ")}`,
    );
  if (removed.length)
    lines.push(
      ``,
      `없어진 화면: ${removed.map((name) => name.slice(0, -4)).join(", ")}`,
    );
  const report = lines.join("\n") + "\n";
  writeFileSync(join(out, "report.md"), report);
  console.log(report);
  // 새 화면은 견줄 대상이 없어 통과시키고, 달라지거나 없어진 화면은 확인이 필요하다.
  if (changed.length || removed.length) process.exit(DIFFERENT);
}

if (command === "shoot" && args.length === 2) await shoot(...args);
else if (command === "compare" && args.length === 3) await compare(...args);
else {
  console.error(
    "사용법: visual.mjs shoot <storybook-static> <폴더> | compare <기준> <새> <결과>",
  );
  process.exit(2);
}
