## 언제 쓰나요

상태나 분류를 짧은 낱말로 붙일 때 씁니다. 누르는 요소가 아니므로 동작이 필요하면 `Button`을 씁니다. 세 서비스에 모두 동기화되며 `@/components/ui/badge`에서 가져옵니다. variant 이름은 같고 채움 방식은 테마가 정합니다. ImageGen·JukeRoom의 `default`·`destructive`는 진한 채움, NemoDrop은 연한 채움입니다.

| variant            | 쓰는 곳                              |
| ------------------ | ------------------------------------ |
| `default` (기본값) | 신규, 추천처럼 눈에 띄어야 하는 표시 |
| `secondary`        | 덜 중요한 분류                       |
| `outline`          | 진행 중, 검토 중 같은 중립 상태      |
| `neutral`          | 만료 시각, 개수 같은 부가 정보       |
| `destructive`      | 실패, 오류                           |

## 기본 사용

```tsx
import { Badge } from "@/components/ui/badge";

<Badge>신규</Badge>
<Badge variant="outline">검토 중</Badge>
<Badge variant="destructive">실패</Badge>
```

`asChild`(기본값 `false`)를 주면 자식 요소에 모양을 넘깁니다. `<a>`로 렌더하면 hover 색이 함께 적용됩니다.

## 접근성

- 색만으로 상태를 구분하지 말고 낱말을 함께 씁니다. 「빨간 배지」가 아니라 「실패」라고 읽혀야 합니다.
- 숫자만 있는 배지(예: `3`)는 주변 문맥이 없으면 의미가 없습니다. `aria-label="읽지 않은 알림 3개"`처럼 이름을 붙입니다.
- 글자가 길어지면 줄바꿈하지 않고 늘어납니다. 짧게 씁니다.
