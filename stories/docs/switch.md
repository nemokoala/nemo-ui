## 언제 쓰나요

누르는 즉시 적용되는 켜기·끄기 설정에 씁니다. 저장 버튼을 눌러야 반영되는 선택이라면 `Checkbox`가 맞습니다. **ImageGen에만 동기화**되며 `@/components/ui/switch`에서 가져옵니다.

## 기본 사용

```tsx
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

<div className="flex items-center gap-2">
  <Switch id="autoplay" checked={autoplay} onCheckedChange={setAutoplay} />
  <Label htmlFor="autoplay">자동 재생</Label>
</div>;
```

Radix Switch를 감싼 컴포넌트로, `role="switch"`인 `<button>`이 그려집니다. 켜짐·꺼짐은 `aria-checked`로 전달되므로 라벨 문구는 상태에 따라 바꾸지 않습니다(「자동 재생 켜기」/「끄기」로 바꾸지 않음).

## 핵심 props

| prop                          | 기본값  | 의미                                                                 |
| ----------------------------- | ------- | -------------------------------------------------------------------- |
| `checked`                     | —       | 제어 모드의 값(`boolean`)                                            |
| `defaultChecked`              | —       | 비제어 모드의 처음 값                                                |
| `onCheckedChange`             | —       | `(checked: boolean) => void`                                         |
| `disabled`                    | `false` | 바꿀 수 없고 포커스도 받지 않습니다. 이유를 근처에 글로 알려 주세요. |
| `name` / `value` / `required` | —       | 폼 제출용. `value` 기본값은 `"on"`입니다.                            |

## 접근성

- 라벨은 `htmlFor`로 연결합니다. 라벨을 눌러도 전환됩니다.
- 키보드: Tab으로 이동하고 **Space**(또는 Enter)로 전환합니다.
- 서버 요청이 실패하면 상태를 되돌리고 실패를 글로 알려 줍니다. 낙관적으로 먼저 바꾸는 경우 특히 주의합니다.
