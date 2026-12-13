import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-DGZUsLn-.js";import{nt as n,t as r}from"./src-B5jVqefd.js";import{n as i,t as a}from"./page-BX0GpVdH.js";import{i as o,r as s,u as c}from"./Examples-CoS2ldTh.js";var l;function u(){return(u=e((()=>{l=`## 언제 쓰나요\r
\r
관련된 정보와 동작을 한 덩어리로 묶을 때 씁니다. 세 서비스에 모두 동기화되며 \`@/components/ui/card\`에서 가져옵니다. 페이지 전체를 감싸거나 카드 안에 카드를 겹치는 용도로는 쓰지 않습니다.\r
\r
## 구성\r
\r
| 슬롯                            | 역할                                                                                   |\r
| ------------------------------- | -------------------------------------------------------------------------------------- |\r
| \`Card\`                          | 바깥 면. 배경·테두리·그림자·모서리와 슬롯 사이 간격(\`--comp-card-*\`, \`--comp-panel-*\`) |\r
| \`CardHeader\`                    | 제목 영역. \`CardAction\`이 있으면 오른쪽 위에 배치합니다.                               |\r
| \`CardTitle\` / \`CardDescription\` | 제목과 보조 설명                                                                       |\r
| \`CardAction\`                    | 머리글 오른쪽의 작은 동작(아이콘 버튼 등)                                              |\r
| \`CardContent\`                   | 본문                                                                                   |\r
| \`CardFooter\`                    | 아래쪽 동작 줄                                                                         |\r
\r
모든 슬롯은 \`<div>\`이고 \`className\`과 나머지 \`<div>\` 속성을 그대로 받습니다. 좌우 여백은 각 슬롯이 \`--comp-panel-padding\`으로 맞추므로, 슬롯 없이 \`Card\`에 바로 내용을 넣으면 좌우 여백이 없습니다.\r
\r
## 기본 사용\r
\r
\`\`\`tsx\r
import { Plus } from "lucide-react";\r
import { Button } from "@/components/ui/button";\r
import {\r
  Card,\r
  CardAction,\r
  CardContent,\r
  CardDescription,\r
  CardFooter,\r
  CardHeader,\r
  CardTitle,\r
} from "@/components/ui/card";\r
\r
<Card>\r
  <CardHeader>\r
    <CardTitle>\r
      <h2>재생 목록</h2>\r
    </CardTitle>\r
    <CardDescription>신청곡 4곡</CardDescription>\r
    <CardAction>\r
      <Button size="icon-sm" variant="ghost" aria-label="곡 추가">\r
        <Plus aria-hidden />\r
      </Button>\r
    </CardAction>\r
  </CardHeader>\r
  <CardContent>…</CardContent>\r
  <CardFooter className="gap-2">\r
    <Button size="sm">저장</Button>\r
    <Button size="sm" variant="outline" type="button">\r
      취소\r
    </Button>\r
  </CardFooter>\r
</Card>;\r
\`\`\`\r
\r
## 접근성\r
\r
- \`CardTitle\`은 \`<div>\`라 제목으로 읽히지 않습니다. 페이지 구조상 제목이면 위 예처럼 알맞은 단계의 \`<h2>\`·\`<h3>\`를 안에 둡니다.\r
- 카드 전체를 링크로 만들 때는 제목 안에 링크 하나를 두고, 카드 안의 다른 버튼과 겹치지 않게 합니다.\r
- 일부 영역에만 \`className="dark"\`를 붙이면 그 안의 카드가 다크 토큰으로 바뀝니다(「부분 다크 영역」 예시).\r
`})))()}var d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),c(),i(),u(),d=t(),f={title:`Card`,tags:[`autodocs`],component:n,parameters:{docs:{page:a(l),description:{component:`관련된 정보와 동작을 한 덩어리로 묶는 면입니다. 머리글·본문·바닥 슬롯을 조합하고, 좌우 여백은 각 슬롯이 맞춥니다.`}}},argTypes:{children:{description:"슬롯(`CardHeader`, `CardContent`, `CardFooter` 등)",control:`text`},className:{description:`너비 등 배치만 덧붙입니다. 면의 색·모서리·그림자는 토큰이 정합니다.`,control:`text`}}},p={name:`기본`,args:{children:`카드 내용`}},m={name:`입력 폼`,render:()=>(0,d.jsx)(`section`,{children:(0,d.jsx)(o,{})})},h={name:`구성 요소`,render:()=>(0,d.jsx)(`section`,{children:(0,d.jsx)(s,{})})},g={name:`부분 다크 영역`,render:()=>(0,d.jsxs)(`section`,{className:`columns`,children:[(0,d.jsx)(s,{}),(0,d.jsx)(`div`,{className:`dark nested-dark`,children:(0,d.jsx)(s,{})})]})},_=[`Default`,`States`,`Anatomy`,`NestedDark`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "기본",
  args: {
    children: "카드 내용"
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "입력 폼",
  render: () => <section>\r
      <ExampleCard />\r
    </section>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "구성 요소",
  render: () => <section>\r
      <CardAnatomy />\r
    </section>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "부분 다크 영역",
  render: () => <section className="columns">\r
      <CardAnatomy />\r
      <div className="dark nested-dark">\r
        <CardAnatomy />\r
      </div>\r
    </section>
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as Anatomy,p as Default,g as NestedDark,m as States,_ as __namedExportsOrder,f as default};