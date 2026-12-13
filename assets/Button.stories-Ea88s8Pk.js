import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-r-Vbz8n7.js";import{mt as n,t as r}from"./src-DtyxtnC3.js";import{n as i,t as a}from"./page-BUOSMNSk.js";import{n as o,t as s,u as c}from"./Examples-B26J3nZ-.js";var l;function u(){return(u=e((()=>{l='## 언제 쓰나요\r\n\r\n누르면 그 자리에서 동작이 실행되는 곳에 씁니다. 저장, 제출, 삭제, 대화상자 열기 같은 동작입니다.\r\n\r\n| 상황                                                  | 쓸 것                                  |\r\n| ----------------------------------------------------- | -------------------------------------- |\r\n| 화면의 주 동작 하나                                   | `Button` (`variant="default"`)         |\r\n| 취소·닫기·보조 동작                                   | `variant="outline"` 또는 `"secondary"` |\r\n| 툴바처럼 테두리 없이 가볍게                           | `variant="ghost"`                      |\r\n| 되돌리기 어려운 삭제                                  | `variant="destructive"`                |\r\n| 다른 페이지로 이동                                    | `asChild`로 `<a>`나 `Link`를 감쌈      |\r\n| 서버 요청 중 표시가 필요한 제출                       | `LoadingButton`                        |\r\n| 썸네일·업로드 영역처럼 모양이 정해지지 않은 클릭 영역 | `PlainButton`                          |\r\n\r\n세 서비스(ImageGen, NemoDrop, JukeRoom)에 모두 동기화됩니다. 앱에서는 `@/components/ui/button`에서 가져옵니다.\r\n\r\nJukeRoom의 기본 버튼은 밝은 배경에서 짙은 오렌지와 흰 글자, 어두운 배경에서 밝은 오렌지와 차콜 글자를 씁니다. 재생처럼 주요 동작에는 기본 버튼을, 보조 동작에는 outline을 선택하세요.\r\n\r\n## 기본 사용\r\n\r\n```tsx\r\nimport { Button } from "@/components/ui/button";\r\n\r\n<Button onClick={save}>저장</Button>\r\n<Button type="button" variant="outline" onClick={close}>\r\n  취소\r\n</Button>\r\n```\r\n\r\n`Button`은 `type`을 따로 정하지 않습니다. 폼 안에 둔 버튼은 HTML 기본값인 `submit`이 되므로, 제출 버튼이 아니면 `type="button"`을 적어 주세요.\r\n\r\n## 핵심 props\r\n\r\n| prop         | 기본값      | 값과 의미                                                                                                                                                                        |\r\n| ------------ | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\r\n| `variant`    | `"default"` | `default` 주 동작 · `secondary` 보조 · `outline` 테두리 · `ghost` 배경 없음 · `soft` 약한 강조(선택됨) · `destructive` 위험 · `link` 글자 링크 · `overlay` 사진·어두운 스크림 위 |\r\n| `size`       | `"default"` | 글자 버튼 `xs` `sm` `default` `lg`, 아이콘만 있는 정사각형 `icon-xs` `icon-sm` `icon` `icon-lg`                                                                                  |\r\n| `asChild`    | `false`     | `true`이면 버튼 대신 자식 요소에 스타일과 props를 넘깁니다. 링크에 씁니다.                                                                                                       |\r\n| 그 밖의 속성 | —           | `type`, `disabled`, `onClick`, `aria-*` 등 `<button>` 속성을 그대로 전달합니다.                                                                                                  |\r\n\r\n높이·글자 크기·모서리는 테마의 `--comp-control-*`, `--comp-button-*` 토큰이 정합니다. 서비스마다 크기가 달라 보이는 것은 의도한 차이입니다.\r\n\r\n## 아이콘과 링크\r\n\r\n```tsx\r\n// 아이콘만 있는 버튼은 동작 이름을 aria-label로 붙입니다.\r\n<Button size="icon" variant="ghost" aria-label="곡 추가">\r\n  <Plus aria-hidden />\r\n</Button>\r\n\r\n// 글자와 아이콘을 함께 쓰면 svg 크기와 간격은 자동으로 맞춰집니다.\r\n<Button>\r\n  <Plus aria-hidden /> 곡 추가\r\n</Button>\r\n\r\n// 이동은 링크로 렌더합니다. Next.js라면 <Link>를 감싸면 됩니다.\r\n<Button asChild variant="outline">\r\n  <a href="/help">도움말</a>\r\n</Button>\r\n```\r\n\r\n## 상태와 접근성\r\n\r\n- **비활성**: `disabled`를 주면 누를 수 없고 키보드 포커스도 받지 않습니다. 왜 누를 수 없는지 옆에 글로 알려 주세요.\r\n- **요청 중**: `Button`에는 로딩 상태가 없습니다. `LoadingButton`의 `loading`을 쓰면 너비와 이름을 유지한 채 중복 제출을 막습니다.\r\n- **포커스**: 키보드로 이동하면 테마의 포커스 링(`--comp-focus-ring-*`)이 보입니다. `outline-none` 같은 클래스로 지우지 마세요.\r\n- **overlay**: 글자가 흰색이므로 사진이나 어두운 배경 위에서만 씁니다. 일반 면에서는 `ghost`를 씁니다.\r\n- **link**: 모양만 링크입니다. 실제 이동이면 `asChild`로 `<a>`를 렌더해야 새 탭 열기와 주소 복사가 됩니다.\r\n'})))()}var d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{r(),c(),i(),u(),d=t(),f={title:`Button`,tags:[`autodocs`],component:n,parameters:{docs:{page:a(l),description:{component:"누르면 바로 동작이 실행되는 기본 버튼입니다. 모양은 `variant`, 높이와 여백은 `size`로 고릅니다."}}},argTypes:{children:{description:"버튼 문구. 아이콘만 쓰면 `aria-label`을 함께 줍니다."},variant:{description:`모양과 강조 정도`,table:{defaultValue:{summary:`"default"`}},control:`select`,options:[`default`,`secondary`,`soft`,`ghost`,`outline`,`link`,`destructive`,`overlay`]},size:{description:"높이·여백. `icon-*`은 아이콘만 있는 정사각형",table:{defaultValue:{summary:`"default"`}},control:`select`,options:[`xs`,`sm`,`default`,`lg`,`icon-xs`,`icon-sm`,`icon`,`icon-lg`]},asChild:{description:"자식 요소(`<a>`, `Link`)를 버튼 모양으로 렌더",table:{defaultValue:{summary:`false`}},control:!1},disabled:{description:`누를 수 없고 포커스도 받지 않음`}}},p={name:`기본`,args:{children:`저장`,size:`default`,variant:`default`,disabled:!1}},m={name:`종류와 크기`,render:()=>(0,d.jsx)(`section`,{children:(0,d.jsx)(o,{})})},h={name:`모든 변형과 크기`,render:()=>(0,d.jsx)(`section`,{children:(0,d.jsx)(s,{})})},g={args:{children:`저장`,disabled:!0}},_={render:()=>(0,d.jsx)(n,{asChild:!0,variant:`link`,children:(0,d.jsx)(`a`,{href:`#example`,children:`도움말`})})},v={args:{size:`icon`,"aria-label":`추가`,children:`+`}},y=[`Default`,`States`,`Matrix`,`Disabled`,`Link`,`Icon`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "기본",
  args: {
    children: "저장",
    size: "default",
    variant: "default",
    disabled: false
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "종류와 크기",
  render: () => <section>\r
      <Buttons />\r
    </section>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "모든 변형과 크기",
  render: () => <section>\r
      <ButtonMatrix />\r
    </section>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: "저장",
    disabled: true
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Button asChild variant="link">\r
      <a href="#example">도움말</a>\r
    </Button>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    size: "icon",
    "aria-label": "추가",
    children: "+"
  }
}`,...v.parameters?.docs?.source}}}})))()}b();export{p as Default,g as Disabled,v as Icon,_ as Link,h as Matrix,m as States,y as __namedExportsOrder,f as default};