import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-ka6Nl32m.js";import{Et as n,St as r,t as i}from"./src-DlWf0kEc.js";import{n as a,t as o}from"./page-DO3YIjaA.js";import{a as s,o as c,u as l}from"./Examples-DNy7iXkK.js";var u;function d(){return(d=e((()=>{u='## 언제 쓰나요\r\n\r\n한 줄 텍스트를 입력받을 때 씁니다. 여러 줄이면 `Textarea`, 정해진 목록에서 고르면 `Select`(ImageGen)를 씁니다. 세 서비스에 모두 동기화되며 `@/components/ui/input`에서 가져옵니다.\r\n\r\n`Input`은 `<input>` 하나만 그립니다. 라벨과 오류 문구는 포함하지 않으므로 아래처럼 직접 연결합니다.\r\n\r\nJukeRoom에서는 한 줄 입력창과 버튼이 같은 캡슐형 모서리를 사용합니다. 여러 줄을 입력하는 `Textarea`는 12px 반경을 유지합니다.\r\n\r\n## 라벨 연결\r\n\r\n```tsx\r\nimport { Input } from "@/components/ui/input";\r\n\r\n<label htmlFor="room-name">방 이름</label>\r\n<Input id="room-name" name="roomName" placeholder="예: 금요일 밤 플레이리스트" />\r\n```\r\n\r\nImageGen에서는 `@/components/ui/label`의 `Label`을 같은 방식(`htmlFor`)으로 쓸 수 있습니다. 라벨을 화면에 둘 수 없을 때만 `aria-label`을 씁니다. `placeholder`는 라벨을 대신하지 않습니다.\r\n\r\n## 오류 표시\r\n\r\n```tsx\r\nconst invalid = name.trim().length < 2;\r\n\r\n<label htmlFor="display-name">표시 이름</label>\r\n<Input\r\n  id="display-name"\r\n  value={name}\r\n  onChange={(event) => setName(event.target.value)}\r\n  aria-invalid={invalid}\r\n  aria-describedby="display-name-error"\r\n/>\r\n{invalid && <p id="display-name-error">두 글자 이상 입력하세요.</p>}\r\n```\r\n\r\n- `aria-invalid`가 참이면 테마의 오류 테두리와 링이 그려집니다. 오류 색은 이 속성으로만 바뀝니다.\r\n- 오류일 때 라벨은 기본색을 유지합니다. 빨간색은 테두리와 오류 문구에만 씁니다.\r\n- 오류 문구는 `aria-describedby`로 입력칸과 연결해야 스크린 리더가 함께 읽습니다. 색만으로 오류를 알리지 마세요.\r\n- 제출할 때 한꺼번에 알려야 하면 문구에 `role="alert"`를 줄 수 있습니다. 입력 중 매번 읽히지 않게 주의합니다.\r\n\r\n## props\r\n\r\n`<input>`의 모든 속성을 그대로 전달합니다. 자주 쓰는 것만 정리했습니다.\r\n\r\n| prop           | 의미                                                                          |\r\n| -------------- | ----------------------------------------------------------------------------- |\r\n| `type`         | 기본은 브라우저 기본값(`text`). `email`, `password`, `search` 등              |\r\n| `disabled`     | 수정·포커스 불가, 흐리게 표시. 값은 폼 제출에서 빠집니다.                     |\r\n| `readOnly`     | 포커스·복사는 되지만 수정 불가. 값은 제출됩니다.                              |\r\n| `aria-invalid` | 오류 모양을 켭니다.                                                           |\r\n| `className`    | 너비 등 배치만 덧붙입니다. 높이·글자 크기는 `--comp-field-*` 토큰이 정합니다. |\r\n\r\n입력칸과 같은 모양의 다른 요소가 필요하면 같은 파일에서 내보내는 `fieldClassName`을 `className`에 씁니다.\r\n'})))()}var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{i(),l(),a(),d(),f=t(),p={title:`Input`,tags:[`autodocs`],component:r,parameters:{docs:{page:o(u),description:{component:"한 줄 텍스트 입력칸입니다. `<input>` 하나만 그리므로 라벨과 오류 문구는 쓰는 쪽에서 연결합니다."}}},argTypes:{"aria-label":{description:"화면에 라벨을 둘 수 없을 때의 이름. 보통은 `<label htmlFor>`를 씁니다.",control:`text`},placeholder:{description:`입력 예시. 라벨을 대신하지 않습니다.`,control:`text`},type:{description:`입력 종류`,table:{defaultValue:{summary:`"text"`}},control:`select`,options:[`text`,`email`,`password`,`search`,`number`,`tel`,`url`]},disabled:{description:`수정·포커스 불가. 값은 폼 제출에서 빠집니다.`,control:`boolean`},readOnly:{description:`포커스·복사는 되지만 수정 불가. 값은 제출됩니다.`,control:`boolean`},"aria-invalid":{description:"참이면 오류 테두리와 링을 그립니다. 오류 문구는 `aria-describedby`로 연결합니다.",control:`boolean`}}},m={name:`기본`,args:{"aria-label":`이름`,placeholder:`이름`,disabled:!1,"aria-invalid":!1}},h={name:`검색 입력과 버튼`,render:()=>(0,f.jsxs)(`div`,{className:`flex w-full max-w-md items-center gap-2`,children:[(0,f.jsx)(r,{type:`search`,"aria-label":`검색어`,placeholder:`곡명 또는 아티스트`}),(0,f.jsx)(n,{type:`button`,variant:`solid`,size:`field`,children:`검색`})]})},g={name:`기본 · 오류 · 비활성`,render:()=>(0,f.jsx)(`section`,{children:(0,f.jsx)(c,{})})},_={name:`입력과 여러 줄 입력`,render:()=>(0,f.jsx)(`section`,{children:(0,f.jsx)(s,{})})},v={name:`읽기 전용`,args:{"aria-label":`이름`,defaultValue:`읽기 전용`,readOnly:!0}},y={name:`오류 문구 연결`,render:()=>(0,f.jsxs)(`label`,{children:[`표시 이름`,(0,f.jsx)(r,{defaultValue:`가`,"aria-invalid":!0,"aria-describedby":`message`}),(0,f.jsx)(`span`,{role:`alert`,id:`message`,children:`두 글자 이상 입력하세요.`})]})},b={name:`비활성`,args:{"aria-label":`이름`,placeholder:`사용할 수 없음`,disabled:!0}},x=[`Default`,`WithAction`,`States`,`Matrix`,`ReadOnly`,`Invalid`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "기본",
  args: {
    "aria-label": "이름",
    placeholder: "이름",
    disabled: false,
    "aria-invalid": false
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "검색 입력과 버튼",
  render: () => <div className="flex w-full max-w-md items-center gap-2">\r
      <Input type="search" aria-label="검색어" placeholder="곡명 또는 아티스트" />\r
      <Button type="button" variant="solid" size="field">\r
        검색\r
      </Button>\r
    </div>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "기본 · 오류 · 비활성",
  render: () => <section>\r
      <Fields />\r
    </section>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "입력과 여러 줄 입력",
  render: () => <section>\r
      <FieldMatrix />\r
    </section>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "읽기 전용",
  args: {
    "aria-label": "이름",
    defaultValue: "읽기 전용",
    readOnly: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "오류 문구 연결",
  render: () => <label>\r
      표시 이름\r
      <Input defaultValue="가" aria-invalid aria-describedby="message" />\r
      <span role="alert" id="message">\r
        두 글자 이상 입력하세요.\r
      </span>\r
    </label>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "비활성",
  args: {
    "aria-label": "이름",
    placeholder: "사용할 수 없음",
    disabled: true
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{m as Default,b as Disabled,y as Invalid,_ as Matrix,v as ReadOnly,g as States,h as WithAction,x as __namedExportsOrder,p as default};