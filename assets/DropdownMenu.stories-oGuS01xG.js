import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-ka6Nl32m.js";import{A as n,Et as r,F as i,I as a,M as o,N as s,P as c,dt as l,j as u,k as d,t as f,ut as p}from"./src-DlWf0kEc.js";import{n as m,t as h}from"./page-DO3YIjaA.js";var g,_;function v(){return(v=e((()=>{l(),g=[[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}],[`circle`,{cx:`19`,cy:`12`,r:`1`,key:`1wjl8i`}],[`circle`,{cx:`5`,cy:`12`,r:`1`,key:`1pcz8c`}]],_=p(`ellipsis`,g)})))()}var y,b;function x(){return(x=e((()=>{l(),y=[[`path`,{d:`M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1`,key:`fm4g5t`}],[`path`,{d:`M2 13h10`,key:`pgb2dq`}],[`path`,{d:`m9 16 3-3-3-3`,key:`6m91ic`}]],b=p(`folder-input`,y)})))()}var S,C;function w(){return(w=e((()=>{l(),S=[[`path`,{d:`m5 8 6 6`,key:`1wu5hv`}],[`path`,{d:`m4 14 6-6 2-3`,key:`1k1g8d`}],[`path`,{d:`M2 5h12`,key:`or177f`}],[`path`,{d:`M7 2h1`,key:`1t2jsx`}],[`path`,{d:`m22 22-5-10-5 10`,key:`don7ne`}],[`path`,{d:`M14 18h6`,key:`1m8k6r`}]],C=p(`languages`,S)})))()}var T,E;function D(){return(D=e((()=>{l(),T=[[`path`,{d:`M12 17v5`,key:`bb1du9`}],[`path`,{d:`M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z`,key:`1nkz8b`}]],E=p(`pin`,T)})))()}var O,k;function A(){return(A=e((()=>{l(),O=[[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6`,key:`4alrt4`}],[`path`,{d:`M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2`,key:`v07s0e`}],[`line`,{x1:`10`,x2:`10`,y1:`11`,y2:`17`,key:`1uufr5`}],[`line`,{x1:`14`,x2:`14`,y1:`11`,y2:`17`,key:`xtxkd`}]],k=p(`trash-2`,O)})))()}var j;function M(){return(M=e((()=>{j=`## 언제 쓰나요\r
\r
\`...\` 버튼처럼 한 대상에 할 수 있는 동작을 모아 둘 때 씁니다. 값을 고르는 입력에는 Select를 씁니다. 헤더의 언어 선택처럼 고르는 즉시 적용되는 설정은 라디오 항목으로 만듭니다. **ImageGen과 네모 노트에 동기화**됩니다.\r
\r
## 기본 사용\r
\r
\`\`\`tsx\r
import {\r
  DropdownMenu,\r
  DropdownMenuContent,\r
  DropdownMenuItem,\r
  DropdownMenuSeparator,\r
  DropdownMenuTrigger,\r
} from "@/components/ui/dropdown-menu";\r
\r
<DropdownMenu>\r
  <DropdownMenuTrigger asChild>\r
    <Button type="button" variant="ghost" size="icon" aria-label="노트 메뉴">\r
      <MoreHorizontalIcon />\r
    </Button>\r
  </DropdownMenuTrigger>\r
  <DropdownMenuContent>\r
    <DropdownMenuItem onSelect={pin}>맨 위에 고정</DropdownMenuItem>\r
    <DropdownMenuSeparator />\r
    <DropdownMenuItem variant="destructive" onSelect={trash}>\r
      휴지통으로 옮기기\r
    </DropdownMenuItem>\r
  </DropdownMenuContent>\r
</DropdownMenu>;\r
\`\`\`\r
\r
## 하나만 고르는 항목\r
\r
고른 항목 앞에 체크가 뜹니다. \`DropdownMenuLabel\`은 묶음과 자동으로 이어지지 않으므로, 스크린 리더가 읽을 묶음 이름은 \`DropdownMenuRadioGroup\`에 \`aria-label\`로 적습니다. 이미 고른 항목을 다시 눌러도 \`onValueChange\`가 불리므로, 같은 값이면 호출부에서 건너뜁니다.\r
\r
\`\`\`tsx\r
<DropdownMenuContent>\r
  <DropdownMenuLabel>언어</DropdownMenuLabel>\r
  <DropdownMenuRadioGroup\r
    aria-label="언어"\r
    value={locale}\r
    onValueChange={changeLocale}\r
  >\r
    <DropdownMenuRadioItem value="ko">한국어</DropdownMenuRadioItem>\r
    <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>\r
  </DropdownMenuRadioGroup>\r
</DropdownMenuContent>\r
\`\`\`\r
\r
## 핵심 props\r
\r
| 컴포넌트              | prop       | 기본값    | 의미                                         |\r
| --------------------- | ---------- | --------- | -------------------------------------------- |\r
| \`DropdownMenuContent\` | \`align\`    | \`end\`     | 버튼의 어느 쪽 끝에 맞출지                   |\r
| \`DropdownMenuItem\`    | \`variant\`  | \`default\` | 지우기처럼 위험한 동작은 \`destructive\`       |\r
| \`DropdownMenuItem\`    | \`onSelect\` | —         | 누르거나 **Enter**로 골랐을 때 실행할 동작   |\r
\r
## 움직임\r
\r
버튼 쪽에서 \`--sys-motion-fast\` 동안 펼쳐지고 접힙니다. 기기의 동작 줄이기 설정을 켜면 바로 뜨고 바로 사라집니다. \`onCloseAutoFocus\`는 접히는 움직임이 끝난 뒤에 불립니다.\r
\r
## 접근성\r
\r
- 아이콘만 있는 버튼에는 \`aria-label\`을 적습니다.\r
- 방향키로 옮기고 **Esc**로 닫습니다. 닫으면 포커스가 버튼으로 돌아옵니다.\r
`})))()}var N,P,F,I,L,R,z;function B(){return(B=e((()=>{x(),w(),v(),D(),A(),f(),m(),M(),N=t(),P={title:`DropdownMenu`,component:d,tags:[`autodocs`],parameters:{layout:`centered`,docs:{page:h(j),description:{component:`버튼을 누르면 뜨는 짧은 동작 목록입니다. ImageGen과 네모 노트에 있습니다.`}}},argTypes:{defaultOpen:{description:`처음부터 열어 둔다`,control:!1}},render:e=>(0,N.jsxs)(d,{...e,children:[(0,N.jsx)(a,{asChild:!0,children:(0,N.jsx)(r,{type:`button`,variant:`ghost`,size:`icon`,"aria-label":`노트 메뉴`,children:(0,N.jsx)(_,{})})}),(0,N.jsxs)(n,{children:[(0,N.jsxs)(u,{children:[(0,N.jsx)(E,{}),`맨 위에 고정`]}),(0,N.jsxs)(u,{disabled:!0,children:[(0,N.jsx)(b,{}),`폴더로 옮기기`]}),(0,N.jsx)(i,{}),(0,N.jsxs)(u,{variant:`destructive`,children:[(0,N.jsx)(k,{}),`휴지통으로 옮기기`]})]})]})},F={name:`기본`},I={name:`열린 모습`,tags:[`!autodocs`],args:{defaultOpen:!0,modal:!1}},L={...I,name:`위험 항목 강조`,play:async({canvasElement:e})=>e.ownerDocument.querySelector(`[data-variant=destructive]`)?.focus()},R={...I,name:`하나만 고르는 항목`,render:e=>(0,N.jsxs)(d,{...e,children:[(0,N.jsx)(a,{asChild:!0,children:(0,N.jsx)(r,{type:`button`,variant:`ghost`,size:`icon`,"aria-label":`언어`,children:(0,N.jsx)(C,{})})}),(0,N.jsxs)(n,{children:[(0,N.jsx)(o,{children:`언어`}),(0,N.jsxs)(s,{"aria-label":`언어`,value:`ko`,children:[(0,N.jsx)(c,{value:`ko`,children:`한국어`}),(0,N.jsx)(c,{value:`en`,children:`English`})]})]})]})},z=[`Default`,`Open`,`Highlighted`,`RadioOpen`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "기본"
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "열린 모습",
  tags: ["!autodocs"],
  args: {
    defaultOpen: true,
    modal: false
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...Open,
  name: "위험 항목 강조",
  play: async ({
    canvasElement
  }) => canvasElement.ownerDocument.querySelector<HTMLElement>("[data-variant=destructive]")?.focus()
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...Open,
  name: "하나만 고르는 항목",
  render: args => <DropdownMenu {...args}>\r
      <DropdownMenuTrigger asChild>\r
        <Button type="button" variant="ghost" size="icon" aria-label="언어">\r
          <LanguagesIcon />\r
        </Button>\r
      </DropdownMenuTrigger>\r
      <DropdownMenuContent>\r
        <DropdownMenuLabel>언어</DropdownMenuLabel>\r
        <DropdownMenuRadioGroup aria-label="언어" value="ko">\r
          <DropdownMenuRadioItem value="ko">한국어</DropdownMenuRadioItem>\r
          <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>\r
        </DropdownMenuRadioGroup>\r
      </DropdownMenuContent>\r
    </DropdownMenu>
}`,...R.parameters?.docs?.source}}}})))()}B();export{F as Default,L as Highlighted,I as Open,R as RadioOpen,z as __namedExportsOrder,P as default};