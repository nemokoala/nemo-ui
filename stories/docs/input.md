## 언제 쓰나요

한 줄 텍스트를 입력받을 때 씁니다. 여러 줄이면 `Textarea`, 정해진 목록에서 고르면 `Select`(ImageGen)를 씁니다. 세 서비스에 모두 동기화되며 `@/components/ui/input`에서 가져옵니다.

`Input`은 `<input>` 하나만 그립니다. 라벨과 오류 문구는 포함하지 않으므로 아래처럼 직접 연결합니다.

JukeRoom에서는 한 줄 입력창과 버튼이 같은 캡슐형 모서리를 사용합니다. 여러 줄을 입력하는 `Textarea`는 12px 반경을 유지합니다.

## 라벨 연결

```tsx
import { Input } from "@/components/ui/input";

<label htmlFor="room-name">방 이름</label>
<Input id="room-name" name="roomName" placeholder="예: 금요일 밤 플레이리스트" />
```

ImageGen에서는 `@/components/ui/label`의 `Label`을 같은 방식(`htmlFor`)으로 쓸 수 있습니다. 라벨을 화면에 둘 수 없을 때만 `aria-label`을 씁니다. `placeholder`는 라벨을 대신하지 않습니다.

## 오류 표시

```tsx
const invalid = name.trim().length < 2;

<label htmlFor="display-name">표시 이름</label>
<Input
  id="display-name"
  value={name}
  onChange={(event) => setName(event.target.value)}
  aria-invalid={invalid}
  aria-describedby="display-name-error"
/>
{invalid && <p id="display-name-error">두 글자 이상 입력하세요.</p>}
```

- `aria-invalid`가 참이면 테마의 오류 테두리와 링이 그려집니다. 오류 색은 이 속성으로만 바뀝니다.
- 오류일 때 라벨은 기본색을 유지합니다. 빨간색은 테두리와 오류 문구에만 씁니다.
- 오류 문구는 `aria-describedby`로 입력칸과 연결해야 스크린 리더가 함께 읽습니다. 색만으로 오류를 알리지 마세요.
- 제출할 때 한꺼번에 알려야 하면 문구에 `role="alert"`를 줄 수 있습니다. 입력 중 매번 읽히지 않게 주의합니다.

## props

`<input>`의 모든 속성을 그대로 전달합니다. 자주 쓰는 것만 정리했습니다.

| prop           | 의미                                                                          |
| -------------- | ----------------------------------------------------------------------------- |
| `type`         | 기본은 브라우저 기본값(`text`). `email`, `password`, `search` 등              |
| `disabled`     | 수정·포커스 불가, 흐리게 표시. 값은 폼 제출에서 빠집니다.                     |
| `readOnly`     | 포커스·복사는 되지만 수정 불가. 값은 제출됩니다.                              |
| `aria-invalid` | 오류 모양을 켭니다.                                                           |
| `className`    | 너비 등 배치만 덧붙입니다. 높이·글자 크기는 `--comp-field-*` 토큰이 정합니다. |

입력칸과 같은 모양의 다른 요소가 필요하면 같은 파일에서 내보내는 `fieldClassName`을 `className`에 씁니다.
