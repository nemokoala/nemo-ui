import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{P as t,n}from"./iframe-ka6Nl32m.js";import{B as r,C as i,D as a,Et as o,G as s,H as c,R as l,S as u,St as d,T as ee,U as te,V as ne,W as f,Y as p,Z as m,_ as h,a as g,ct as _,d as v,f as y,ft as b,g as x,i as S,l as C,m as w,mt as T,n as E,q as D,t as O,u as k,wt as A,y as j,z as M}from"./src-DlWf0kEc.js";import{n as N,r as P}from"./page-DO3YIjaA.js";var F;function I(){return(I=e((()=>{F='<!-- @intro -->\r\n\r\n## 이 문서에서 찾을 수 있는 것\r\n\r\n별도 스토리가 없는 컴포넌트의 사용법과 여러 컴포넌트를 함께 쓰는 예시입니다. `Dialog`, `Tabs`, `Toaster`는 세 서비스에 모두 동기화되고 나머지는 **ImageGen에만 동기화**됩니다. 세 서비스 공통은 `Button`, `Input`, `Textarea`, `Card`, `Badge`, `Dialog`, `Tabs`, `Toaster` 여덟 가지입니다.\r\n\r\n| 컴포넌트                                                                                                                        | 가져오는 곳                  | 이 문서의 절   |\r\n| ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | -------------- |\r\n| `Dialog` 외 `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | `@/components/ui/dialog`     | 대화상자       |\r\n| `Select` 외 `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator`      | `@/components/ui/select`     | 선택과 입력    |\r\n| `Label`                                                                                                                         | `@/components/ui/label`      | 선택과 입력    |\r\n| `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`                                                                                | `@/components/ui/tabs`       | 탭 전환        |\r\n| `DataTable`                                                                                                                     | `@/components/ui/data-table` | 표 정렬과 상태 |\r\n\r\n<!-- @dialog -->\r\n\r\n## 대화상자 — Dialog\r\n\r\n흐름을 잠시 멈추고 확인·입력을 받아야 할 때 씁니다. 열려 있는 동안 뒤 화면은 조작할 수 없고 포커스가 대화상자 안에만 머뭅니다. 바로 되돌릴 수 있는 동작이라면 대화상자 대신 그 자리에서 처리합니다.\r\n\r\n```tsx\r\nimport { Button } from "@/components/ui/button";\r\nimport {\r\n  Dialog,\r\n  DialogClose,\r\n  DialogContent,\r\n  DialogDescription,\r\n  DialogFooter,\r\n  DialogHeader,\r\n  DialogTitle,\r\n  DialogTrigger,\r\n} from "@/components/ui/dialog";\r\n\r\n<Dialog>\r\n  <DialogTrigger asChild>\r\n    <Button variant="destructive">방 삭제</Button>\r\n  </DialogTrigger>\r\n  <DialogContent>\r\n    <DialogHeader>\r\n      <DialogTitle>방을 삭제할까요?</DialogTitle>\r\n      <DialogDescription>신청곡과 기록이 모두 사라집니다.</DialogDescription>\r\n    </DialogHeader>\r\n    <DialogFooter>\r\n      <DialogClose asChild>\r\n        <Button variant="outline">취소</Button>\r\n      </DialogClose>\r\n      <Button variant="destructive" onClick={deleteRoom}>\r\n        삭제\r\n      </Button>\r\n    </DialogFooter>\r\n  </DialogContent>\r\n</Dialog>;\r\n```\r\n\r\n- `DialogTitle`은 꼭 넣습니다. 대화상자의 이름으로 읽힙니다. 설명이 없으면 `DialogContent`에 `aria-describedby={undefined}`를 줍니다.\r\n- `DialogContent`는 포털·배경 막·오른쪽 위 닫기 버튼을 함께 그립니다. 닫기 버튼의 스크린 리더 이름은 영어 `Close`로 고정되어 있습니다. 닫기 버튼을 직접 그리려면 `showCloseButton={false}`를 줍니다. `DialogFooter`에 `showCloseButton`을 주면 `Close` 버튼이 맨 뒤에 붙습니다.\r\n- 배경 막의 색, 모서리, 여백, 제목 글자는 테마의 `--comp-dialog-*`가 정합니다. 폭은 `DialogContent`의 `className`으로 바꿉니다. NemoDrop·JukeRoom은 넓은 화면의 최대 폭이 `sm:max-w-lg`라서 `sm:max-w-*`로 바꿉니다.\r\n- 키보드: Esc로 닫고, Tab은 대화상자 안에서만 돕니다.\r\n- **포커스 되돌리기**: `DialogTrigger`로 열면 닫힐 때 포커스가 트리거로 돌아옵니다. `open`/`onOpenChange`로 직접 열었다면 `DialogContent`의 `onCloseAutoFocus`에서 원래 버튼으로 포커스를 옮깁니다.\r\n- 열림 상태를 제어하려면 `Dialog`에 `open`과 `onOpenChange`를 줍니다. 저장 후 닫을 때는 `onOpenChange(false)`를 부릅니다.\r\n\r\n<!-- @options -->\r\n\r\n## 선택과 입력 — Select · Label · Checkbox · Switch\r\n\r\n`Select`는 정해진 목록에서 하나를 고를 때 씁니다. 항목이 두세 개뿐이면 `Tabs`나 라디오 형태가 더 빠를 수 있습니다. `Label`은 Radix Label로, 입력 요소와 `htmlFor`로 연결합니다.\r\n\r\n```tsx\r\nimport { Label } from "@/components/ui/label";\r\nimport {\r\n  Select,\r\n  SelectContent,\r\n  SelectItem,\r\n  SelectTrigger,\r\n  SelectValue,\r\n} from "@/components/ui/select";\r\n\r\n<div className="grid gap-2">\r\n  <Label htmlFor="language">언어</Label>\r\n  <Select name="language" value={language} onValueChange={setLanguage}>\r\n    <SelectTrigger id="language" className="w-48">\r\n      <SelectValue placeholder="언어 선택" />\r\n    </SelectTrigger>\r\n    <SelectContent>\r\n      <SelectItem value="ko">한국어</SelectItem>\r\n      <SelectItem value="en">English</SelectItem>\r\n      <SelectItem value="ja" disabled>\r\n        日本語 (준비 중)\r\n      </SelectItem>\r\n    </SelectContent>\r\n  </Select>\r\n</div>;\r\n```\r\n\r\n| 위치            | prop                                       | 기본값      | 의미                                                      |\r\n| --------------- | ------------------------------------------ | ----------- | --------------------------------------------------------- |\r\n| `Select`        | `value` / `defaultValue` / `onValueChange` | —           | 선택 값(문자열)                                           |\r\n| `Select`        | `name`, `required`, `disabled`             | —           | 폼 제출용. 폼 안에서는 숨은 `<select>`가 함께 그려집니다. |\r\n| `SelectTrigger` | `size`                                     | `"default"` | `"sm"`이면 한 단계 낮은 높이                              |\r\n| `SelectContent` | `position`                                 | `"popper"`  | 트리거 아래에 목록을 띄웁니다.                            |\r\n| `SelectItem`    | `value` (필수), `disabled`                 | —           | 빈 문자열 값은 쓸 수 없습니다.                            |\r\n\r\n- 라벨: `Label`의 `htmlFor`가 `SelectTrigger`의 `id`를 가리키게 합니다. 화면에 라벨을 둘 수 없으면 `SelectTrigger`에 `aria-label`을 줍니다.\r\n- 키보드: 트리거에서 Enter·Space·↓로 열고, ↑↓로 이동, Enter로 고르고, Esc로 닫습니다. 글자를 치면 그 글자로 시작하는 항목으로 이동합니다. 닫히면 포커스가 트리거로 돌아옵니다.\r\n- 오류: `SelectTrigger`에 `aria-invalid`와 `aria-describedby`를 줍니다. `Input`과 같은 방식입니다.\r\n- `Label`을 `Checkbox`·`Switch` 뒤에 두면 컨트롤이 비활성일 때 라벨도 함께 흐려집니다(`peer-disabled`). 라벨로 컨트롤을 감싸도(아래 예시처럼) 라벨을 누르면 전환됩니다.\r\n- `Checkbox`와 `Switch`의 차이는 각 문서를 봅니다. 저장해야 반영되는 선택은 `Checkbox`, 즉시 적용되는 설정은 `Switch`입니다.\r\n\r\n<!-- @tabs -->\r\n\r\n## 탭 전환 — Tabs\r\n\r\n같은 자리에서 보기를 바꿀 때 씁니다. 다른 페이지로 이동하는 메뉴라면 링크를 씁니다. 세 서비스에 모두 동기화됩니다. 선택 표시는 탭을 따라 움직이며, 속도와 모양은 테마의 `--comp-tabs-*`가 정합니다. 움직임 줄이기 설정을 존중합니다.\r\n\r\n```tsx\r\nimport { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";\r\n\r\n<Tabs value={view} onValueChange={setView}>\r\n  <TabsList aria-label="신청곡 보기">\r\n    <TabsTrigger value="all">전체</TabsTrigger>\r\n    <TabsTrigger value="mine">내 신청곡</TabsTrigger>\r\n  </TabsList>\r\n  <TabsContent value="all">…</TabsContent>\r\n  <TabsContent value="mine">…</TabsContent>\r\n</Tabs>;\r\n```\r\n\r\n- `Tabs`: `value`/`onValueChange`(제어) 또는 `defaultValue`(비제어). `TabsTrigger`와 `TabsContent`는 같은 `value`로 짝을 맞춥니다.\r\n- `TabsList`에는 탭 묶음의 이름을 `aria-label`로 줍니다. `variant`는 `"default"`(알약, 기본값)와 `"line"`(밑줄)입니다. 밑줄형은 탭 안의 2단계 선택에 씁니다.\r\n- `TabsTrigger`는 `TabsList` 바로 아래에 둡니다. 선택 표시가 직계 자식 중에서 선택된 탭을 찾습니다.\r\n- 키보드: Tab으로 선택된 탭에 들어가고, ←→로 탭을 옮기면 바로 선택됩니다. Home·End로 처음·끝 탭으로 갑니다. 다시 Tab을 누르면 패널로 이동합니다.\r\n- ImageGen·JukeRoom의 `TabsList`는 내용 너비(`w-fit`)입니다. 가로를 꽉 채우려면 `className="w-full"`을 줍니다. NemoDrop은 처음부터 가로를 채웁니다.\r\n- NemoDrop은 사용자가 탭을 바꾸면 새 내용이 이동 방향에서 들어옵니다. `Tabs`가 새 패널에 `data-motion`을 붙이고 테마 클래스가 움직임을 정합니다.\r\n\r\n<!-- @list -->\r\n\r\n## 표 정렬과 상태 — DataTable\r\n\r\n열 머리글로 정렬하고, 불러오는 중·빈 결과를 함께 처리하는 표입니다. 정렬이 필요 없으면 `Table`을 씁니다. 앱에 `@tanstack/react-table`이 있어야 합니다.\r\n\r\n```tsx\r\nimport type { ColumnDef } from "@tanstack/react-table";\r\nimport { DataTable } from "@/components/ui/data-table";\r\n\r\ntype Track = { title: string; plays: number };\r\n\r\nconst columns: ColumnDef<Track>[] = [\r\n  { accessorKey: "title", header: "제목" },\r\n  {\r\n    accessorKey: "plays",\r\n    header: "재생",\r\n    cell: ({ row }) => row.original.plays.toLocaleString("ko-KR"),\r\n  },\r\n];\r\n\r\n<DataTable\r\n  columns={columns}\r\n  data={tracks ?? []}\r\n  isLoading={tracks === undefined}\r\n/>;\r\n```\r\n\r\n| prop                          | 기본값    | 의미                                                                     |\r\n| ----------------------------- | --------- | ------------------------------------------------------------------------ |\r\n| `columns`                     | 필수      | TanStack `ColumnDef` 배열. 정렬을 끄려면 열에 `enableSorting: false`     |\r\n| `data`                        | 필수      | 행 데이터                                                                |\r\n| `sorting` / `onSortingChange` | 내부 상태 | 정렬 상태를 밖에서 제어할 때                                             |\r\n| `manualSorting`               | `false`   | 서버에서 정렬해 보낼 때 `true`. 표는 받은 순서대로 그립니다.             |\r\n| `isLoading`                   | `false`   | `data`가 비어 있을 때 「결과가 없습니다.」 대신 자리 표시 행을 그립니다. |\r\n| `loadingRows`                 | `5`       | 자리 표시 행 수                                                          |\r\n\r\n- 정렬할 수 있는 머리글은 버튼이라 키보드(Enter·Space)로 누를 수 있고, 정렬 중인 열에는 `aria-sort`가 붙습니다. 숫자 열은 첫 클릭에 내림차순입니다(TanStack 기본 동작).\r\n- 빈 결과 문구는 「결과가 없습니다.」로 고정입니다.\r\n- **오류 상태는 없습니다.** 아래 예시처럼 표 대신 `role="alert"` 문구와 다시 시도 버튼을 그립니다.\r\n- 표 바깥 테두리·배경(`rounded-xl border bg-card`)과 가로 스크롤은 `DataTable`이 그립니다.\r\n\r\n<!-- @actions -->\r\n\r\n## 버튼과 링크\r\n\r\n`Button`의 변형, 링크 모양 버튼(`asChild`), 모양 없는 클릭 영역(`PlainButton`), 요청 중 버튼(`LoadingButton`)을 한 줄에 모았습니다. 고르는 기준은 Button 문서의 「언제 쓰나요」를 봅니다.\r\n\r\n<!-- @status -->\r\n\r\n## 상태 표시\r\n\r\n`Badge`로 상태를 낱말로 붙이고, 처음 불러오는 자리는 `Skeleton`으로 잡아 둡니다. 자세한 내용은 Badge·Skeleton 문서를 봅니다.\r\n\r\n<!-- @toast -->\r\n\r\n## 토스트 — Toaster\r\n\r\n동작 결과를 잠깐 알릴 때 씁니다. 사용자가 반드시 읽고 답해야 하는 내용은 `Dialog`를 씁니다. `Toaster`는 앱에 한 번만 두고(보통 최상위 Provider), 알림은 `sonner`의 `toast`로 띄웁니다.\r\n\r\n```tsx\r\nimport { toast } from "sonner";\r\nimport { Toaster } from "@/components/ui/sonner";\r\n\r\n// 최상위에 한 번\r\n<Toaster position="top-center" richColors />;\r\n\r\n// 어디서든\r\ntoast.success("저장했습니다");\r\ntoast.error("올리지 못했습니다", { description: "파일이 너무 큽니다." });\r\n```\r\n\r\n- 색과 모서리는 테마의 `--comp-toast-*`가 정합니다. 성공·오류 색은 `richColors`를 줄 때만 쓰입니다.\r\n- 위치(`position`), 지속 시간(`duration`), 닫기 버튼(`closeButton`)은 `Toaster`의 props로 앱이 정합니다.\r\n- 라이트·다크는 `next-themes`의 현재 모드를 따릅니다.\r\n- 접근성: 토스트는 스크린 리더에 자동으로 읽힙니다. 몇 초 뒤 사라지므로 되돌리기 같은 중요한 동작을 토스트에만 두지 않습니다.\r\n\r\n<!-- @surfaces -->\r\n## 화면별 조합\r\n\r\n- 검색·비밀번호 입력은 Input의 adornment를 start 또는 end로 선택합니다. 읽기 전용 표시에는 disabled와 locked를 함께 주고, 선택창도 잠긴 경우 SelectTrigger에 locked를 줍니다. 촘촘한 입력은 compact로 표시합니다.\r\n- Textarea는 code(고정폭), embedded(입력 그룹 내부), muted(댓글 편집)를 지원합니다. Label은 caption 또는 regular, Badge는 soft를 선택할 수 있습니다.\r\n- Card는 flush(내부 여백 없음), media(이미지), error(오류), raised(강조)를 지원합니다.\r\n- DialogContent는 flush(자체 여백을 가진 내용), media(투명 미리보기), fullscreen(전체 화면)을 지원합니다. 내장 닫기 버튼을 끌 때는 키보드로 누를 수 있는 별도 닫기 동작을 제공합니다.\r\n'})))()}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{L=t(),S(),O(),N(),I(),R=n(),{expect:z,waitFor:B}=__STORYBOOK_MODULE_TEST__,V={title:`Examples`,tags:[`autodocs`],parameters:{layout:`centered`,docs:{page:P(F,()=>[{section:`intro`},{section:`dialog`,story:G},{section:`options`,story:K},{section:`tabs`,story:q},{section:`list`,story:X},{section:`actions`,story:H},{section:`status`,story:W},{section:`toast`,story:U},{section:`surfaces`,story:Z}]),description:{component:`여러 컴포넌트를 함께 쓰는 예시입니다. 따로 문서가 없는 Dialog, Select, Label, Tabs, DataTable의 사용법도 여기에 있습니다.`}}}},H={name:`버튼과 링크`,render:()=>(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,R.jsx)(o,{asChild:!0,children:(0,R.jsx)(`a`,{href:`#example`,children:`링크`})}),(0,R.jsx)(o,{variant:`secondary`,children:`보조 동작`}),(0,R.jsx)(o,{variant:`soft`,children:`선택`}),(0,R.jsx)(o,{variant:`destructive`,children:`삭제`}),(0,R.jsx)(m,{"aria-label":`닫기`,children:`×`}),(0,R.jsx)(ee,{loading:!0,children:`저장`})]})},U={name:`토스트`,render:(e,{globals:t})=>(0,R.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,R.jsx)(E,{theme:t.mode,position:`top-center`,richColors:!0}),(0,R.jsx)(o,{variant:`outline`,onClick:()=>g(`링크를 복사했습니다`),children:`기본`}),(0,R.jsx)(o,{variant:`outline`,onClick:()=>g.success(`저장했습니다`),children:`성공`}),(0,R.jsx)(o,{variant:`outline`,onClick:()=>g.error(`올리지 못했습니다`,{description:`파일이 너무 큽니다.`}),children:`오류`})]})},W={name:`상태 표시`,render:()=>(0,R.jsxs)(`div`,{className:`space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex gap-2`,children:[(0,R.jsx)(b,{children:`신규`}),(0,R.jsx)(b,{variant:`outline`,children:`검토 중`}),(0,R.jsx)(b,{variant:`destructive`,children:`오류`})]}),(0,R.jsx)(p,{className:`h-6 w-48`})]})},G={name:`대화상자`,render:()=>(0,R.jsxs)(l,{children:[(0,R.jsx)(s,{asChild:!0,children:(0,R.jsx)(o,{children:`설정 열기`})}),(0,R.jsxs)(r,{children:[(0,R.jsxs)(te,{children:[(0,R.jsx)(f,{children:`설정`}),(0,R.jsx)(ne,{children:`변경 사항은 예제에만 표시됩니다.`})]}),(0,R.jsx)(c,{children:(0,R.jsx)(M,{asChild:!0,children:(0,R.jsx)(o,{children:`닫기`})})})]})]}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=e.getByRole(`button`,{name:`설정 열기`});await n.click(r);let i=t.ownerDocument.body;await B(()=>z(i.querySelector(`[role="dialog"]`)).toBeVisible()),await n.keyboard(`{Escape}`),await B(()=>z(r).toHaveFocus())}},K={name:`선택과 입력`,render:()=>(0,R.jsxs)(`div`,{className:`grid w-full max-w-sm gap-5`,children:[(0,R.jsxs)(a,{children:[(0,R.jsx)(_,{defaultChecked:!0}),` 동의`]}),(0,R.jsxs)(a,{children:[(0,R.jsx)(w,{}),` 알림`]}),(0,R.jsxs)(`div`,{className:`grid gap-2`,children:[(0,R.jsx)(a,{htmlFor:`language`,children:`언어`}),(0,R.jsxs)(x,{defaultValue:`ko`,children:[(0,R.jsx)(u,{id:`language`,children:(0,R.jsx)(i,{})}),(0,R.jsxs)(h,{children:[(0,R.jsx)(j,{value:`ko`,children:`한국어`}),(0,R.jsx)(j,{value:`en`,children:`English`})]})]})]}),(0,R.jsxs)(`div`,{className:`grid gap-2`,children:[(0,R.jsx)(a,{htmlFor:`note`,children:`메모`}),(0,R.jsx)(A,{id:`note`,placeholder:`내용을 입력하세요`})]})]})},q={name:`탭 전환`,render:()=>(0,R.jsxs)(C,{defaultValue:`a`,children:[(0,R.jsxs)(v,{"aria-label":`보기`,children:[(0,R.jsx)(y,{value:`a`,children:`전체`}),(0,R.jsx)(y,{value:`b`,children:`즐겨찾기`})]}),(0,R.jsx)(k,{value:`a`,children:`모든 항목`}),(0,R.jsx)(k,{value:`b`,children:`선택한 항목`})]})},J={name:`탭 전환 — 밑줄형`,render:()=>(0,R.jsxs)(C,{defaultValue:`file`,children:[(0,R.jsxs)(v,{variant:`line`,"aria-label":`보낼 것`,children:[(0,R.jsx)(y,{value:`file`,children:`파일`}),(0,R.jsx)(y,{value:`text`,children:`텍스트`}),(0,R.jsx)(y,{value:`link`,disabled:!0,children:`링크`})]}),(0,R.jsx)(k,{value:`file`,children:`파일을 올립니다`}),(0,R.jsx)(k,{value:`text`,children:`글을 붙여 넣습니다`}),(0,R.jsx)(k,{value:`link`,children:`준비 중`})]})},Y=[{name:`노트`,count:3},{name:`펜`,count:7}],X={name:`표 정렬과 상태`,render:function(){let[e,t]=(0,L.useState)(`ready`);return(0,R.jsxs)(`div`,{className:`space-y-4`,children:[(0,R.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:Object.entries({ready:`목록`,loading:`로딩`,empty:`데이터 없음`,error:`오류`}).map(([n,r])=>(0,R.jsx)(o,{variant:e===n?`default`:`outline`,size:`sm`,onClick:()=>t(n),children:r},n))}),e===`error`?(0,R.jsxs)(`div`,{role:`alert`,children:[`목록을 불러오지 못했습니다.`,` `,(0,R.jsx)(o,{onClick:()=>t(`ready`),children:`다시 시도`})]}):(0,R.jsx)(D,{columns:[{accessorKey:`name`,header:`항목`},{accessorKey:`count`,header:`수량`}],data:e===`ready`?Y:[],isLoading:e===`loading`,loadingRows:2})]})}},Z={name:`입력과 미리보기`,render:()=>(0,R.jsxs)(`div`,{className:`grid w-72 gap-4`,children:[(0,R.jsx)(T,{variant:`media`,children:`이미지 미리보기`}),(0,R.jsx)(T,{variant:`subtle`,children:`프로필`}),(0,R.jsx)(T,{variant:`raised`,children:(0,R.jsx)(`div`,{className:`p-4`,children:`내용 없음`})}),(0,R.jsx)(`div`,{className:`rounded-md focus-within:ring-2`,children:(0,R.jsx)(A,{variant:`embedded`,"aria-label":`댓글`})}),(0,R.jsxs)(`div`,{className:`flex`,children:[(0,R.jsx)(d,{"aria-label":`검색어`}),(0,R.jsx)(o,{variant:`solid`,size:`field`,children:`검색`})]}),(0,R.jsx)(T,{variant:`flush`,children:(0,R.jsxs)(`div`,{className:`grid gap-3 p-3`,children:[(0,R.jsx)(a,{htmlFor:`sample-search`,children:`검색`}),(0,R.jsxs)(`div`,{className:`relative`,children:[(0,R.jsx)(`span`,{"aria-hidden":!0,className:`absolute start-3 top-1/2 -translate-y-1/2`,children:`#`}),(0,R.jsx)(d,{id:`sample-search`,adornment:`start`,placeholder:`키워드`})]}),(0,R.jsx)(A,{variant:`code`,size:`2xl`,"aria-label":`코드`,defaultValue:`const a = 1;`}),(0,R.jsx)(b,{variant:`soft`,children:`미리보기`})]})}),[`media`,`fullscreen`].map(e=>(0,R.jsxs)(l,{children:[(0,R.jsx)(s,{asChild:!0,children:(0,R.jsx)(o,{variant:`floating`,shape:`round`,children:e})}),(0,R.jsx)(r,{variant:e,showCloseButton:!1,"aria-describedby":void 0,children:(0,R.jsxs)(`div`,{className:`grid place-content-center gap-4 rounded-lg bg-black p-6 text-white`,children:[(0,R.jsx)(f,{children:`미리보기`}),(0,R.jsx)(M,{asChild:!0,children:(0,R.jsx)(o,{variant:`overlay`,children:`닫기`})})]})})]},e))]})},Q=[`Actions`,`Toast`,`Status`,`Confirm`,`Options`,`Navigation`,`NavigationLine`,`List`,`Surfaces`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "버튼과 링크",
  render: () => <div className="flex flex-wrap items-center gap-3">\r
      <Button asChild>\r
        <a href="#example">링크</a>\r
      </Button>\r
      <Button variant="secondary">보조 동작</Button>\r
      <Button variant="soft">선택</Button>\r
      <Button variant="destructive">삭제</Button>\r
      <PlainButton aria-label="닫기">×</PlainButton>\r
      <LoadingButton loading>저장</LoadingButton>\r
    </div>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: "토스트",
  render: (_, {
    globals
  }) => <div className="flex flex-wrap gap-2">\r
      {/* 앱에서는 next-themes가 모드를 알려 준다. 카탈로그에서는 도구 막대의 모드를 넘긴다. */}\r
      <Toaster theme={globals.mode} position="top-center" richColors />\r
      <Button variant="outline" onClick={() => toast("링크를 복사했습니다")}>\r
        기본\r
      </Button>\r
      <Button variant="outline" onClick={() => toast.success("저장했습니다")}>\r
        성공\r
      </Button>\r
      <Button variant="outline" onClick={() => toast.error("올리지 못했습니다", {
      description: "파일이 너무 큽니다."
    })}>\r
        오류\r
      </Button>\r
    </div>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: "상태 표시",
  render: () => <div className="space-y-4">\r
      <div className="flex gap-2">\r
        <Badge>신규</Badge>\r
        <Badge variant="outline">검토 중</Badge>\r
        <Badge variant="destructive">오류</Badge>\r
      </div>\r
      <Skeleton className="h-6 w-48" />\r
    </div>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: "대화상자",
  render: () => <Dialog>\r
      <DialogTrigger asChild>\r
        <Button>설정 열기</Button>\r
      </DialogTrigger>\r
      <DialogContent>\r
        <DialogHeader>\r
          <DialogTitle>설정</DialogTitle>\r
          <DialogDescription>\r
            변경 사항은 예제에만 표시됩니다.\r
          </DialogDescription>\r
        </DialogHeader>\r
        <DialogFooter>\r
          <DialogClose asChild>\r
            <Button>닫기</Button>\r
          </DialogClose>\r
        </DialogFooter>\r
      </DialogContent>\r
    </Dialog>,
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const open = canvas.getByRole("button", {
      name: "설정 열기"
    });
    await userEvent.click(open);
    const body = canvasElement.ownerDocument.body;
    await waitFor(() => expect(body.querySelector('[role="dialog"]')).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(open).toHaveFocus());
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: "선택과 입력",
  render: () => <div className="grid w-full max-w-sm gap-5">\r
      <Label>\r
        <Checkbox defaultChecked /> 동의\r
      </Label>\r
      <Label>\r
        <Switch /> 알림\r
      </Label>\r
      <div className="grid gap-2">\r
        <Label htmlFor="language">언어</Label>\r
        <Select defaultValue="ko">\r
          <SelectTrigger id="language">\r
            <SelectValue />\r
          </SelectTrigger>\r
          <SelectContent>\r
            <SelectItem value="ko">한국어</SelectItem>\r
            <SelectItem value="en">English</SelectItem>\r
          </SelectContent>\r
        </Select>\r
      </div>\r
      <div className="grid gap-2">\r
        <Label htmlFor="note">메모</Label>\r
        <Textarea id="note" placeholder="내용을 입력하세요" />\r
      </div>\r
    </div>
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "탭 전환",
  render: () => <Tabs defaultValue="a">\r
      <TabsList aria-label="보기">\r
        <TabsTrigger value="a">전체</TabsTrigger>\r
        <TabsTrigger value="b">즐겨찾기</TabsTrigger>\r
      </TabsList>\r
      <TabsContent value="a">모든 항목</TabsContent>\r
      <TabsContent value="b">선택한 항목</TabsContent>\r
    </Tabs>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: "탭 전환 — 밑줄형",
  render: () => <Tabs defaultValue="file">\r
      <TabsList variant="line" aria-label="보낼 것">\r
        <TabsTrigger value="file">파일</TabsTrigger>\r
        <TabsTrigger value="text">텍스트</TabsTrigger>\r
        <TabsTrigger value="link" disabled>\r
          링크\r
        </TabsTrigger>\r
      </TabsList>\r
      <TabsContent value="file">파일을 올립니다</TabsContent>\r
      <TabsContent value="text">글을 붙여 넣습니다</TabsContent>\r
      <TabsContent value="link">준비 중</TabsContent>\r
    </Tabs>
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: "표 정렬과 상태",
  render: function ListExample() {
    const [mode, setMode] = useState("ready");
    return <div className="space-y-4">\r
        <div className="flex flex-wrap gap-2">\r
          {Object.entries({
          ready: "목록",
          loading: "로딩",
          empty: "데이터 없음",
          error: "오류"
        }).map(([value, label]) => <Button variant={mode === value ? "default" : "outline"} key={value} size="sm" onClick={() => setMode(value)}>\r
              {label}\r
            </Button>)}\r
        </div>\r
        {mode === "error" ? <div role="alert">\r
            목록을 불러오지 못했습니다.{" "}\r
            <Button onClick={() => setMode("ready")}>다시 시도</Button>\r
          </div> : <DataTable columns={[{
        accessorKey: "name",
        header: "항목"
      }, {
        accessorKey: "count",
        header: "수량"
      }]} data={mode === "ready" ? rows : []} isLoading={mode === "loading"} loadingRows={2} />}\r
      </div>;
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: "입력과 미리보기",
  render: () => <div className="grid w-72 gap-4">\r
      <Card variant="media">이미지 미리보기</Card>\r
      <Card variant="subtle">프로필</Card>\r
      <Card variant="raised"><div className="p-4">내용 없음</div></Card>\r
      <div className="rounded-md focus-within:ring-2"><Textarea variant="embedded" aria-label="댓글" /></div>\r
      <div className="flex"><Input aria-label="검색어" /><Button variant="solid" size="field">검색</Button></div>\r
      <Card variant="flush">\r
        <div className="grid gap-3 p-3">\r
          <Label htmlFor="sample-search">검색</Label>\r
          <div className="relative">\r
            <span aria-hidden className="absolute start-3 top-1/2 -translate-y-1/2">\r
              #\r
            </span>\r
            <Input id="sample-search" adornment="start" placeholder="키워드" />\r
          </div>\r
          <Textarea variant="code" size="2xl" aria-label="코드" defaultValue="const a = 1;" />\r
          <Badge variant="soft">미리보기</Badge>\r
        </div>\r
      </Card>\r
      {(["media", "fullscreen"] as const).map(variant => <Dialog key={variant}>\r
          <DialogTrigger asChild>\r
            <Button variant="floating" shape="round">{variant}</Button>\r
          </DialogTrigger>\r
          <DialogContent variant={variant} showCloseButton={false} aria-describedby={undefined}>\r
            <div className="grid place-content-center gap-4 rounded-lg bg-black p-6 text-white">\r
              <DialogTitle>미리보기</DialogTitle>\r
              <DialogClose asChild>\r
                <Button variant="overlay">닫기</Button>\r
              </DialogClose>\r
            </div>\r
          </DialogContent>\r
        </Dialog>)}\r
    </div>
}`,...Z.parameters?.docs?.source}}}})))()}$();export{H as Actions,G as Confirm,X as List,q as Navigation,J as NavigationLine,K as Options,W as Status,Z as Surfaces,U as Toast,Q as __namedExportsOrder,V as default};