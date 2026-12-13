import type { ModuleExport } from "storybook/internal/types";
import {
  Canvas,
  Controls,
  Description,
  Markdown,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs/blocks";

// 컴포넌트 Docs 공통 순서: 한 줄 설명 → 대표 예시 → 핵심 props → 사용 가이드 → 나머지 예시.
// 가이드는 stories/docs/*.md를 ?raw로 읽어 Storybook의 Markdown 블록으로 그린다.
export function guidePage(guide: string, { controls = true } = {}) {
  return function GuidePage() {
    return (
      <>
        <Title />
        <Description />
        <Primary />
        {controls && <Controls />}
        <Markdown>{guide}</Markdown>
        <Stories title="예시" includePrimary={false} />
      </>
    );
  };
}

// 가이드를 `<!-- @이름 -->` 줄로 나눈다. 절마다 설명 바로 아래에 해당 예시를 둘 때 쓴다.
function splitGuide(guide: string) {
  const sections: Record<string, string> = {};
  let name = "";
  for (const line of guide.split("\n")) {
    const marker = /^<!-- @([\w-]+) -->$/.exec(line.trim());
    if (marker) {
      name = marker[1];
      sections[name] = "";
    } else if (name) {
      sections[name] += `${line}\n`;
    }
  }
  return sections;
}

// 스토리마다 설명 → 예시(코드 보기 포함) 순서로 그리는 문서. 대표 컴포넌트가 없는 묶음(Examples)에 쓴다.
// order는 함수로 받는다: meta가 스토리 export보다 먼저 평가되므로 렌더할 때 읽는다.
export function sectionPage(
  guide: string,
  order: () => { section: string; story?: ModuleExport }[],
) {
  const sections = splitGuide(guide);
  return function SectionPage() {
    return (
      <>
        <Title />
        <Description />
        {order().map(({ section, story }) => (
          <div key={section}>
            <Markdown>{sections[section] ?? ""}</Markdown>
            {story && <Canvas of={story} />}
          </div>
        ))}
      </>
    );
  };
}
