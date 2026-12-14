<!-- @intro -->

## 이 문서에서 찾을 수 있는 것

별도 스토리가 없는 컴포넌트의 사용법과 여러 컴포넌트를 함께 쓰는 예시입니다. `Dialog`, `Tabs`, `Toaster`는 세 서비스에 모두 동기화되고 나머지는 **ImageGen에만 동기화**됩니다. 세 서비스 공통은 `Button`, `Input`, `Textarea`, `Card`, `Badge`, `Dialog`, `Tabs`, `Toaster` 여덟 가지입니다.

| 컴포넌트                                                                                                                        | 가져오는 곳                  | 이 문서의 절   |
| ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | -------------- |
| `Dialog` 외 `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | `@/components/ui/dialog`     | 대화상자       |
| `Select` 외 `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator`      | `@/components/ui/select`     | 선택과 입력    |
| `Label`                                                                                                                         | `@/components/ui/label`      | 선택과 입력    |
| `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`                                                                                | `@/components/ui/tabs`       | 탭 전환        |
| `DataTable`                                                                                                                     | `@/components/ui/data-table` | 표 정렬과 상태 |

<!-- @dialog -->

## 대화상자 — Dialog

흐름을 잠시 멈추고 확인·입력을 받아야 할 때 씁니다. 열려 있는 동안 뒤 화면은 조작할 수 없고 포커스가 대화상자 안에만 머뭅니다. 바로 되돌릴 수 있는 동작이라면 대화상자 대신 그 자리에서 처리합니다.

```tsx
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger asChild>
    <Button variant="destructive">방 삭제</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>방을 삭제할까요?</DialogTitle>
      <DialogDescription>신청곡과 기록이 모두 사라집니다.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">취소</Button>
      </DialogClose>
      <Button variant="destructive" onClick={deleteRoom}>
        삭제
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>;
```

- `DialogTitle`은 꼭 넣습니다. 대화상자의 이름으로 읽힙니다. 설명이 없으면 `DialogContent`에 `aria-describedby={undefined}`를 줍니다.
- `DialogContent`는 포털·배경 막·오른쪽 위 닫기 버튼을 함께 그립니다. 닫기 버튼의 스크린 리더 이름은 영어 `Close`로 고정되어 있습니다. 닫기 버튼을 직접 그리려면 `showCloseButton={false}`를 줍니다. `DialogFooter`에 `showCloseButton`을 주면 `Close` 버튼이 맨 뒤에 붙습니다.
- 배경 막의 색, 모서리, 여백, 제목 글자는 테마의 `--comp-dialog-*`가 정합니다. 폭은 `DialogContent`의 `className`으로 바꿉니다. NemoDrop·JukeRoom은 넓은 화면의 최대 폭이 `sm:max-w-lg`라서 `sm:max-w-*`로 바꿉니다.
- 키보드: Esc로 닫고, Tab은 대화상자 안에서만 돕니다.
- **포커스 되돌리기**: `DialogTrigger`로 열면 닫힐 때 포커스가 트리거로 돌아옵니다. `open`/`onOpenChange`로 직접 열었다면 `DialogContent`의 `onCloseAutoFocus`에서 원래 버튼으로 포커스를 옮깁니다.
- 열림 상태를 제어하려면 `Dialog`에 `open`과 `onOpenChange`를 줍니다. 저장 후 닫을 때는 `onOpenChange(false)`를 부릅니다.

<!-- @options -->

## 선택과 입력 — Select · Label · Checkbox · Switch

`Select`는 정해진 목록에서 하나를 고를 때 씁니다. 항목이 두세 개뿐이면 `Tabs`나 라디오 형태가 더 빠를 수 있습니다. `Label`은 Radix Label로, 입력 요소와 `htmlFor`로 연결합니다.

```tsx
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

<div className="grid gap-2">
  <Label htmlFor="language">언어</Label>
  <Select name="language" value={language} onValueChange={setLanguage}>
    <SelectTrigger id="language" className="w-48">
      <SelectValue placeholder="언어 선택" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="ko">한국어</SelectItem>
      <SelectItem value="en">English</SelectItem>
      <SelectItem value="ja" disabled>
        日本語 (준비 중)
      </SelectItem>
    </SelectContent>
  </Select>
</div>;
```

| 위치            | prop                                       | 기본값      | 의미                                                      |
| --------------- | ------------------------------------------ | ----------- | --------------------------------------------------------- |
| `Select`        | `value` / `defaultValue` / `onValueChange` | —           | 선택 값(문자열)                                           |
| `Select`        | `name`, `required`, `disabled`             | —           | 폼 제출용. 폼 안에서는 숨은 `<select>`가 함께 그려집니다. |
| `SelectTrigger` | `size`                                     | `"default"` | `"sm"`이면 한 단계 낮은 높이                              |
| `SelectContent` | `position`                                 | `"popper"`  | 트리거 아래에 목록을 띄웁니다.                            |
| `SelectItem`    | `value` (필수), `disabled`                 | —           | 빈 문자열 값은 쓸 수 없습니다.                            |

- 라벨: `Label`의 `htmlFor`가 `SelectTrigger`의 `id`를 가리키게 합니다. 화면에 라벨을 둘 수 없으면 `SelectTrigger`에 `aria-label`을 줍니다.
- 키보드: 트리거에서 Enter·Space·↓로 열고, ↑↓로 이동, Enter로 고르고, Esc로 닫습니다. 글자를 치면 그 글자로 시작하는 항목으로 이동합니다. 닫히면 포커스가 트리거로 돌아옵니다.
- 오류: `SelectTrigger`에 `aria-invalid`와 `aria-describedby`를 줍니다. `Input`과 같은 방식입니다.
- `Label`을 `Checkbox`·`Switch` 뒤에 두면 컨트롤이 비활성일 때 라벨도 함께 흐려집니다(`peer-disabled`). 라벨로 컨트롤을 감싸도(아래 예시처럼) 라벨을 누르면 전환됩니다.
- `Checkbox`와 `Switch`의 차이는 각 문서를 봅니다. 저장해야 반영되는 선택은 `Checkbox`, 즉시 적용되는 설정은 `Switch`입니다.

<!-- @tabs -->

## 탭 전환 — Tabs

같은 자리에서 보기를 바꿀 때 씁니다. 다른 페이지로 이동하는 메뉴라면 링크를 씁니다. 세 서비스에 모두 동기화됩니다. 선택 표시는 탭을 따라 움직이며, 속도와 모양은 테마의 `--comp-tabs-*`가 정합니다. 움직임 줄이기 설정을 존중합니다.

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Tabs value={view} onValueChange={setView}>
  <TabsList aria-label="신청곡 보기">
    <TabsTrigger value="all">전체</TabsTrigger>
    <TabsTrigger value="mine">내 신청곡</TabsTrigger>
  </TabsList>
  <TabsContent value="all">…</TabsContent>
  <TabsContent value="mine">…</TabsContent>
</Tabs>;
```

- `Tabs`: `value`/`onValueChange`(제어) 또는 `defaultValue`(비제어). `TabsTrigger`와 `TabsContent`는 같은 `value`로 짝을 맞춥니다.
- `TabsList`에는 탭 묶음의 이름을 `aria-label`로 줍니다. `variant`는 `"default"`(알약, 기본값)와 `"line"`(밑줄)입니다. 밑줄형은 탭 안의 2단계 선택에 씁니다.
- `TabsTrigger`는 `TabsList` 바로 아래에 둡니다. 선택 표시가 직계 자식 중에서 선택된 탭을 찾습니다.
- 키보드: Tab으로 선택된 탭에 들어가고, ←→로 탭을 옮기면 바로 선택됩니다. Home·End로 처음·끝 탭으로 갑니다. 다시 Tab을 누르면 패널로 이동합니다.
- ImageGen·JukeRoom의 `TabsList`는 내용 너비(`w-fit`)입니다. 가로를 꽉 채우려면 `className="w-full"`을 줍니다. NemoDrop은 처음부터 가로를 채웁니다.
- NemoDrop은 사용자가 탭을 바꾸면 새 내용이 이동 방향에서 들어옵니다. `Tabs`가 새 패널에 `data-motion`을 붙이고 테마 클래스가 움직임을 정합니다.

<!-- @list -->

## 표 정렬과 상태 — DataTable

열 머리글로 정렬하고, 불러오는 중·빈 결과를 함께 처리하는 표입니다. 정렬이 필요 없으면 `Table`을 씁니다. 앱에 `@tanstack/react-table`이 있어야 합니다.

```tsx
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";

type Track = { title: string; plays: number };

const columns: ColumnDef<Track>[] = [
  { accessorKey: "title", header: "제목" },
  {
    accessorKey: "plays",
    header: "재생",
    cell: ({ row }) => row.original.plays.toLocaleString("ko-KR"),
  },
];

<DataTable
  columns={columns}
  data={tracks ?? []}
  isLoading={tracks === undefined}
/>;
```

| prop                          | 기본값    | 의미                                                                     |
| ----------------------------- | --------- | ------------------------------------------------------------------------ |
| `columns`                     | 필수      | TanStack `ColumnDef` 배열. 정렬을 끄려면 열에 `enableSorting: false`     |
| `data`                        | 필수      | 행 데이터                                                                |
| `sorting` / `onSortingChange` | 내부 상태 | 정렬 상태를 밖에서 제어할 때                                             |
| `manualSorting`               | `false`   | 서버에서 정렬해 보낼 때 `true`. 표는 받은 순서대로 그립니다.             |
| `isLoading`                   | `false`   | `data`가 비어 있을 때 「결과가 없습니다.」 대신 자리 표시 행을 그립니다. |
| `loadingRows`                 | `5`       | 자리 표시 행 수                                                          |

- 정렬할 수 있는 머리글은 버튼이라 키보드(Enter·Space)로 누를 수 있고, 정렬 중인 열에는 `aria-sort`가 붙습니다. 숫자 열은 첫 클릭에 내림차순입니다(TanStack 기본 동작).
- 빈 결과 문구는 「결과가 없습니다.」로 고정입니다.
- **오류 상태는 없습니다.** 아래 예시처럼 표 대신 `role="alert"` 문구와 다시 시도 버튼을 그립니다.
- 표 바깥 테두리·배경(`rounded-xl border bg-card`)과 가로 스크롤은 `DataTable`이 그립니다.

<!-- @actions -->

## 버튼과 링크

`Button`의 변형, 링크 모양 버튼(`asChild`), 모양 없는 클릭 영역(`PlainButton`), 요청 중 버튼(`LoadingButton`)을 한 줄에 모았습니다. 고르는 기준은 Button 문서의 「언제 쓰나요」를 봅니다.

<!-- @status -->

## 상태 표시

`Badge`로 상태를 낱말로 붙이고, 처음 불러오는 자리는 `Skeleton`으로 잡아 둡니다. 자세한 내용은 Badge·Skeleton 문서를 봅니다.

<!-- @toast -->

## 토스트 — Toaster

동작 결과를 잠깐 알릴 때 씁니다. 사용자가 반드시 읽고 답해야 하는 내용은 `Dialog`를 씁니다. `Toaster`는 앱에 한 번만 두고(보통 최상위 Provider), 알림은 `sonner`의 `toast`로 띄웁니다.

```tsx
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

// 최상위에 한 번
<Toaster position="top-center" richColors />;

// 어디서든
toast.success("저장했습니다");
toast.error("올리지 못했습니다", { description: "파일이 너무 큽니다." });
```

- 색과 모서리는 테마의 `--comp-toast-*`가 정합니다. 성공·오류 색은 `richColors`를 줄 때만 쓰입니다.
- 위치(`position`), 지속 시간(`duration`), 닫기 버튼(`closeButton`)은 `Toaster`의 props로 앱이 정합니다.
- 라이트·다크는 `next-themes`의 현재 모드를 따릅니다.
- 접근성: 토스트는 스크린 리더에 자동으로 읽힙니다. 몇 초 뒤 사라지므로 되돌리기 같은 중요한 동작을 토스트에만 두지 않습니다.

<!-- @surfaces -->
## 화면별 조합

- 검색·비밀번호 입력은 Input의 adornment를 start 또는 end로 선택합니다. 읽기 전용 표시에는 disabled와 locked를 함께 주고, 선택창도 잠긴 경우 SelectTrigger에 locked를 줍니다. 촘촘한 입력은 compact로 표시합니다.
- Textarea는 code(고정폭), embedded(입력 그룹 내부), muted(댓글 편집)를 지원합니다. Label은 caption 또는 regular, Badge는 soft를 선택할 수 있습니다.
- Card는 flush(내부 여백 없음), media(이미지), error(오류), raised(강조)를 지원합니다.
- DialogContent는 flush(자체 여백을 가진 내용), media(투명 미리보기), fullscreen(전체 화면)을 지원합니다. 내장 닫기 버튼을 끌 때는 키보드로 누를 수 있는 별도 닫기 동작을 제공합니다.
