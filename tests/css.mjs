// 토큰 파일 검사용 최소 CSS 파서. 주석, @media 중첩, 선택자 목록, 사용자 정의 속성만 다룬다.
export function parse(css) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const rules = [];
  let i = 0;
  function block(media) {
    while (i < text.length) {
      const open = text.indexOf("{", i);
      const close = text.indexOf("}", i);
      if (close !== -1 && (open === -1 || close < open)) {
        i = close + 1;
        return;
      }
      if (open === -1) return;
      const head = text.slice(i, open).trim();
      i = open + 1;
      if (head.startsWith("@")) {
        block(head);
        continue;
      }
      const end = text.indexOf("}", i);
      const body = text.slice(i, end);
      i = end + 1;
      const selectors = head.split(",").map((s) => s.trim());
      for (const match of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);?/g))
        rules.push({
          media,
          selectors,
          name: match[1],
          value: match[2].replace(/\s+/g, " ").trim(),
        });
    }
  }
  block(null);
  return rules;
}

export const refs = (value) =>
  [...value.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1]);

// 모드별로 문서 순서대로 선언을 적용한다. 미디어 쿼리는 기본 화면에서 제외한다.
export function scope(rules, mode) {
  const map = new Map();
  for (const rule of rules) {
    if (rule.media) continue;
    if (rule.selectors.includes(":root")) map.set(rule.name, rule.value);
  }
  if (mode === "dark")
    for (const rule of rules) {
      if (rule.media) continue;
      if (rule.selectors.includes(".dark")) map.set(rule.name, rule.value);
    }
  return map;
}

export function resolve(map, name, seen = new Set()) {
  if (seen.has(name)) throw Error("순환 참조 " + name);
  const value = map.get(name);
  if (value === undefined) return undefined;
  return value.replace(
    /var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)/g,
    (_, ref, fallback) =>
      resolve(map, ref, new Set([...seen, name])) ??
      fallback ??
      "<" + ref + ">",
  );
}
