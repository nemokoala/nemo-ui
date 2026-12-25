## 언제 쓰나요

`...` 버튼처럼 한 대상에 할 수 있는 동작을 모아 둘 때 씁니다. 값을 고르는 입력에는 Select를 씁니다. 헤더의 언어 선택처럼 고르는 즉시 적용되는 설정은 라디오 항목으로 만듭니다. **ImageGen과 네모 노트에 동기화**됩니다.

## 기본 사용

```tsx
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button type="button" variant="ghost" size="icon" aria-label="노트 메뉴">
      <MoreHorizontalIcon />
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem onSelect={pin}>맨 위에 고정</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive" onSelect={trash}>
      휴지통으로 옮기기
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>;
```

## 하나만 고르는 항목

고른 항목 앞에 체크가 뜹니다. `DropdownMenuLabel`은 묶음과 자동으로 이어지지 않으므로, 스크린 리더가 읽을 묶음 이름은 `DropdownMenuRadioGroup`에 `aria-label`로 적습니다. 이미 고른 항목을 다시 눌러도 `onValueChange`가 불리므로, 같은 값이면 호출부에서 건너뜁니다.

```tsx
<DropdownMenuContent>
  <DropdownMenuLabel>언어</DropdownMenuLabel>
  <DropdownMenuRadioGroup
    aria-label="언어"
    value={locale}
    onValueChange={changeLocale}
  >
    <DropdownMenuRadioItem value="ko">한국어</DropdownMenuRadioItem>
    <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
  </DropdownMenuRadioGroup>
</DropdownMenuContent>
```

## 핵심 props

| 컴포넌트              | prop       | 기본값    | 의미                                         |
| --------------------- | ---------- | --------- | -------------------------------------------- |
| `DropdownMenuContent` | `align`    | `end`     | 버튼의 어느 쪽 끝에 맞출지                   |
| `DropdownMenuItem`    | `variant`  | `default` | 지우기처럼 위험한 동작은 `destructive`       |
| `DropdownMenuItem`    | `onSelect` | —         | 누르거나 **Enter**로 골랐을 때 실행할 동작   |

## 움직임

버튼 쪽에서 `--sys-motion-fast` 동안 펼쳐지고 접힙니다. 기기의 동작 줄이기 설정을 켜면 바로 뜨고 바로 사라집니다. `onCloseAutoFocus`는 접히는 움직임이 끝난 뒤에 불립니다.

## 접근성

- 아이콘만 있는 버튼에는 `aria-label`을 적습니다.
- 방향키로 옮기고 **Esc**로 닫습니다. 닫으면 포커스가 버튼으로 돌아옵니다.
