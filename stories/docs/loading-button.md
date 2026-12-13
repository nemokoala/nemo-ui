## 언제 쓰나요

누른 뒤 서버 응답을 기다리는 동작(저장, 제출, 결제 요청 등)에 씁니다. **ImageGen에만 동기화**되며 `@/components/ui/loading-button`에서 가져옵니다.

`loading`이 참이면 다음이 자동으로 적용됩니다.

- `disabled`가 되어 다시 누를 수 없습니다(중복 제출 방지).
- `aria-busy="true"`가 붙고, 문구는 그대로 둔 채 투명하게 가리고 회전 아이콘을 겹쳐 그립니다. 그래서 버튼 너비와 접근 가능한 이름이 바뀌지 않습니다.

## 기본 사용

```tsx
import { LoadingButton } from "@/components/ui/loading-button";

const [saving, setSaving] = useState(false);

async function save() {
  setSaving(true);
  try {
    await saveSettings();
  } finally {
    setSaving(false);
  }
}

<LoadingButton loading={saving} onClick={save}>
  저장
</LoadingButton>;
```

폼 제출 버튼으로 쓸 때는 `type="submit"`을 직접 줍니다. `LoadingButton`의 `type` 기본값은 `"button"`입니다.

## 핵심 props

| prop                 | 기본값          | 의미                                                           |
| -------------------- | --------------- | -------------------------------------------------------------- |
| `loading`            | 필수            | 요청 중 여부                                                   |
| `type`               | `"button"`      | 폼 제출이면 `"submit"`                                         |
| `disabled`           | —               | `loading`과 별개로 비활성. 둘 중 하나라도 참이면 비활성입니다. |
| `variant`, `size` 등 | `Button`과 같음 | `asChild`만 받지 않습니다.                                     |

## 주의할 점

- 결과(성공·실패)는 버튼이 알려 주지 않습니다. 완료 메시지나 오류 문구를 따로 보여 주고, 필요하면 `role="status"`로 읽히게 합니다.
- 로딩 중에는 버튼이 비활성이라 키보드 포커스가 버튼에서 빠질 수 있습니다. 완료 후 다음 동작으로 포커스를 옮길지 정해 두세요.
