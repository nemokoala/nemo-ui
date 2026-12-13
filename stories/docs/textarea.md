## 언제 쓰나요

메모, 설명처럼 여러 줄을 입력받을 때 씁니다. 세 서비스에 모두 동기화되며 `@/components/ui/textarea`에서 가져옵니다(`@/components/ui/input`에서도 다시 내보냅니다).

라벨, 오류 연결 방법은 `Input`과 같습니다. 모양은 같은 필드 토큰(`--comp-field-*`)을 쓰고, 안쪽 위아래 여백·최소 높이·행간은 `--comp-textarea-*` 토큰이 정합니다.

## 기본 사용

```tsx
import { Textarea } from "@/components/ui/textarea";

<label htmlFor="memo">신청 메모</label>
<Textarea
  id="memo"
  value={memo}
  maxLength={100}
  onChange={(event) => setMemo(event.target.value)}
  aria-describedby="memo-count"
/>
<p id="memo-count">{memo.length} / 100자</p>
```

## props

`<textarea>`의 모든 속성을 그대로 전달합니다.

| prop                    | 의미                                                                                                                                                                                                                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `rows`                  | 처음 보이는 줄 수. 테마마다 높이를 정하는 방식이 다릅니다. ImageGen은 `field-sizing: content`라 지원 브라우저에서는 내용에 맞춰 자라고(최소 `--comp-textarea-min-h` 4rem) `rows`가 적용되지 않습니다. JukeRoom은 최소 5rem 위에서 `rows`를 따르고, NemoDrop은 최소 높이 없이 `rows`가 높이를 정합니다. |
| `maxLength`             | 입력할 수 있는 최대 글자 수. 남은 글자 수는 직접 표시하고 `aria-describedby`로 연결합니다.                                                                                                                                                                                                             |
| `disabled` / `readOnly` | `Input`과 같은 의미입니다.                                                                                                                                                                                                                                                                             |
| `aria-invalid`          | 오류 테두리와 링을 켭니다.                                                                                                                                                                                                                                                                             |

글자 수 제한이나 필수 여부는 문구로도 알려 주세요. `maxLength`만으로는 왜 더 입력되지 않는지 알 수 없습니다.
