## 언제 쓰나요

정렬이나 상태 없이 정해진 순서의 행을 보여 줄 때 씁니다. **ImageGen에만 동기화**되며 `@/components/ui/table`에서 가져옵니다.

| 고를 것     | 상황                                                             |
| ----------- | ---------------------------------------------------------------- |
| `Table`     | 고정된 순서, 합계 행(`TableFooter`), 캡션, 셀 안을 자유롭게 구성 |
| `DataTable` | 열 머리글로 정렬, 로딩 자리 표시 행, 빈 결과 문구가 필요한 목록  |

## 구성

`Table`(가로 스크롤 상자 + `<table>`), `TableHeader`(`<thead>`), `TableBody`(`<tbody>`), `TableFooter`(`<tfoot>`), `TableRow`(`<tr>`), `TableHead`(`<th>`), `TableCell`(`<td>`), `TableCaption`(`<caption>`, 표 아래). 모두 해당 HTML 요소의 속성을 그대로 받습니다.

## 기본 사용

```tsx
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

<Table>
  <TableCaption>분기별 재생 수</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>월</TableHead>
      <TableHead className="text-right">재생</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {rows.map((row) => (
      <TableRow key={row.month}>
        <TableCell>{row.month}</TableCell>
        <TableCell className="text-right tabular-nums">{row.plays}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>;
```

## 주의할 점

- 셀은 줄바꿈하지 않습니다(`whitespace-nowrap`). 표가 넓으면 `Table`이 만든 상자 안에서 가로로 스크롤됩니다.
- 표의 목적을 `TableCaption`으로 적어 두면 스크린 리더가 표 이름으로 읽습니다.
- 숫자 열은 `text-right tabular-nums`로 자릿수를 맞춥니다.
- `Table`은 가로 스크롤 상자만 만들고 둘레 테두리·배경은 주지 않습니다. 카드처럼 보이게 하려면 감싸는 요소에 `rounded-xl border bg-card` 등을 줍니다.
