## 언제 쓰나요

관련된 정보와 동작을 한 덩어리로 묶을 때 씁니다. 세 서비스에 모두 동기화되며 `@/components/ui/card`에서 가져옵니다. 페이지 전체를 감싸거나 카드 안에 카드를 겹치는 용도로는 쓰지 않습니다.

## 구성

| 슬롯                            | 역할                                                                                   |
| ------------------------------- | -------------------------------------------------------------------------------------- |
| `Card`                          | 바깥 면. 배경·테두리·그림자·모서리와 슬롯 사이 간격(`--comp-card-*`, `--comp-panel-*`) |
| `CardHeader`                    | 제목 영역. `CardAction`이 있으면 오른쪽 위에 배치합니다.                               |
| `CardTitle` / `CardDescription` | 제목과 보조 설명                                                                       |
| `CardAction`                    | 머리글 오른쪽의 작은 동작(아이콘 버튼 등)                                              |
| `CardContent`                   | 본문                                                                                   |
| `CardFooter`                    | 아래쪽 동작 줄                                                                         |

모든 슬롯은 `<div>`이고 `className`과 나머지 `<div>` 속성을 그대로 받습니다. 좌우 여백은 각 슬롯이 `--comp-panel-padding`으로 맞추므로, 슬롯 없이 `Card`에 바로 내용을 넣으면 좌우 여백이 없습니다.

## 기본 사용

```tsx
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>
      <h2>재생 목록</h2>
    </CardTitle>
    <CardDescription>신청곡 4곡</CardDescription>
    <CardAction>
      <Button size="icon-sm" variant="ghost" aria-label="곡 추가">
        <Plus aria-hidden />
      </Button>
    </CardAction>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter className="gap-2">
    <Button size="sm">저장</Button>
    <Button size="sm" variant="outline" type="button">
      취소
    </Button>
  </CardFooter>
</Card>;
```

## 접근성

- `CardTitle`은 `<div>`라 제목으로 읽히지 않습니다. 페이지 구조상 제목이면 위 예처럼 알맞은 단계의 `<h2>`·`<h3>`를 안에 둡니다.
- 카드 전체를 링크로 만들 때는 제목 안에 링크 하나를 두고, 카드 안의 다른 버튼과 겹치지 않게 합니다.
- 일부 영역에만 `className="dark"`를 붙이면 그 안의 카드가 다크 토큰으로 바뀝니다(「부분 다크 영역」 예시).
