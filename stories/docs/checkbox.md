## 언제 쓰나요

여러 항목 중 원하는 것을 골라 두었다가 저장·제출할 때 씁니다. **ImageGen에만 동기화**되며 `@/components/ui/checkbox`에서 가져옵니다.

| 고를 것    | 상황                                                               |
| ---------- | ------------------------------------------------------------------ |
| `Checkbox` | 목록에서 여러 개 선택, 동의 항목, 저장 버튼을 눌러야 반영되는 선택 |
| `Switch`   | 누르는 즉시 켜지고 꺼지는 설정 하나                                |

## 기본 사용

```tsx
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

<div className="flex items-center gap-2">
  <Checkbox
    id="hide-explicit"
    checked={hideExplicit}
    onCheckedChange={(value) => setHideExplicit(value === true)}
  />
  <Label htmlFor="hide-explicit">청소년 이용 불가 곡 숨기기</Label>
</div>;
```

Radix Checkbox를 감싼 컴포넌트입니다. 화면에는 `role="checkbox"`인 `<button>`이 그려지고, 폼 안에 있으면 같은 값을 가진 숨은 입력이 함께 제출됩니다.

## 핵심 props

| prop                          | 기본값  | 의미                                                                                              |
| ----------------------------- | ------- | ------------------------------------------------------------------------------------------------- |
| `checked`                     | —       | 제어 모드의 값. `true`, `false`, `"indeterminate"`                                                |
| `defaultChecked`              | —       | 비제어 모드의 처음 값                                                                             |
| `onCheckedChange`             | —       | `(checked: boolean \| "indeterminate") => void`. 위 예처럼 `=== true`로 바꿔 저장하면 안전합니다. |
| `disabled`                    | `false` | 바꿀 수 없고 포커스도 받지 않습니다.                                                              |
| `name` / `value` / `required` | —       | 폼 제출용. `value` 기본값은 `"on"`입니다.                                                         |

## 접근성

- 라벨은 `Label`(또는 `<label>`)의 `htmlFor`로 `id`를 가리켜 연결합니다. 라벨을 눌러도 전환됩니다.
- 키보드: Tab으로 이동하고 **Space**로 전환합니다. Enter로는 전환되지 않습니다.
- 묶음에는 제목을 붙입니다. 예: `<fieldset>`과 `<legend>`, 또는 `role="group"`과 `aria-labelledby`.
- 오류는 `aria-invalid`로 테두리를 바꾸고, 문구를 `aria-describedby`로 연결합니다.
