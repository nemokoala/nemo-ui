// 빌드된 Storybook의 모든 스토리를 테마·모드별로 열어 axe-core로 접근성을 검사한다.
//   node scripts/a11y.mjs            기준선(tests/a11y-baseline.json)보다 늘어난 위반이 있으면 실패
//   node scripts/a11y.mjs --update   지금 결과를 기준선으로 기록
// 기준선은 이미 알고 있는 위반(대부분 토큰 값에서 오는 색 대비)이다. 줄일 수는 있어도 늘릴 수는 없다.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { each } from "./stories.mjs";

const { source } = createRequire(import.meta.url)("axe-core");
const args = process.argv.slice(2);
const update = args.includes("--update");
const dir = args.find((arg) => !arg.startsWith("--")) ?? "storybook-static";
const file = new URL("../tests/a11y-baseline.json", import.meta.url);

// "스토리 규칙 테마/모드" → 위반 요소 수
const counts = {};
const targets = {};
let checked = 0;

const failed = await each(dir, async (page, item) => {
  await page.evaluate(source);
  const { violations } = await page.evaluate(() =>
    window.axe.run(document, {
      runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
    }),
  );
  checked += 1;
  for (const { id, help, nodes } of violations) {
    const key = `${item.story} ${id} ${item.theme}/${item.mode}`;
    counts[key] = nodes.length;
    targets[key] = { help, nodes: nodes.map((node) => node.target.join(" ")) };
  }
});

for (const line of failed) console.log("열지 못함  " + line);
const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
console.log(
  `접근성 검사 ${checked}개 화면, 위반 요소 ${total}개, 열지 못한 화면 ${failed.length}개`,
);
if (failed.length) process.exit(1);

if (update) {
  const sorted = Object.fromEntries(
    Object.entries(counts).sort(([a], [b]) => (a < b ? -1 : 1)),
  );
  writeFileSync(file, JSON.stringify(sorted, null, 2) + "\n");
  console.log("기준선을 기록했습니다.");
} else {
  const baseline = JSON.parse(readFileSync(file, "utf8"));
  const worse = Object.keys(counts).filter(
    (key) => counts[key] > (baseline[key] ?? 0),
  );
  const better = Object.keys(baseline).filter(
    (key) => (counts[key] ?? 0) < baseline[key],
  );
  for (const key of worse) {
    const { help, nodes } = targets[key];
    console.log(
      `\n${key}: ${help}\n  기준선 ${baseline[key] ?? 0}개 → ${counts[key]}개\n  ` +
        nodes.join("\n  "),
    );
  }
  if (better.length) {
    console.log(
      `\n기준선보다 줄어든 항목 ${better.length}개. npm run a11y -- --update로 기준선을 낮추세요.`,
    );
  }
  if (worse.length) {
    console.log(`\n기준선보다 늘어난 항목 ${worse.length}개`);
    process.exit(1);
  }
}
