import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,t as n}from"./src-B5jVqefd.js";import{n as r,t as i}from"./page-BX0GpVdH.js";var a;function o(){return(o=e((()=>{a=`## 언제 쓰나요\r
\r
누른 뒤 서버 응답을 기다리는 동작(저장, 제출, 결제 요청 등)에 씁니다. **ImageGen에만 동기화**되며 \`@/components/ui/loading-button\`에서 가져옵니다.\r
\r
\`loading\`이 참이면 다음이 자동으로 적용됩니다.\r
\r
- \`disabled\`가 되어 다시 누를 수 없습니다(중복 제출 방지).\r
- \`aria-busy="true"\`가 붙고, 문구는 그대로 둔 채 투명하게 가리고 회전 아이콘을 겹쳐 그립니다. 그래서 버튼 너비와 접근 가능한 이름이 바뀌지 않습니다.\r
\r
## 기본 사용\r
\r
\`\`\`tsx\r
import { LoadingButton } from "@/components/ui/loading-button";\r
\r
const [saving, setSaving] = useState(false);\r
\r
async function save() {\r
  setSaving(true);\r
  try {\r
    await saveSettings();\r
  } finally {\r
    setSaving(false);\r
  }\r
}\r
\r
<LoadingButton loading={saving} onClick={save}>\r
  저장\r
</LoadingButton>;\r
\`\`\`\r
\r
폼 제출 버튼으로 쓸 때는 \`type="submit"\`을 직접 줍니다. \`LoadingButton\`의 \`type\` 기본값은 \`"button"\`입니다.\r
\r
## 핵심 props\r
\r
| prop                 | 기본값          | 의미                                                           |\r
| -------------------- | --------------- | -------------------------------------------------------------- |\r
| \`loading\`            | 필수            | 요청 중 여부                                                   |\r
| \`type\`               | \`"button"\`      | 폼 제출이면 \`"submit"\`                                         |\r
| \`disabled\`           | —               | \`loading\`과 별개로 비활성. 둘 중 하나라도 참이면 비활성입니다. |\r
| \`variant\`, \`size\` 등 | \`Button\`과 같음 | \`asChild\`만 받지 않습니다.                                     |\r
\r
## 주의할 점\r
\r
- 결과(성공·실패)는 버튼이 알려 주지 않습니다. 완료 메시지나 오류 문구를 따로 보여 주고, 필요하면 \`role="status"\`로 읽히게 합니다.\r
- 로딩 중에는 버튼이 비활성이라 키보드 포커스가 버튼에서 빠질 수 있습니다. 완료 후 다음 동작으로 포커스를 옮길지 정해 두세요.\r
`})))()}var s,c,l,u;function d(){return(d=e((()=>{n(),r(),o(),s={title:`LoadingButton`,component:t,tags:[`autodocs`],parameters:{layout:`centered`,docs:{page:i(a),description:{component:"서버 응답을 기다리는 동작의 버튼입니다. 요청 중에는 비활성·`aria-busy`가 되고, 너비와 접근 가능한 이름은 그대로 유지합니다. ImageGen에만 있습니다."}}},argTypes:{loading:{description:`요청 중 여부 (필수)`,type:{name:`boolean`,required:!0},control:`boolean`},children:{description:`버튼 문구`,control:`text`},type:{description:'폼 제출 버튼이면 `"submit"`',table:{defaultValue:{summary:`"button"`}},control:`select`,options:[`button`,`submit`,`reset`]},variant:{description:`Button과 같은 모양 변형`,table:{defaultValue:{summary:`"default"`}},control:`select`,options:[`default`,`secondary`,`soft`,`ghost`,`outline`,`link`,`destructive`,`overlay`]},size:{description:`Button과 같은 크기`,table:{defaultValue:{summary:`"default"`}},control:`select`,options:[`xs`,`sm`,`default`,`lg`]},disabled:{description:"`loading`과 별개인 비활성. 둘 중 하나라도 참이면 비활성",control:`boolean`}}},c={name:`기본`,args:{loading:!1,children:`저장`}},l={name:`요청 중`,args:{loading:!0,children:`저장`}},u=[`Default`,`Pending`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "기본",
  args: {
    loading: false,
    children: "저장"
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "요청 중",
  args: {
    loading: true,
    children: "저장"
  }
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as Default,l as Pending,u as __namedExportsOrder,s as default};