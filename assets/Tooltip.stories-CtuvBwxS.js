import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-ka6Nl32m.js";import{Et as n,dt as r,o as i,s as a,t as o,ut as s}from"./src-DlWf0kEc.js";import{n as c,t as l}from"./page-DO3YIjaA.js";var u,d;function f(){return(f=e((()=>{r(),u=[[`path`,{d:`M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z`,key:`1qme2f`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]],d=s(`settings`,u)})))()}var p;function m(){return(m=e((()=>{p=`## 언제 쓰나요\r
\r
아이콘만 있는 버튼의 이름이나 짧은 보충 설명을 보여 줄 때 브라우저 기본 \`title\` 대신 씁니다. **손가락으로는 뜨지 않으므로** 꼭 알아야 할 내용은 화면에 직접 적습니다. **NemoDrop, JukeRoom, 네모 노트에 동기화**되며 ImageGen은 앱의 툴팁을 그대로 씁니다.\r
\r
## 기본 사용\r
\r
앱 전체를 \`TooltipProvider\`로 한 번 감쌉니다.\r
\r
\`\`\`tsx\r
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";\r
\r
<TooltipProvider>\r
  <App />\r
</TooltipProvider>;\r
\r
<Tooltip label="설정">\r
  <Button type="button" variant="ghost" size="icon" aria-label="설정">\r
    <SettingsIcon />\r
  </Button>\r
</Tooltip>;\r
\`\`\`\r
\r
메뉴의 trigger나 \`DialogClose asChild\` 안에 넣어도 됩니다. 받은 속성을 버튼에 넘깁니다.\r
\r
## 핵심 props\r
\r
| prop       | 기본값   | 의미                                                              |\r
| ---------- | -------- | ----------------------------------------------------------------- |\r
| \`label\`    | —        | 보여 줄 글                                                        |\r
| \`describe\` | \`false\`  | 버튼 이름에 없는 내용이면 켭니다. \`aria-describedby\`로 연결합니다. |\r
| \`side\`     | \`bottom\` | 뜨는 쪽. 자리가 없으면 반대쪽에 뜹니다.                           |\r
\r
## 접근성\r
\r
- 아이콘 버튼에는 \`aria-label\`도 적습니다. 툴팁은 버튼 이름을 대신하지 않습니다.\r
- 키보드로 포커스를 옮기면 바로 뜨고 **Esc**로 닫습니다. 마우스로 메뉴나 대화상자를 닫아 포커스가 돌아온 때에는 뜨지 않습니다.\r
- 비활성 버튼에는 뜨지 않습니다. 비활성인 이유는 근처에 글로 적습니다.\r
`})))()}var h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{f(),o(),c(),m(),h=t(),g=(0,h.jsx)(n,{type:`button`,variant:`ghost`,size:`icon`,"aria-label":`설정`,children:(0,h.jsx)(d,{})}),_=async({canvasElement:e})=>e.querySelector(`button`)?.focus(),v={title:`Tooltip`,component:i,tags:[`autodocs`],decorators:[e=>(0,h.jsx)(a,{children:(0,h.jsx)(e,{})})],parameters:{layout:`centered`,docs:{page:l(p),description:{component:`아이콘 버튼의 이름이나 짧은 보충 설명을 마우스와 키보드로 보여 줍니다. NemoDrop, JukeRoom, 네모 노트에 있습니다.`}}},args:{label:`설정`,children:g},argTypes:{label:{description:`보여 줄 글`,control:`text`},describe:{description:`버튼 이름에 없는 내용일 때 화면 낭독기에도 전달`,table:{defaultValue:{summary:`false`}},control:`boolean`},side:{description:`뜨는 쪽. 자리가 없으면 반대쪽에 뜬다`,table:{defaultValue:{summary:`bottom`}},control:`select`,options:[`top`,`right`,`bottom`,`left`]},children:{description:`Button 하나`,control:!1}}},y={name:`기본`},b={name:`아이콘 버튼 이름`,play:_},x={name:`긴 보충 설명`,args:{label:`연결되면 자동으로 전송합니다. 이 기기에 보관 중: 변경 3개`,describe:!0,children:(0,h.jsx)(n,{type:`button`,variant:`outline`,children:`전송 대기 3`})},play:_},S=[`Default`,`Open`,`Description`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "기본"
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "아이콘 버튼 이름",
  play: open
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "긴 보충 설명",
  args: {
    label: "연결되면 자동으로 전송합니다. 이 기기에 보관 중: 변경 3개",
    describe: true,
    children: <Button type="button" variant="outline">\r
        전송 대기 3\r
      </Button>
  },
  play: open
}`,...x.parameters?.docs?.source}}}})))()}C();export{y as Default,x as Description,b as Open,S as __namedExportsOrder,v as default};