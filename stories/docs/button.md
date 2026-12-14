## 언제 쓰나요

누르면 그 자리에서 동작이 실행되는 곳에 씁니다. 저장, 제출, 삭제, 대화상자 열기 같은 동작입니다.

| 상황                                                  | 쓸 것                                  |
| ----------------------------------------------------- | -------------------------------------- |
| 화면의 주 동작 하나                                   | `Button` (`variant="default"`)         |
| 취소·닫기·보조 동작                                   | `variant="outline"` 또는 `"secondary"` |
| 툴바처럼 테두리 없이 가볍게                           | `variant="ghost"`                      |
| 되돌리기 어려운 삭제                                  | `variant="destructive"`                |
| 다른 페이지로 이동                                    | `asChild`로 `<a>`나 `Link`를 감쌈      |
| 서버 요청 중 표시가 필요한 제출                       | `LoadingButton`                        |
| 썸네일·업로드 영역처럼 모양이 정해지지 않은 클릭 영역 | `PlainButton`                          |

세 서비스(ImageGen, NemoDrop, JukeRoom)에 모두 동기화됩니다. 앱에서는 `@/components/ui/button`에서 가져옵니다.

JukeRoom의 기본 버튼은 밝은 배경에서 짙은 오렌지와 흰 글자, 어두운 배경에서 밝은 오렌지와 차콜 글자를 씁니다. 재생처럼 주요 동작에는 기본 버튼을, 보조 동작에는 outline을 선택하세요.

### 공통 외형 선택

좋아요처럼 선택된 반응은 테마의 `--comp-button-reaction-fg`로 표시합니다. 버튼에 `variant="reaction"`과 `aria-pressed`를 지정합니다. 보조 아이콘은 `muted`, 삭제 같은 보조 동작은 `danger-ghost`, 떠 있는 주 동작은 `floating`, 이미지 위의 반투명 동작은 `glass`를 씁니다. 둥근 외곽은 `shape="round"`로 선택합니다. 서비스별 브랜드 버튼에는 해당 앱의 전용 컴포넌트를 사용합니다.

## 기본 사용

```tsx
import { Button } from "@/components/ui/button";

<Button onClick={save}>저장</Button>
<Button type="button" variant="outline" onClick={close}>
  취소
</Button>
```

`Button`은 `type`을 따로 정하지 않습니다. 폼 안에 둔 버튼은 HTML 기본값인 `submit`이 되므로, 제출 버튼이 아니면 `type="button"`을 적어 주세요.

## 핵심 props

| prop         | 기본값      | 값과 의미                                                                                                                                                                        |
| ------------ | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`    | `"default"` | `default` 주 동작 · `secondary` 보조 · `outline` 테두리 · `ghost` 배경 없음 · `soft` 약한 강조(선택됨) · `destructive` 위험 · `link` 글자 링크 · `overlay` 사진·어두운 스크림 위 |
| `size`       | `"default"` | 글자 버튼 `xs` `sm` `default` `lg`, 아이콘만 있는 정사각형 `icon-xs` `icon-sm` `icon` `icon-lg`                                                                                  |
| `asChild`    | `false`     | `true`이면 버튼 대신 자식 요소에 스타일과 props를 넘깁니다. 링크에 씁니다.                                                                                                       |
| 그 밖의 속성 | —           | `type`, `disabled`, `onClick`, `aria-*` 등 `<button>` 속성을 그대로 전달합니다.                                                                                                  |

높이·글자 크기·모서리는 테마의 `--comp-control-*`, `--comp-button-*` 토큰이 정합니다. 서비스마다 크기가 달라 보이는 것은 의도한 차이입니다.

## 아이콘과 링크

```tsx
// 아이콘만 있는 버튼은 동작 이름을 aria-label로 붙입니다.
<Button size="icon" variant="ghost" aria-label="곡 추가">
  <Plus aria-hidden />
</Button>

// 글자와 아이콘을 함께 쓰면 svg 크기와 간격은 자동으로 맞춰집니다.
<Button>
  <Plus aria-hidden /> 곡 추가
</Button>

// 이동은 링크로 렌더합니다. Next.js라면 <Link>를 감싸면 됩니다.
<Button asChild variant="outline">
  <a href="/help">도움말</a>
</Button>
```

## 상태와 접근성

- **비활성**: `disabled`를 주면 누를 수 없고 키보드 포커스도 받지 않습니다. 왜 누를 수 없는지 옆에 글로 알려 주세요.
- **요청 중**: `Button`에는 로딩 상태가 없습니다. `LoadingButton`의 `loading`을 쓰면 너비와 이름을 유지한 채 중복 제출을 막습니다.
- **포커스**: 키보드로 이동하면 테마의 포커스 링(`--comp-focus-ring-*`)이 보입니다. `outline-none` 같은 클래스로 지우지 마세요.
- **overlay**: 글자가 흰색이므로 사진이나 어두운 배경 위에서만 씁니다. 일반 면에서는 `ghost`를 씁니다.
- **link**: 모양만 링크입니다. 실제 이동이면 `asChild`로 `<a>`를 렌더해야 새 탭 열기와 주소 복사가 됩니다.

입력 옆의 버튼에는 `size="field"`, 기본 버튼과 같은 높이의 아이콘 버튼에는 `size="icon-control"`을 사용합니다.

작은 글자의 강조 버튼에는 라이트와 다크에서 대비를 유지하는 `variant="solid"`를 사용합니다. 떠 있는 버튼과 같은 배경색을 쓰고 그림자는 추가하지 않습니다.
