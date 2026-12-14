import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,t as n}from"./src-CYDNgiow.js";import{n as r,t as i}from"./page-oMjDEspd.js";var a;function o(){return(o=e((()=>{a='## 언제 쓰나요\r\n\r\n처음 데이터를 불러오는 동안 콘텐츠 자리를 같은 크기로 잡아 두어 화면이 튀지 않게 할 때 씁니다. 버튼의 요청 중 상태는 `LoadingButton`, 표의 로딩은 `DataTable`의 `isLoading`을 씁니다. **ImageGen에만 동기화**되며 `@/components/ui/skeleton`에서 가져옵니다.\r\n\r\n`Skeleton`은 크기가 없는 `<div>`입니다. 높이·너비·모양은 `className`으로 정합니다.\r\n\r\n## 기본 사용\r\n\r\n```tsx\r\nimport { Skeleton } from "@/components/ui/skeleton";\r\n\r\n<ul aria-busy={loading} aria-label="신청곡">\r\n  {loading\r\n    ? Array.from({ length: 3 }, (_, index) => (\r\n        <li key={index} className="flex items-center gap-3" aria-hidden>\r\n          <Skeleton className="size-10 rounded-full" />\r\n          <Skeleton className="h-4 w-48" />\r\n        </li>\r\n      ))\r\n    : tracks.map((track) => <li key={track.id}>{track.title}</li>)}\r\n</ul>;\r\n```\r\n\r\n## 주의할 점\r\n\r\n- 자리 표시일 뿐이므로 `aria-hidden`을 주고, 감싸는 영역에 `aria-busy`를 둡니다. 필요하면 「불러오는 중」 문구를 `role="status"`로 함께 둡니다.\r\n- 실제 콘텐츠와 비슷한 크기·개수로 그립니다. 너무 많이 그리면 로딩이 끝날 때 화면이 크게 줄어듭니다.\r\n- 반짝임은 앱 CSS의 `@keyframes shimmer`를 씁니다. 새 앱에 옮길 때는 이 키프레임도 함께 정의합니다(ImageGen은 `app/globals.css`에 있습니다).\r\n'})))()}var s,c,l,u;function d(){return(d=e((()=>{n(),r(),o(),s={title:`Skeleton`,component:t,tags:[`autodocs`],parameters:{layout:`centered`,docs:{page:i(a),description:{component:"처음 불러오는 콘텐츠의 자리를 같은 크기로 잡아 둡니다. 크기와 모양은 `className`으로 정합니다. ImageGen에만 있습니다."}}},argTypes:{className:{description:"높이·너비·모서리. 예: `h-4 w-48`, `size-10 rounded-full`",control:`text`},"aria-hidden":{description:"자리 표시는 읽지 않도록 숨깁니다. 감싸는 영역에 `aria-busy`를 둡니다.",control:`boolean`}}},c={name:`기본`,args:{className:`h-5 w-48`,"aria-hidden":!0}},l={name:`원형`,args:{className:`size-12 rounded-full`,"aria-hidden":!0}},u=[`Default`,`Circle`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "기본",
  args: {
    className: "h-5 w-48",
    "aria-hidden": true
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "원형",
  args: {
    className: "size-12 rounded-full",
    "aria-hidden": true
  }
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Circle,c as Default,u as __namedExportsOrder,s as default};