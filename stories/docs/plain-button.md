## 언제 쓰나요

`Button`의 변형으로 담기지 않는 모양의 클릭 영역에 씁니다. 썸네일 확대, 업로드 영역, 캐러셀 점, 표 머리글 정렬 같은 곳입니다. 모양은 쓰는 쪽 `className`이 정합니다. **ImageGen에만 동기화**되며 `@/components/ui/plain-button`에서 가져옵니다.

`div`나 `span`에 `onClick`을 다는 대신 이것을 쓰면 다음이 보장됩니다.

- 키보드로 포커스하고 Enter·Space로 누를 수 있습니다(네이티브 `<button>`).
- 포커스 링(`focus-visible`)과 비활성 커서가 붙습니다.
- `type` 기본값이 `"button"`이라 폼 안에서도 제출하지 않습니다.

## 기본 사용

```tsx
import { PlainButton } from "@/components/ui/plain-button";

<PlainButton
  className="overflow-hidden rounded-lg"
  aria-label="사진 크게 보기"
  onClick={() => openViewer(photo.id)}
>
  <img src={photo.thumb} alt="" />
</PlainButton>;
```

## 고르는 기준

| 상황                           | 쓸 것                                         |
| ------------------------------ | --------------------------------------------- |
| 일반적인 글자·아이콘 버튼      | `Button`                                      |
| 요청 중 표시가 필요한 버튼     | `LoadingButton`                               |
| 다른 페이지로 이동             | `<a>`·`Link` (버튼 모양이면 `Button asChild`) |
| 모양이 정해지지 않은 클릭 영역 | `PlainButton`                                 |

## 접근성

- 안에 글자가 없으면 `aria-label`로 동작 이름을 붙입니다. 위 예처럼 이미지는 `alt=""`로 두고 버튼에 이름을 줍니다.
- 선택 상태가 있는 타일은 `aria-pressed`로 알려 줍니다.
- 모양을 직접 정하므로 누를 수 있다는 것이 보이도록 hover·선택 스타일을 함께 줍니다.
