import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";
import { useState } from "react";
import { toast } from "sonner";
import {
  Button,
  Card,
  Input,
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
  Toaster,
} from "../src";
import { sectionPage } from "./docs/page";
import guide from "./docs/examples.md?raw";

export default {
  title: "Examples",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      page: sectionPage(guide, () => [
        { section: "intro" },
        { section: "dialog", story: Confirm },
        { section: "options", story: Options },
        { section: "tabs", story: Navigation },
        { section: "list", story: List },
        { section: "actions", story: Actions },
        { section: "status", story: Status },
        { section: "toast", story: Toast },
        { section: "surfaces", story: Surfaces },
      ]),
      description: {
        component:
          "여러 컴포넌트를 함께 쓰는 예시입니다. 따로 문서가 없는 Dialog, Select, Label, Tabs, DataTable의 사용법도 여기에 있습니다.",
      },
    },
  },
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
export const Toast: Story = {
  name: "토스트",
  render: (_, { globals }) => (
    <div className="flex flex-wrap gap-2">
      {/* 앱에서는 next-themes가 모드를 알려 준다. 카탈로그에서는 도구 막대의 모드를 넘긴다. */}
      <Toaster theme={globals.mode} position="top-center" richColors />
      <Button variant="outline" onClick={() => toast("링크를 복사했습니다")}>
        기본
      </Button>
      <Button variant="outline" onClick={() => toast.success("저장했습니다")}>
        성공
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("올리지 못했습니다", {
            description: "파일이 너무 큽니다.",
          })
        }
      >
        오류
      </Button>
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
      <div className="grid gap-2">
        <Label htmlFor="language">언어</Label>
        <Select defaultValue="ko">
          <SelectTrigger id="language">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ko">한국어</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="note">메모</Label>
        <Textarea id="note" placeholder="내용을 입력하세요" />
      </div>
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
export const NavigationLine: Story = {
  name: "탭 전환 — 밑줄형",
  render: () => (
    <Tabs defaultValue="file">
      <TabsList variant="line" aria-label="보낼 것">
        <TabsTrigger value="file">파일</TabsTrigger>
        <TabsTrigger value="text">텍스트</TabsTrigger>
        <TabsTrigger value="link" disabled>
          링크
        </TabsTrigger>
      </TabsList>
      <TabsContent value="file">파일을 올립니다</TabsContent>
      <TabsContent value="text">글을 붙여 넣습니다</TabsContent>
      <TabsContent value="link">준비 중</TabsContent>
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

export const Surfaces: Story = {
  name: "입력과 미리보기",
  render: () => (
    <div className="grid w-72 gap-4">
      <Card variant="media">이미지 미리보기</Card>
      <Card variant="subtle">프로필</Card>
      <Card variant="raised"><div className="p-4">내용 없음</div></Card>
      <div className="rounded-md focus-within:ring-2"><Textarea variant="embedded" aria-label="댓글" /></div>
      <div className="flex"><Input aria-label="검색어" /><Button variant="solid" size="field">검색</Button></div>
      <Card variant="flush">
        <div className="grid gap-3 p-3">
          <Label htmlFor="sample-search">검색</Label>
          <div className="relative">
            <span
              aria-hidden
              className="absolute start-3 top-1/2 -translate-y-1/2"
            >
              #
            </span>
            <Input id="sample-search" adornment="start" placeholder="키워드" />
          </div>
          <Textarea
            variant="code"
            size="2xl"
            aria-label="코드"
            defaultValue="const a = 1;"
          />
          <Badge variant="soft">미리보기</Badge>
        </div>
      </Card>
      {(["media", "fullscreen"] as const).map((variant) => (
        <Dialog key={variant}>
          <DialogTrigger asChild>
            <Button variant="floating" shape="round">{variant}</Button>
          </DialogTrigger>
          <DialogContent
            variant={variant}
            showCloseButton={false}
            aria-describedby={undefined}
          >
            <div className="grid place-content-center gap-4 rounded-lg bg-black p-6 text-white">
              <DialogTitle>미리보기</DialogTitle>
              <DialogClose asChild>
                <Button variant="overlay">닫기</Button>
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  ),
};
