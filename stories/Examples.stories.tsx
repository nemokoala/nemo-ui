import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";
import { useState } from "react";
import {
  Button,
  Badge,
  Checkbox,
  DataTable,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogDescription,
  DialogTitle,
  DialogFooter,
  DialogClose,
  Label,
  LoadingButton,
  PlainButton,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from "../src";

export default {
  title: "Examples",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;
type Story = StoryObj;
export const Actions: Story = {
  name: "버튼과 링크",
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button asChild>
        <a href="#example">링크</a>
      </Button>
      <Button variant="secondary">보조 동작</Button>
      <Button variant="soft">선택</Button>
      <Button variant="destructive">삭제</Button>
      <PlainButton aria-label="닫기">×</PlainButton>
      <LoadingButton loading>저장</LoadingButton>
    </div>
  ),
};
export const Status: Story = {
  name: "상태 표시",
  render: () => (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Badge>신규</Badge>
        <Badge variant="outline">검토 중</Badge>
        <Badge variant="destructive">오류</Badge>
      </div>
      <Skeleton className="h-6 w-48" />
    </div>
  ),
};
export const Confirm: Story = {
  name: "대화상자",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>설정 열기</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>설정</DialogTitle>
          <DialogDescription>
            변경 사항은 예제에만 표시됩니다.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button>닫기</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const open = canvas.getByRole("button", { name: "설정 열기" });
    await userEvent.click(open);
    const body = canvasElement.ownerDocument.body;
    await waitFor(() =>
      expect(body.querySelector('[role="dialog"]')).toBeVisible(),
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(open).toHaveFocus());
  },
};
export const Options: Story = {
  name: "선택과 입력",
  render: () => (
    <div className="grid w-full max-w-sm gap-5">
      <Label>
        <Checkbox defaultChecked /> 동의
      </Label>
      <Label>
        <Switch /> 알림
      </Label>
      <Select defaultValue="ko">
        <SelectTrigger aria-label="언어">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ko">한국어</SelectItem>
          <SelectItem value="en">English</SelectItem>
        </SelectContent>
      </Select>
      <Label htmlFor="note">메모</Label>
      <Textarea id="note" placeholder="내용을 입력하세요" />
    </div>
  ),
};
export const Navigation: Story = {
  name: "탭 전환",
  render: () => (
    <Tabs defaultValue="a">
      <TabsList aria-label="보기">
        <TabsTrigger value="a">전체</TabsTrigger>
        <TabsTrigger value="b">즐겨찾기</TabsTrigger>
      </TabsList>
      <TabsContent value="a">모든 항목</TabsContent>
      <TabsContent value="b">선택한 항목</TabsContent>
    </Tabs>
  ),
};
const rows = [
  { name: "노트", count: 3 },
  { name: "펜", count: 7 },
];
export const List: Story = {
  name: "표 정렬과 상태",
  render: function ListExample() {
    const [mode, setMode] = useState("ready");
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {Object.entries({
            ready: "목록",
            loading: "로딩",
            empty: "데이터 없음",
            error: "오류",
          }).map(([value, label]) => (
            <Button
              variant={mode === value ? "default" : "outline"}
              key={value}
              size="sm"
              onClick={() => setMode(value)}
            >
              {label}
            </Button>
          ))}
        </div>
        {mode === "error" ? (
          <div role="alert">
            목록을 불러오지 못했습니다.{" "}
            <Button onClick={() => setMode("ready")}>다시 시도</Button>
          </div>
        ) : (
          <DataTable
            columns={[
              { accessorKey: "name", header: "항목" },
              { accessorKey: "count", header: "수량" },
            ]}
            data={mode === "ready" ? rows : []}
            isLoading={mode === "loading"}
            loadingRows={2}
          />
        )}
      </div>
    );
  },
};
