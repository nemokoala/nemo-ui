import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{et as t,t as n}from"./src-CYDNgiow.js";import{n as r,t as i}from"./page-oMjDEspd.js";var a;function o(){return(o=e((()=>{a='## 언제 쓰나요\r\n\r\n상태나 분류를 짧은 낱말로 붙일 때 씁니다. 누르는 요소가 아니므로 동작이 필요하면 `Button`을 씁니다. 세 서비스에 모두 동기화되며 `@/components/ui/badge`에서 가져옵니다. variant 이름은 같고 채움 방식은 테마가 정합니다. ImageGen·JukeRoom의 `default`·`destructive`는 진한 채움, NemoDrop은 연한 채움입니다.\r\n\r\n| variant            | 쓰는 곳                              |\r\n| ------------------ | ------------------------------------ |\r\n| `default` (기본값) | 신규, 추천처럼 눈에 띄어야 하는 표시 |\r\n| `secondary`        | 덜 중요한 분류                       |\r\n| `outline`          | 진행 중, 검토 중 같은 중립 상태      |\r\n| `neutral`          | 만료 시각, 개수 같은 부가 정보       |\r\n| `destructive`      | 실패, 오류                           |\r\n\r\n## 기본 사용\r\n\r\n```tsx\r\nimport { Badge } from "@/components/ui/badge";\r\n\r\n<Badge>신규</Badge>\r\n<Badge variant="outline">검토 중</Badge>\r\n<Badge variant="destructive">실패</Badge>\r\n```\r\n\r\n`asChild`(기본값 `false`)를 주면 자식 요소에 모양을 넘깁니다. `<a>`로 렌더하면 hover 색이 함께 적용됩니다.\r\n\r\n## 접근성\r\n\r\n- 색만으로 상태를 구분하지 말고 낱말을 함께 씁니다. 「빨간 배지」가 아니라 「실패」라고 읽혀야 합니다.\r\n- 숫자만 있는 배지(예: `3`)는 주변 문맥이 없으면 의미가 없습니다. `aria-label="읽지 않은 알림 3개"`처럼 이름을 붙입니다.\r\n- 글자가 길어지면 줄바꿈하지 않고 늘어납니다. 짧게 씁니다.\r\n'})))()}var s,c,l,u,d;function f(){return(f=e((()=>{n(),r(),o(),s={title:`Badge`,component:t,tags:[`autodocs`],parameters:{layout:`centered`,docs:{page:i(a),description:{component:`분류나 상태를 짧은 낱말로 표시합니다. 누르는 요소가 아니며, 색과 함께 상태 이름을 씁니다. 세 서비스에 모두 있고 채움 방식은 테마가 정합니다.`}}},argTypes:{children:{description:`상태·분류 낱말`,control:`text`},variant:{description:`강조 정도`,table:{defaultValue:{summary:`"default"`}},control:`select`,options:[`default`,`secondary`,`outline`,`neutral`,`soft`,`destructive`]},asChild:{description:"자식 요소(`<a>` 등)에 모양을 넘깁니다.",table:{defaultValue:{summary:`false`}},control:!1}}},c={name:`기본`,args:{children:`신규`}},l={name:`중립 상태`,args:{variant:`outline`,children:`처리 중`}},u={name:`오류`,args:{variant:`destructive`,children:`실패`}},d=[`Default`,`Outline`,`Error`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "기본",
  args: {
    children: "신규"
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "중립 상태",
  args: {
    variant: "outline",
    children: "처리 중"
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "오류",
  args: {
    variant: "destructive",
    children: "실패"
  }
}`,...u.parameters?.docs?.source}}}})))()}f();export{c as Default,u as Error,l as Outline,d as __namedExportsOrder,s as default};