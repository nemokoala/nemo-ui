// 빌드된 Storybook(storybook-static)을 띄우고 스토리를 테마·모드별로 여는 공통 도구.
// 접근성 검사(a11y.mjs)와 화면 비교(visual.mjs)가 같은 방식으로 화면을 준비한다.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { extname, join, normalize, resolve, sep } from "node:path";
import { chromium } from "playwright";

export const themes = ["imagen", "nemodrop", "jukeroom", "nemonote"];
export const modes = ["light", "dark"];

const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

// 6007은 개발용 Storybook이 쓰므로 빈 포트를 받는다.
export function serve(dir) {
  const root = resolve(dir);
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, "http://x").pathname);
    const file = normalize(join(root, path === "/" ? "index.html" : path));
    try {
      if (file !== root && !file.startsWith(root + sep)) throw Error();
      const body = readFileSync(file);
      response.writeHead(200, {
        "content-type": types[extname(file)] ?? "application/octet-stream",
      });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  return new Promise((done) =>
    server.listen(0, "127.0.0.1", () =>
      done({
        url: "http://127.0.0.1:" + server.address().port,
        close: () => new Promise((closed) => server.close(closed)),
      }),
    ),
  );
}

export function stories(dir) {
  const { entries } = JSON.parse(readFileSync(join(dir, "index.json"), "utf8"));
  return Object.values(entries)
    .filter((entry) => entry.type === "story")
    .map((entry) => entry.id)
    .sort();
}

// 스토리 × 테마 × 모드
export function cases(dir) {
  return stories(dir).flatMap((story) =>
    themes.flatMap((theme) =>
      modes.map((mode) => ({
        story,
        theme,
        mode,
        name: [story, theme, mode].join("."),
      })),
    ),
  );
}

// 움직임과 깜박이는 커서는 찍을 때마다 달라지므로 멈춘다.
const still = `*, *::before, *::after {
  animation-duration: 0s !important;
  animation-delay: 0s !important;
  transition-duration: 0s !important;
  transition-delay: 0s !important;
  caret-color: transparent !important;
}`;

async function show(page, url, { story, theme, mode }) {
  const globals = encodeURIComponent(`theme:${theme};mode:${mode}`);
  await page.goto(
    `${url}/iframe.html?id=${story}&viewMode=story&globals=${globals}`,
  );
  await page.waitForFunction(() =>
    /sb-show-(main|errordisplay|nopreview)/.test(document.body.className),
  );
  if (!(await page.evaluate(() => document.body.matches(".sb-show-main")))) {
    throw Error("스토리를 그리지 못함");
  }
  await page.addStyleTag({ content: still });
  // 스토리의 play 함수(대화상자 열기 등)와 글꼴 적용이 끝난 화면을 기다린다.
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
}

// 각 경우를 열고 visit(page, case)를 부른다. 스토리가 열리지 않아도 나머지는 계속 본다.
export async function each(dir, visit, { workers = 4 } = {}) {
  const queue = cases(dir);
  const failed = [];
  const { url, close } = await serve(dir);
  const browser = await chromium.launch({
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
  });
  try {
    await Promise.all(
      Array.from({ length: workers }, async () => {
        const context = await browser.newContext({
          viewport: { width: 1280, height: 800 },
          deviceScaleFactor: 1,
          reducedMotion: "reduce",
        });
        const page = await context.newPage();
        for (let item; (item = queue.shift());) {
          try {
            await show(page, url, item);
            await visit(page, item);
          } catch (error) {
            failed.push(item.name + ": " + error.message.split("\n")[0]);
          }
        }
        await context.close();
      }),
    );
  } finally {
    await browser.close();
    await close();
  }
  return failed;
}
