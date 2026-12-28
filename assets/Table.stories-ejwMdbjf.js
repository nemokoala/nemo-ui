import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-ka6Nl32m.js";import{$ as n,at as r,et as i,it as a,nt as o,ot as s,rt as c,t as l,tt as u}from"./src-DlWf0kEc.js";import{n as d,t as f}from"./page-DO3YIjaA.js";var p;function m(){return(m=e((()=>{p='## 언제 쓰나요\r\n\r\n정렬이나 상태 없이 정해진 순서의 행을 보여 줄 때 씁니다. **ImageGen에만 동기화**되며 `@/components/ui/table`에서 가져옵니다.\r\n\r\n| 고를 것     | 상황                                                             |\r\n| ----------- | ---------------------------------------------------------------- |\r\n| `Table`     | 고정된 순서, 합계 행(`TableFooter`), 캡션, 셀 안을 자유롭게 구성 |\r\n| `DataTable` | 열 머리글로 정렬, 로딩 자리 표시 행, 빈 결과 문구가 필요한 목록  |\r\n\r\n## 구성\r\n\r\n`Table`(가로 스크롤 상자 + `<table>`), `TableHeader`(`<thead>`), `TableBody`(`<tbody>`), `TableFooter`(`<tfoot>`), `TableRow`(`<tr>`), `TableHead`(`<th>`), `TableCell`(`<td>`), `TableCaption`(`<caption>`, 표 아래). 모두 해당 HTML 요소의 속성을 그대로 받습니다.\r\n\r\n## 기본 사용\r\n\r\n```tsx\r\nimport {\r\n  Table,\r\n  TableBody,\r\n  TableCaption,\r\n  TableCell,\r\n  TableHead,\r\n  TableHeader,\r\n  TableRow,\r\n} from "@/components/ui/table";\r\n\r\n<Table>\r\n  <TableCaption>분기별 재생 수</TableCaption>\r\n  <TableHeader>\r\n    <TableRow>\r\n      <TableHead>월</TableHead>\r\n      <TableHead className="text-right">재생</TableHead>\r\n    </TableRow>\r\n  </TableHeader>\r\n  <TableBody>\r\n    {rows.map((row) => (\r\n      <TableRow key={row.month}>\r\n        <TableCell>{row.month}</TableCell>\r\n        <TableCell className="text-right tabular-nums">{row.plays}</TableCell>\r\n      </TableRow>\r\n    ))}\r\n  </TableBody>\r\n</Table>;\r\n```\r\n\r\n## 주의할 점\r\n\r\n- 셀은 줄바꿈하지 않습니다(`whitespace-nowrap`). 표가 넓으면 `Table`이 만든 상자 안에서 가로로 스크롤됩니다.\r\n- 표의 목적을 `TableCaption`으로 적어 두면 스크린 리더가 표 이름으로 읽습니다.\r\n- 숫자 열은 `text-right tabular-nums`로 자릿수를 맞춥니다.\r\n- `Table`은 가로 스크롤 상자만 만들고 둘레 테두리·배경은 주지 않습니다. 카드처럼 보이게 하려면 감싸는 요소에 `rounded-xl border bg-card` 등을 줍니다.\r\n'})))()}var h,g,_,v,y,b;function x(){return(x=e((()=>{l(),d(),m(),h=t(),g={title:`Table`,component:n,tags:[`autodocs`],parameters:{layout:`centered`,docs:{page:f(p),description:{component:`정렬이나 상태 없이 정해진 순서로 보여 주는 표입니다. 정렬·로딩·빈 상태가 필요하면 DataTable(Examples 문서)을 씁니다. ImageGen에만 있습니다.`}}},argTypes:{children:{description:"`TableCaption`, `TableHeader`, `TableBody`, `TableFooter`",control:!1},className:{description:"`<table>`에 덧붙일 클래스",control:`text`}}},_=[{month:`1월`,plays:1240,rooms:38},{month:`2월`,plays:1385,rooms:41},{month:`3월`,plays:1702,rooms:52}],v={name:`기본`,render:()=>(0,h.jsxs)(n,{children:[(0,h.jsx)(u,{children:`분기별 재생 수`}),(0,h.jsx)(r,{children:(0,h.jsxs)(s,{children:[(0,h.jsx)(a,{children:`월`}),(0,h.jsx)(a,{className:`text-right`,children:`재생`}),(0,h.jsx)(a,{className:`text-right`,children:`방`})]})}),(0,h.jsx)(i,{children:_.map(e=>(0,h.jsxs)(s,{children:[(0,h.jsx)(o,{children:e.month}),(0,h.jsx)(o,{className:`text-right tabular-nums`,children:e.plays.toLocaleString(`ko-KR`)}),(0,h.jsx)(o,{className:`text-right tabular-nums`,children:e.rooms})]},e.month))}),(0,h.jsx)(c,{children:(0,h.jsxs)(s,{children:[(0,h.jsx)(o,{children:`합계`}),(0,h.jsx)(o,{className:`text-right tabular-nums`,children:_.reduce((e,t)=>e+t.plays,0).toLocaleString(`ko-KR`)}),(0,h.jsx)(o,{className:`text-right tabular-nums`,children:_.reduce((e,t)=>e+t.rooms,0)})]})})]})},y={render:()=>(0,h.jsxs)(n,{spacing:`relaxed`,children:[(0,h.jsx)(r,{children:(0,h.jsxs)(s,{children:[(0,h.jsx)(a,{children:`기간`}),(0,h.jsx)(a,{children:`합계`})]})}),(0,h.jsx)(i,{children:(0,h.jsxs)(s,{children:[(0,h.jsx)(o,{children:`이번 주`}),(0,h.jsx)(o,{emphasis:!0,children:`1,000`})]})})]})},b=[`Default`,`Relaxed`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "기본",
  render: () => <Table>\r
      <TableCaption>분기별 재생 수</TableCaption>\r
      <TableHeader>\r
        <TableRow>\r
          <TableHead>월</TableHead>\r
          <TableHead className="text-right">재생</TableHead>\r
          <TableHead className="text-right">방</TableHead>\r
        </TableRow>\r
      </TableHeader>\r
      <TableBody>\r
        {rows.map(row => <TableRow key={row.month}>\r
            <TableCell>{row.month}</TableCell>\r
            <TableCell className="text-right tabular-nums">\r
              {row.plays.toLocaleString("ko-KR")}\r
            </TableCell>\r
            <TableCell className="text-right tabular-nums">\r
              {row.rooms}\r
            </TableCell>\r
          </TableRow>)}\r
      </TableBody>\r
      <TableFooter>\r
        <TableRow>\r
          <TableCell>합계</TableCell>\r
          <TableCell className="text-right tabular-nums">\r
            {rows.reduce((sum, row) => sum + row.plays, 0).toLocaleString("ko-KR")}\r
          </TableCell>\r
          <TableCell className="text-right tabular-nums">\r
            {rows.reduce((sum, row) => sum + row.rooms, 0)}\r
          </TableCell>\r
        </TableRow>\r
      </TableFooter>\r
    </Table>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <Table spacing="relaxed">\r
      <TableHeader><TableRow><TableHead>기간</TableHead><TableHead>합계</TableHead></TableRow></TableHeader>\r
      <TableBody><TableRow><TableCell>이번 주</TableCell><TableCell emphasis>1,000</TableCell></TableRow></TableBody>\r
    </Table>
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as Default,y as Relaxed,b as __namedExportsOrder,g as default};