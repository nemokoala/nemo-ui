import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-r-Vbz8n7.js";import{d as n,t as r,w as i}from"./src-DtyxtnC3.js";import{n as a,t as o}from"./page-BUOSMNSk.js";var s;function c(){return(c=e((()=>{s='## 언제 쓰나요\r\n\r\n누르는 즉시 적용되는 켜기·끄기 설정에 씁니다. 저장 버튼을 눌러야 반영되는 선택이라면 `Checkbox`가 맞습니다. **ImageGen에만 동기화**되며 `@/components/ui/switch`에서 가져옵니다.\r\n\r\n## 기본 사용\r\n\r\n```tsx\r\nimport { Label } from "@/components/ui/label";\r\nimport { Switch } from "@/components/ui/switch";\r\n\r\n<div className="flex items-center gap-2">\r\n  <Switch id="autoplay" checked={autoplay} onCheckedChange={setAutoplay} />\r\n  <Label htmlFor="autoplay">자동 재생</Label>\r\n</div>;\r\n```\r\n\r\nRadix Switch를 감싼 컴포넌트로, `role="switch"`인 `<button>`이 그려집니다. 켜짐·꺼짐은 `aria-checked`로 전달되므로 라벨 문구는 상태에 따라 바꾸지 않습니다(「자동 재생 켜기」/「끄기」로 바꾸지 않음).\r\n\r\n## 핵심 props\r\n\r\n| prop                          | 기본값  | 의미                                                                 |\r\n| ----------------------------- | ------- | -------------------------------------------------------------------- |\r\n| `checked`                     | —       | 제어 모드의 값(`boolean`)                                            |\r\n| `defaultChecked`              | —       | 비제어 모드의 처음 값                                                |\r\n| `onCheckedChange`             | —       | `(checked: boolean) => void`                                         |\r\n| `disabled`                    | `false` | 바꿀 수 없고 포커스도 받지 않습니다. 이유를 근처에 글로 알려 주세요. |\r\n| `name` / `value` / `required` | —       | 폼 제출용. `value` 기본값은 `"on"`입니다.                            |\r\n\r\n## 접근성\r\n\r\n- 라벨은 `htmlFor`로 연결합니다. 라벨을 눌러도 전환됩니다.\r\n- 키보드: Tab으로 이동하고 **Space**(또는 Enter)로 전환합니다.\r\n- 서버 요청이 실패하면 상태를 되돌리고 실패를 글로 알려 줍니다. 낙관적으로 먼저 바꾸는 경우 특히 주의합니다.\r\n'})))()}var l,u,d,f,p,m,h;function g(){return(g=e((()=>{r(),a(),c(),l=t(),u={title:`Switch`,component:n,tags:[`autodocs`],parameters:{layout:`centered`,docs:{page:o(s),description:{component:`누르는 즉시 적용되는 켜기·끄기 설정에 씁니다. 상태가 바뀌어도 이름은 그대로 둡니다. ImageGen에만 있습니다.`}}},argTypes:{checked:{description:`제어 모드의 값`,control:`boolean`},defaultChecked:{description:`비제어 모드의 처음 값`,control:`boolean`},onCheckedChange:{description:"`(checked: boolean) => void`",control:!1},disabled:{description:`바꿀 수 없고 포커스도 받지 않음`,table:{defaultValue:{summary:`false`}},control:`boolean`},name:{description:`폼 제출 이름`,control:`text`},"aria-label":{description:"라벨을 화면에 둘 수 없을 때의 이름. 보통은 `Label htmlFor`",control:`text`}}},d={name:`기본`,args:{"aria-label":`알림`}},f={name:`켜짐`,args:{"aria-label":`알림`,defaultChecked:!0}},p={name:`비활성`,args:{"aria-label":`알림`,disabled:!0}},m={name:`라벨 연결`,render:()=>(0,l.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,l.jsx)(n,{id:`autoplay`,defaultChecked:!0}),(0,l.jsx)(i,{htmlFor:`autoplay`,children:`자동 재생`})]})},h=[`Default`,`On`,`Disabled`,`WithLabel`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "기본",
  args: {
    "aria-label": "알림"
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "켜짐",
  args: {
    "aria-label": "알림",
    defaultChecked: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "비활성",
  args: {
    "aria-label": "알림",
    disabled: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "라벨 연결",
  render: () => <div className="flex items-center gap-2">\r
      <Switch id="autoplay" defaultChecked />\r
      <Label htmlFor="autoplay">자동 재생</Label>\r
    </div>
}`,...m.parameters?.docs?.source}}}})))()}g();export{d as Default,p as Disabled,f as On,m as WithLabel,h as __namedExportsOrder,u as default};