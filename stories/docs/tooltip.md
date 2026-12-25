## 언제 쓰나요

아이콘만 있는 버튼의 이름이나 짧은 보충 설명을 보여 줄 때 브라우저 기본 `title` 대신 씁니다. **손가락으로는 뜨지 않으므로** 꼭 알아야 할 내용은 화면에 직접 적습니다. **NemoDrop, JukeRoom, 네모 노트에 동기화**되며 ImageGen은 앱의 툴팁을 그대로 씁니다.

## 기본 사용

앱 전체를 `TooltipProvider`로 한 번 감쌉니다.

```tsx
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";

<TooltipProvider>
  <App />
</TooltipProvider>;

<Tooltip label="설정">
  <Button type="button" variant="ghost" size="icon" aria-label="설정">
    <SettingsIcon />
  </Button>
</Tooltip>;
```

메뉴의 trigger나 `DialogClose asChild` 안에 넣어도 됩니다. 받은 속성을 버튼에 넘깁니다.

## 핵심 props

| prop       | 기본값   | 의미                                                              |
| ---------- | -------- | ----------------------------------------------------------------- |
| `label`    | —        | 보여 줄 글                                                        |
| `describe` | `false`  | 버튼 이름에 없는 내용이면 켭니다. `aria-describedby`로 연결합니다. |
| `side`     | `bottom` | 뜨는 쪽. 자리가 없으면 반대쪽에 뜹니다.                           |

## 접근성

- 아이콘 버튼에는 `aria-label`도 적습니다. 툴팁은 버튼 이름을 대신하지 않습니다.
- 키보드로 포커스를 옮기면 바로 뜨고 **Esc**로 닫습니다. 마우스로 메뉴나 대화상자를 닫아 포커스가 돌아온 때에는 뜨지 않습니다.
- 비활성 버튼에는 뜨지 않습니다. 비활성인 이유는 근처에 글로 적습니다.
