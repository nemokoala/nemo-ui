import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parse, refs, resolve, scope } from "./css.mjs";
import {
  appearancePath,
  badgeVariantNames,
  load,
  sizes,
  variants,
} from "./appearance.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (path) => readFile(root + path, "utf8");
const contract = JSON.parse(await read("src/tokens/contract.json"));
const keys = (prefix, groups) =>
  Object.entries(groups).flatMap(([group, names]) =>
    names.map((name) => prefix + group + "-" + name),
  );
const sys = keys("--sys-", contract.sys);
const comp = keys("--comp-", contract.comp);
const layer = (name) => /^--(ref|sys|comp)-/.exec(name)?.[1] ?? "alias";

for (const theme of contract.themes) {
  const css = await read("src/themes/" + theme + "/tokens.css");
  const rules = parse(css);
  const names = new Set(rules.map((rule) => rule.name));

  test(
    theme + " 토큰은 공통 의미·컴포넌트 키를 빠짐없이 같은 이름으로 정의한다",
    () => {
      const declared = (prefix) =>
        [...names].filter((name) => name.startsWith(prefix)).sort();
      assert.deepEqual(declared("--sys-"), [...sys].sort());
      assert.deepEqual(declared("--comp-"), [...comp].sort());
      assert.deepEqual(
        [...names].filter((name) => layer(name) === "alias").sort(),
        [...contract.aliases[theme]].sort(),
      );
    },
  );

  test(theme + " 토큰은 원시 → 의미 → 컴포넌트 방향으로만 참조한다", () => {
    const allowed = {
      ref: [],
      sys: ["ref", "sys"],
      comp: ["ref", "sys", "comp"],
      alias: ["ref", "sys"],
    };
    for (const rule of rules)
      for (const ref of refs(rule.value)) {
        assert.ok(names.has(ref), rule.name + "이 없는 " + ref + "를 참조");
        assert.ok(
          allowed[layer(rule.name)].includes(layer(ref)),
          rule.name + " → " + ref,
        );
      }
  });

  test(theme + " 토큰은 라이트·다크 모두 값으로 풀린다", () => {
    for (const mode of ["light", "dark"]) {
      const map = scope(rules, mode);
      for (const name of [...sys, ...comp, ...contract.aliases[theme]]) {
        const value = resolve(map, name);
        assert.ok(value, mode + " " + name + " 값 없음");
        assert.doesNotMatch(value, /<--/, mode + " " + name + " = " + value);
      }
    }
  });

  // :root에서만 계산된 값은 하위의 .dark 영역에 라이트 값으로 상속된다.
  test(
    theme + " 토큰은 일부 영역의 .dark에서도 다크 값으로 다시 계산된다",
    () => {
      const covers = (rule) =>
        rule.selectors.includes(".dark") || rule.media?.includes("prefers-");
      const varies = new Set(
        rules
          .filter(
            (r) =>
              r.selectors.includes(".dark") && !r.selectors.includes(":root"),
          )
          .map((r) => r.name),
      );
      let grew = true;
      while (grew) {
        grew = false;
        for (const rule of rules)
          if (
            !varies.has(rule.name) &&
            refs(rule.value).some((r) => varies.has(r))
          ) {
            varies.add(rule.name);
            grew = true;
          }
      }
      const stale = rules.filter(
        (rule) =>
          !covers(rule) &&
          refs(rule.value).some((ref) => varies.has(ref)) &&
          !rules.some((other) => other.name === rule.name && covers(other)),
      );
      assert.deepEqual(
        stale.map((rule) => rule.name),
        [],
      );
      for (const rule of rules)
        if (layer(rule.name) === "comp")
          assert.ok(covers(rule), rule.name + "는 :root, .dark에 둔다");
    },
  );
}

test("NemoDrop 기존 키의 이름과 값을 유지한다", async () => {
  const before = parse(await read("tests/fixtures/v1-nemodrop-tokens.css"));
  const after = parse(await read("src/themes/nemodrop/tokens.css"));
  for (const mode of ["light", "dark"]) {
    const old = scope(before, mode);
    const now = scope(after, mode);
    for (const name of old.keys())
      assert.equal(now.get(name), old.get(name), mode + " " + name);
  }
  const media = (rules, name) =>
    rules
      .filter((r) => r.name === name && r.media)
      .map((r) => r.media + " " + r.value);
  assert.deepEqual(
    media(after, "--comp-panel-padding"),
    media(before, "--comp-panel-padding"),
  );
  assert.deepEqual(
    media(after, "--sys-motion-fast"),
    media(before, "--sys-motion-fast"),
  );
});

test("ImageGen 기존 변수는 같은 색과 반경으로 풀린다", async () => {
  const before = parse(await read("tests/fixtures/v1-imagen-tokens.css"));
  const after = parse(await read("src/themes/imagen/tokens.css"));
  for (const mode of ["light", "dark"]) {
    const old = scope(before, mode);
    const now = scope(after, mode);
    for (const name of contract.aliases.imagen)
      assert.equal(resolve(now, name), resolve(old, name), mode + " " + name);
  }
});

// 공통 스타일은 src/components/ui/appearance-base.ts에 있고 테마는 예외만 덧붙인다.
// 그래서 소스가 아니라 테마가 실제로 내보내는 클래스 문자열을 검사한다.
const appearances = Object.fromEntries(
  await Promise.all(
    contract.themes.map(async (theme) => [theme, await load(theme)]),
  ),
);
const sources = [
  "src/components/ui/appearance-base.ts",
  ...new Set(contract.themes.map(appearancePath)),
];

test("각 테마 appearance는 핵심 규격을 --comp-*로 읽고 크기를 하드코딩하지 않는다", () => {
  const required = [
    "--comp-control-h-md",
    "--comp-control-radius",
    "--comp-button-font-weight",
    "--comp-button-font-size-md",
    "--comp-button-px-md",
    "--comp-button-primary-bg",
    "--comp-field-h",
    "--comp-field-radius",
    "--comp-field-font-size",
    "--comp-textarea-py",
    "--comp-panel-radius",
    "--comp-panel-padding",
    "--comp-card-gap",
    "--comp-card-shadow",
    "--comp-dialog-scrim",
    "--comp-dialog-radius",
    "--comp-dialog-padding",
    "--comp-dialog-title-font-size",
    "--comp-badge-radius",
    "--comp-badge-px",
    "--comp-badge-primary-bg",
    "--comp-tabs-radius",
    "--comp-tabs-indicator-bg",
    "--comp-tabs-indicator-duration",
  ];
  for (const theme of contract.themes) {
    const { badges, button, buttons, slots, same, tabsLists } =
      appearances[theme];
    assert.ok(same, theme + " appearance의 variants가 내보낸 것과 같음");
    const all = [
      ...Object.values(buttons),
      ...Object.values(badges),
      ...Object.values(tabsLists),
      ...Object.values(slots),
    ].join(" ");
    for (const name of required)
      assert.ok(all.includes(name), theme + " " + name);
    for (const [name] of all.matchAll(/--comp-[\w-]+/g))
      assert.ok(comp.includes(name), theme + "의 " + name + "은 계약에 없음");
    for (const size of sizes)
      for (const name of button("default", size))
        assert.doesNotMatch(
          name,
          /^(?:h|px|size|rounded|text)-(?:\d|xs\b|sm\b|base\b|lg\b|md\b|xl\b)/,
          theme + " 버튼 크기 " + size,
        );
  }
});

// 모든 테마는 같은 variant·size와 슬롯을 내보낸다. 타입 검사(parity)와 같은 내용을 값으로도 본다.
test("모든 테마는 같은 variant·size·슬롯을 내보낸다", () => {
  const [first, ...rest] = contract.themes.map((theme) => appearances[theme]);
  assert.equal(
    Object.keys(first.buttons).length,
    variants.length * sizes.length,
  );
  for (const other of rest) {
    assert.deepEqual(Object.keys(other.buttons), Object.keys(first.buttons));
    assert.deepEqual(Object.keys(other.slots), Object.keys(first.slots));
    assert.deepEqual(Object.keys(other.badges), badgeVariantNames);
    assert.deepEqual(
      Object.keys(other.tabsLists),
      Object.keys(first.tabsLists),
    );
  }
  for (const theme of contract.themes)
    for (const [name, value] of Object.entries({
      ...appearances[theme].buttons,
      ...appearances[theme].badges,
      ...appearances[theme].tabsLists,
      ...appearances[theme].slots,
    }))
      assert.doesNotMatch(value, /undefined|null|\s{2}/, theme + " " + name);
});

// 앱의 기본 tailwind-merge가 같은 문자열 안의 토큰 클래스를 서로 지우지 않아야 한다.
// 예: ring-offset-(length:--x)와 ring-offset-(--y)는 기본 설정에서 하나가 사라진다.
test("appearance의 각 클래스 묶음은 기본 tailwind-merge를 거쳐도 그대로 남는다", async () => {
  const { twMerge } = await import("tailwind-merge");
  const lost = (group) => {
    const after = new Set(twMerge(group).split(" "));
    return group.split(/\s+/).filter((name) => name && !after.has(name));
  };
  assert.equal(
    twMerge(
      "focus-visible:ring-offset-[length:var(--comp-focus-ring-offset)] focus-visible:ring-offset-(--comp-focus-ring-offset-color)",
    ).split(" ").length,
    2,
  );
  // 소스의 문자열 하나하나
  for (const path of sources)
    for (const [, group] of (await read(path)).matchAll(
      /"([^"\n]*--(?:comp|sys)-[^"\n]*)"/g,
    ))
      assert.deepEqual(lost(group), [], path + ": " + group);
  // 공통과 테마 예외를 합친 결과. 버튼은 size가 base를 덮는 것(xs의 모서리·간격, 링크 여백)만 허용한다.
  for (const theme of contract.themes) {
    const { badges, buttons, slots, tabsLists } = appearances[theme];
    for (const [name, value] of Object.entries({ ...slots, ...tabsLists }))
      assert.deepEqual(lost(value), [], theme + " " + name);
    // 배지는 variant가 base의 테두리 색과 포커스 링 색을 덮는 것만 허용한다.
    for (const [name, value] of Object.entries(badges))
      for (const dropped of lost(value))
        assert.match(
          dropped,
          /^(?:border-transparent|focus-visible:ring-\(--sys-color-ring\)\/50)$/,
          theme + " 배지 " + name,
        );
    for (const [name, value] of Object.entries(buttons))
      for (const dropped of lost(value)) {
        // 인라인 링크는 크기와 무관하게 h-auto를 쓴다.
        if (name === "link/field" && dropped === "h-(--comp-field-h)") {
          assert.match(twMerge(value), /\bh-auto\b/);
          continue;
        }
        assert.match(
          dropped,
          /^(?:gap-2|rounded-\(--comp-control-radius\)|\[&_svg:not\(\[class\*='size-'\]\)\]:size-\(--comp-button-icon-size\)|h-\(--comp-control-h-\w+\)|px-\(--comp-button-px-\w+\)|has-\[>svg\]:px-\(--comp-button-icon-px-\w+\)|focus-visible:ring-\(--comp-focus-ring-color\))$/,
          theme + " " + name,
        );
      }
  }
});

// NemoDrop·JukeRoom의 포커스 링은 간격(2px)과 간격 색을 함께 가진다.
test("포커스 링의 간격과 색은 버튼 결과에 함께 남는다", async () => {
  const { twMerge } = await import("tailwind-merge");
  for (const theme of contract.themes)
    for (const variant of variants) {
      const merged = twMerge(appearances[theme].button(variant).join(" "));
      for (const name of [
        "focus-visible:ring-(length:--comp-focus-ring-width)",
        "focus-visible:ring-offset-[length:var(--comp-focus-ring-offset)]",
        "focus-visible:ring-offset-(--comp-focus-ring-offset-color)",
      ])
        assert.ok(merged.split(" ").includes(name), theme + " " + variant);
    }
});

// NemoDrop·JukeRoom의 링크 버튼은 size가 정한 높이와 좌우 여백(아이콘 포함)을 없앤다.
// ImageGen의 링크 버튼은 기존대로 size의 여백을 유지한다.
test("링크 버튼의 높이와 아이콘 여백은 테마별 기존 동작을 유지한다", async () => {
  const { twMerge } = await import("tailwind-merge");
  for (const theme of contract.themes)
    for (const size of ["default", "xs", "sm", "lg"]) {
      const merged = twMerge(
        appearances[theme].button("link", size).join(" "),
      ).split(" ");
      const padded = merged.filter((name) =>
        /^(?:h|px|has-\[>svg\]:px)-\(--comp-/.test(name),
      );
      if (theme === "imagen") assert.equal(padded.length, 3, size);
      else {
        assert.deepEqual(padded, [], theme + " " + size);
        for (const name of ["h-auto", "px-0", "has-[>svg]:px-0"])
          assert.ok(merged.includes(name), theme + " " + size + " " + name);
      }
    }
});

// ImageGen 기존 동작: 입력은 호출부 bg-*가 포커스 중에도 유지되고, 다크 배경·버튼 hover는
// dark: 유틸리티라 호출부의 bg-*·hover:bg-*보다 우선한다. 다른 테마에는 적용하지 않는다.
test("ImageGen 입력·버튼은 호출부 배경과 다크 우선순위를 기존대로 유지한다", async () => {
  const { twMerge } = await import("tailwind-merge");
  const { button, slots } = appearances.imagen;

  for (const field of [slots.fieldClassName, slots.input, slots.textarea]) {
    assert.doesNotMatch(field, /focus-visible:bg-|hover:border-/);
    for (const caller of ["bg-background", "bg-card", "bg-muted/60"]) {
      const merged = twMerge(field, caller).split(" ");
      assert.ok(merged.includes(caller), caller);
      assert.ok(merged.includes("dark:bg-(--comp-field-bg)"), caller);
      assert.ok(!merged.includes("bg-(--comp-field-bg)"), caller);
    }
  }
  for (const theme of ["nemodrop", "jukeroom"]) {
    const { slots, buttons } = appearances[theme];
    assert.match(slots.input, /focus-visible:bg-\(--comp-field-bg-focus\)/);
    assert.match(slots.input, /hover:border-\(--comp-field-border-hover\)/);
    assert.doesNotMatch(
      [...Object.values(slots), ...Object.values(buttons)].join(" "),
      /(?:^|\s)dark:/,
      theme,
    );
  }
  const ghost = twMerge(button("ghost").join(" "), "hover:bg-muted").split(" ");
  assert.ok(ghost.includes("dark:hover:bg-(--comp-button-ghost-bg-hover)"));
  const outline = twMerge(
    button("outline").join(" "),
    "bg-card hover:bg-muted",
  ).split(" ");
  assert.ok(outline.includes("dark:bg-(--comp-button-outline-bg)"));
  assert.ok(outline.includes("dark:hover:bg-(--comp-button-outline-bg-hover)"));
  assert.ok(button().includes("py-(--comp-button-py)"));
  assert.match(
    await read("src/themes/imagen/tokens.css"),
    /--comp-button-py:\s*0\.5rem/,
  );
});

// ImageGen 기존 outline은 hover에서 링 색을 다시 정하지 않았다. 호출부가 기본 링 색을
// 바꾸면(좋아요 버튼의 ring-like/30 등) hover 중에도 그 색이 유지되어야 한다.
test("ImageGen outline은 호출부가 바꾼 링 색을 hover에서 덮지 않는다", async () => {
  const { twMerge } = await import("tailwind-merge");
  const classes = appearances.imagen.button("outline");

  assert.ok(classes.includes("ring-(--comp-button-outline-border)"));
  assert.ok(classes.includes("dark:ring-(--comp-button-outline-border)"));
  const merged = twMerge(classes.join(" "), "ring-like/30").split(" ");
  assert.ok(merged.includes("ring-like/30"));
  assert.deepEqual(
    merged.filter((name) => /^hover:ring-/.test(name)),
    [],
  );
  for (const theme of ["nemodrop", "jukeroom"])
    assert.ok(
      appearances[theme]
        .button("outline")
        .includes("hover:ring-(--comp-button-outline-border-hover)"),
      theme,
    );
});

// 호출부가 한 클래스로 덮어쓰던 것이 토큰 클래스로 바뀐 뒤에도 그대로 덮이는지 본다.
test("Dialog·Badge는 호출부 override가 기존처럼 통한다", async () => {
  const { twMerge } = await import("tailwind-merge");
  for (const theme of contract.themes) {
    const { badges, slots } = appearances[theme];
    const merged = (base, caller) => twMerge(base, caller).split(" ");
    const content = merged(slots.DialogContent, "bg-background p-0 max-w-2xl");
    for (const name of content)
      assert.doesNotMatch(name, /^(?:bg|p|max-w)-[(\[]/, theme + " " + name);
    assert.deepEqual(
      merged(slots.DialogTitle, "text-2xl").filter((name) =>
        /^(?:text-\(length|leading-)/.test(name),
      ),
      [],
      theme + " 제목 크기",
    );
    assert.ok(merged(slots.DialogDescription, "sr-only").includes("sr-only"));
    const badge = merged(badges.outline, "text-xs text-muted-foreground");
    assert.ok(!badge.includes("text-(length:--sys-text-caption)"), theme);
    assert.ok(!badge.includes("leading-(--sys-text-caption-leading)"), theme);
    const filled = merged(badges.default, "border-transparent bg-primary-soft");
    assert.ok(!filled.includes("bg-(--comp-badge-primary-bg)"), theme);
  }
  // ImageGen은 호출부가 max-w-*만 바꿔도 넓은 화면의 폭까지 바뀐다.
  assert.doesNotMatch(appearances.imagen.slots.DialogContent, /sm:max-w-/);
  for (const theme of ["nemodrop", "jukeroom"])
    assert.match(appearances[theme].slots.DialogContent, /sm:max-w-lg/);
});

// 선택 표시는 SlidingIndicator의 기본 모양을 Tabs 토큰으로 덮어 그린다. 덮이지 않으면 두 값이 함께 남는다.
test("Tabs는 선택 표시를 토큰으로 덮고 호출부 override가 기존처럼 통한다", async () => {
  const { twMerge } = await import("tailwind-merge");
  const indicator = (await read("src/components/ui/sliding-indicator.tsx"))
    .match(
      /"pointer-events-none invisible[^"]*"|"group-data-\[indicator\][^"]*"|"ease-\[[^"]*"/g,
    )
    .map((text) => text.slice(1, -1))
    .join(" ");
  assert.match(indicator, /rounded-md bg-card shadow-sm/);
  for (const theme of contract.themes) {
    const { slots, tabsLists } = appearances[theme];
    const merged = (base, caller) => twMerge(base, caller).split(" ");
    const drawn = merged(indicator, slots.TabsIndicator);
    for (const name of [
      "rounded-md",
      "bg-card",
      "data-[disabled]:opacity-50",
      "ease-[cubic-bezier(0.32,0.72,0,1)]",
      "motion-safe:group-data-[indicator]/segment:duration-300",
    ])
      assert.ok(!drawn.includes(name), theme + " 선택 표시에 " + name);
    for (const name of slots.TabsIndicator.split(" "))
      assert.ok(drawn.includes(name), theme + " 선택 표시 " + name);
    // 프로필의 넓은 목록, 관리자의 가로 스크롤 목록
    const list = merged(
      tabsLists["TabsList:default"],
      "mb-8 h-11 w-full max-w-md justify-start",
    );
    for (const name of list)
      assert.doesNotMatch(
        name,
        /^(?:h-10|h-\(|w-fit|justify-center)$/,
        theme + " " + name,
      );
    assert.deepEqual(
      merged(slots.TabsTrigger, "text-base").filter((name) =>
        /^(?:text-\(length|leading-)/.test(name),
      ),
      [],
      theme + " 탭 글자 크기",
    );
    assert.ok(merged(slots.TabsContent, "mt-6 flex").includes("flex"), theme);
  }
});

// oklch(L C h) → WCAG 상대 휘도. 토큰 원시 값은 모두 oklch로 적는다.
function luminance(value) {
  const [L, C, h] = /^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)$/
    .exec(value)
    .slice(1)
    .map(Number);
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((x) => {
    const c = Math.min(1, Math.max(0, x));
    return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
  });
  const lin = rgb.map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

for (const theme of ["jukeroom", "nemonote"]) test(theme + " 입력 placeholder는 기본·포커스 배경에서 4.5:1 이상이다", async () => {
  const rules = parse(await read("src/themes/" + theme + "/tokens.css"));
  for (const mode of ["light", "dark"]) {
    const map = scope(rules, mode);
    const fg = luminance(resolve(map, "--comp-field-placeholder"));
    for (const bg of ["--comp-field-bg", "--comp-field-bg-focus"]) {
      const back = luminance(resolve(map, bg));
      const ratio = (Math.max(fg, back) + 0.05) / (Math.min(fg, back) + 0.05);
      assert.ok(ratio >= 4.5, mode + " " + bg + " " + ratio.toFixed(2));
    }
  }
});

for (const theme of ["jukeroom", "nemonote"]) test(theme + " 기본 버튼과 강조 글자는 두 모드에서 4.5:1 이상이다", async () => {
  const rules = parse(await read("src/themes/" + theme + "/tokens.css"));
  for (const mode of ["light", "dark"]) {
    const map = scope(rules, mode);
    for (const [foreground, background] of [
      ["--comp-button-primary-fg", "--comp-button-primary-bg"],
      ["--comp-button-primary-fg", "--comp-button-primary-bg-hover"],
      ["--sys-color-primary", "--sys-color-background"],
      ["--sys-color-primary", "--sys-color-card"],
    ]) {
      const fg = luminance(resolve(map, foreground));
      const bg = luminance(resolve(map, background));
      const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
      assert.ok(ratio >= 4.5, mode + " " + background + " " + ratio.toFixed(2));
    }
  }
});

test("플로팅 버튼은 모든 테마의 기본·호버 상태에서 대비가 4.5:1 이상이다", async () => {
  for (const theme of contract.themes) {
    const rules = parse(await read("src/themes/" + theme + "/tokens.css"));
    for (const mode of ["light", "dark"]) {
      const map = scope(rules, mode);
      const fg = luminance(resolve(map, "--comp-button-primary-fg"));
      for (const name of ["--comp-button-floating-bg","--comp-button-floating-bg-hover"]) {
        const bg = luminance(resolve(map, name));
        const ratio = (Math.max(fg, bg)+0.05)/(Math.min(fg, bg)+0.05);
        assert.ok(ratio >= 4.5, theme+" "+mode+" "+name+" "+ratio.toFixed(2));
      }
    }
  }
});

test("전체 화면과 강조 카드에 Tailwind 기본 팔레트나 그림자 단계를 쓰지 않는다", async () => {
  assert.match(await read("src/components/ui/dialog.tsx"), /bg-\(--comp-dialog-fullscreen-bg\)/);
  assert.match(await read("src/components/ui/card.tsx"), /shadow-\(--sys-shadow-overlay\)/);
});
