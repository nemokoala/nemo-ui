## 언제 쓰나요

처음 데이터를 불러오는 동안 콘텐츠 자리를 같은 크기로 잡아 두어 화면이 튀지 않게 할 때 씁니다. 버튼의 요청 중 상태는 `LoadingButton`, 표의 로딩은 `DataTable`의 `isLoading`을 씁니다. **ImageGen에만 동기화**되며 `@/components/ui/skeleton`에서 가져옵니다.

`Skeleton`은 크기가 없는 `<div>`입니다. 높이·너비·모양은 `className`으로 정합니다.

## 기본 사용

```tsx
import { Skeleton } from "@/components/ui/skeleton";

<ul aria-busy={loading} aria-label="신청곡">
  {loading
    ? Array.from({ length: 3 }, (_, index) => (
        <li key={index} className="flex items-center gap-3" aria-hidden>
          <Skeleton className="size-10 rounded-full" />
          <Skeleton className="h-4 w-48" />
        </li>
      ))
    : tracks.map((track) => <li key={track.id}>{track.title}</li>)}
</ul>;
```

## 주의할 점

- 자리 표시일 뿐이므로 `aria-hidden`을 주고, 감싸는 영역에 `aria-busy`를 둡니다. 필요하면 「불러오는 중」 문구를 `role="status"`로 함께 둡니다.
- 실제 콘텐츠와 비슷한 크기·개수로 그립니다. 너무 많이 그리면 로딩이 끝날 때 화면이 크게 줄어듭니다.
- 반짝임은 앱 CSS의 `@keyframes shimmer`를 씁니다. 새 앱에 옮길 때는 이 키프레임도 함께 정의합니다(ImageGen은 `app/globals.css`에 있습니다).
