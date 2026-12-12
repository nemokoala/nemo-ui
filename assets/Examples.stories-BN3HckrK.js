import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,n}from"./iframe-ARaxpc8H.js";import{A as r,C as i,E as a,H as o,I as s,M as c,O as l,P as u,S as d,T as f,W as p,_ as m,a as h,b as g,d as _,f as v,h as y,i as b,l as x,n as S,p as C,r as w,s as T,t as E,u as D,w as O,x as k,y as A}from"./src-dbUGb3oK.js";var j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{j=t(),E(),M=n(),{expect:N,waitFor:P}=__STORYBOOK_MODULE_TEST__,F={title:`Examples`,tags:[`autodocs`],parameters:{layout:`centered`}},I={name:`버튼과 링크`,render:()=>(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,M.jsx)(p,{asChild:!0,children:(0,M.jsx)(`a`,{href:`#example`,children:`링크`})}),(0,M.jsx)(p,{variant:`secondary`,children:`보조 동작`}),(0,M.jsx)(p,{variant:`soft`,children:`선택`}),(0,M.jsx)(p,{variant:`destructive`,children:`삭제`}),(0,M.jsx)(c,{"aria-label":`닫기`,children:`×`}),(0,M.jsx)(y,{loading:!0,children:`저장`})]})},L={name:`상태 표시`,render:()=>(0,M.jsxs)(`div`,{className:`space-y-4`,children:[(0,M.jsxs)(`div`,{className:`flex gap-2`,children:[(0,M.jsx)(s,{children:`신규`}),(0,M.jsx)(s,{variant:`outline`,children:`검토 중`}),(0,M.jsx)(s,{variant:`destructive`,children:`오류`})]}),(0,M.jsx)(r,{className:`h-6 w-48`})]})},R={name:`대화상자`,render:()=>(0,M.jsxs)(A,{children:[(0,M.jsx)(a,{asChild:!0,children:(0,M.jsx)(p,{children:`설정 열기`})}),(0,M.jsxs)(k,{children:[(0,M.jsxs)(O,{children:[(0,M.jsx)(f,{children:`설정`}),(0,M.jsx)(d,{children:`변경 사항은 예제에만 표시됩니다.`})]}),(0,M.jsx)(i,{children:(0,M.jsx)(g,{asChild:!0,children:(0,M.jsx)(p,{children:`닫기`})})})]})]}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=e.getByRole(`button`,{name:`설정 열기`});await n.click(r);let i=t.ownerDocument.body;await P(()=>N(i.querySelector(`[role="dialog"]`)).toBeVisible()),await n.keyboard(`{Escape}`),await P(()=>N(r).toHaveFocus())}},z={name:`선택과 입력`,render:()=>(0,M.jsxs)(`div`,{className:`grid w-full max-w-sm gap-5`,children:[(0,M.jsxs)(m,{children:[(0,M.jsx)(u,{defaultChecked:!0}),` 동의`]}),(0,M.jsxs)(m,{children:[(0,M.jsx)(T,{}),` 알림`]}),(0,M.jsxs)(x,{defaultValue:`ko`,children:[(0,M.jsx)(v,{"aria-label":`언어`,children:(0,M.jsx)(C,{})}),(0,M.jsxs)(D,{children:[(0,M.jsx)(_,{value:`ko`,children:`한국어`}),(0,M.jsx)(_,{value:`en`,children:`English`})]})]}),(0,M.jsx)(m,{htmlFor:`note`,children:`메모`}),(0,M.jsx)(o,{id:`note`,placeholder:`내용을 입력하세요`})]})},B={name:`탭 전환`,render:()=>(0,M.jsxs)(S,{defaultValue:`a`,children:[(0,M.jsxs)(b,{"aria-label":`보기`,children:[(0,M.jsx)(h,{value:`a`,children:`전체`}),(0,M.jsx)(h,{value:`b`,children:`즐겨찾기`})]}),(0,M.jsx)(w,{value:`a`,children:`모든 항목`}),(0,M.jsx)(w,{value:`b`,children:`선택한 항목`})]})},V=[{name:`노트`,count:3},{name:`펜`,count:7}],H={name:`표 정렬과 상태`,render:function(){let[e,t]=(0,j.useState)(`ready`);return(0,M.jsxs)(`div`,{className:`space-y-4`,children:[(0,M.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:Object.entries({ready:`목록`,loading:`로딩`,empty:`데이터 없음`,error:`오류`}).map(([n,r])=>(0,M.jsx)(p,{variant:e===n?`default`:`outline`,size:`sm`,onClick:()=>t(n),children:r},n))}),e===`error`?(0,M.jsxs)(`div`,{role:`alert`,children:[`목록을 불러오지 못했습니다.`,` `,(0,M.jsx)(p,{onClick:()=>t(`ready`),children:`다시 시도`})]}):(0,M.jsx)(l,{columns:[{accessorKey:`name`,header:`항목`},{accessorKey:`count`,header:`수량`}],data:e===`ready`?V:[],isLoading:e===`loading`,loadingRows:2})]})}},U=[`Actions`,`Status`,`Confirm`,`Options`,`Navigation`,`List`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: "상태 표시",
  render: () => <div className="space-y-4">\r
      <div className="flex gap-2">\r
        <Badge>신규</Badge>\r
        <Badge variant="outline">검토 중</Badge>\r
        <Badge variant="destructive">오류</Badge>\r
      </div>\r
      <Skeleton className="h-6 w-48" />\r
    </div>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "선택과 입력",
  render: () => <div className="grid w-full max-w-sm gap-5">\r
      <Label>\r
        <Checkbox defaultChecked /> 동의\r
      </Label>\r
      <Label>\r
        <Switch /> 알림\r
      </Label>\r
      <Select defaultValue="ko">\r
        <SelectTrigger aria-label="언어">\r
          <SelectValue />\r
        </SelectTrigger>\r
        <SelectContent>\r
          <SelectItem value="ko">한국어</SelectItem>\r
          <SelectItem value="en">English</SelectItem>\r
        </SelectContent>\r
      </Select>\r
      <Label htmlFor="note">메모</Label>\r
      <Textarea id="note" placeholder="내용을 입력하세요" />\r
    </div>
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "탭 전환",
  render: () => <Tabs defaultValue="a">\r
      <TabsList aria-label="보기">\r
        <TabsTrigger value="a">전체</TabsTrigger>\r
        <TabsTrigger value="b">즐겨찾기</TabsTrigger>\r
      </TabsList>\r
      <TabsContent value="a">모든 항목</TabsContent>\r
      <TabsContent value="b">선택한 항목</TabsContent>\r
    </Tabs>
}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}}})))()}W();export{I as Actions,R as Confirm,H as List,B as Navigation,z as Options,L as Status,U as __namedExportsOrder,F as default};