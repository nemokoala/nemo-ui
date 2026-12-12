# Nemo UI

[Storybook 열기](https://nemokoala.github.io/nemo-ui/) · [두 테마 비교하기](https://nemokoala.github.io/nemo-ui/?path=/story/overview--playground)

ImageGen과 NemoDrop에서 사용하는 React 19 컴포넌트와 Tailwind CSS 4 테마입니다. Storybook 상단에서 서비스를 고르고 라이트와 다크 모드를 전환해 보세요. 같은 입력 폼에서 색상, 입력 높이, 카드 모서리가 바뀝니다.

| 기본 규격   | ImageGen          | NemoDrop          |
| ----------- | ----------------- | ----------------- |
| 강조색      | 바이올렛          | 코발트            |
| 기본 버튼   | 40px · 14px · 500 | 40px · 13px · 600 |
| 입력 높이   | 36px              | 48px              |
| 카드 모서리 | 14px              | 16px              |

## 둘러보기

- **Overview**에서 같은 폼을 네 가지 조합으로 확인합니다. **Tokens**는 실제 적용된 의미 색상과 CSS 값을 표시합니다.
- **Button**, **Input**, **Card** 등에서 기본값과 비활성, 오류 상태를 살펴봅니다. 폼 안에서는 `type="button"` 또는 `type="submit"`을 명시합니다. 링크는 `Button asChild`로 감쌉니다.
- **Examples**에서 대화상자를 열고 Esc로 닫아 보세요. 포커스가 열기 버튼으로 돌아옵니다. 선택 메뉴와 탭은 방향키로 이동합니다. 표에서는 정렬, 로딩, 데이터 없음, 오류와 재시도를 가상 데이터로 재현합니다.

## 로컬 실행

Node.js 24와 npm을 사용합니다.

```sh
npm ci
npm run storybook
```

[로컬 카탈로그](http://127.0.0.1:6007/)는 앱 서버와 DB 없이 동작합니다. 서비스의 폰트 파일을 포함하지 않아 설치된 글꼴에 따라 글자 폭이 달라질 수 있습니다.

## 공통 UI 구조

- `src/components/ui`에 공통 마크업과 키보드 동작을 둡니다. Button, Input, Textarea, Card의 JSX는 두 앱에 동일하게 반영됩니다. ImageGen은 Dialog, Select, Tabs, DataTable 등 13개 파일도 사용합니다. NemoDrop은 자체 상호작용이 있는 나머지 컴포넌트를 유지합니다.
- `src/themes/{imagen,nemodrop}/tokens.css`에서 원시 값과 라이트·다크 의미 토큰을 관리합니다. 앱별 기존 CSS 변수 이름은 유지하고 `bg-primary`, `text-foreground` 같은 Tailwind 역할 이름을 공유합니다.
- 각 테마의 `appearance.ts`에 크기, 간격과 변형별 클래스를 둡니다. Storybook은 `preview.css`에서 Tailwind에 연결하고 문서 전체에 테마를 적용해 포털까지 전환합니다. 앱은 기존 Tailwind 설정을 사용합니다.
- 호스트가 제공하는 `@/lib/utils`의 `cn`은 클래스 충돌을 처리하고 `@/lib/ui-slot`의 `Slot`은 해당 프로젝트의 Radix 패키지에 연결됩니다.

## 업데이트

소스 파일을 각 앱에 포함하므로 앱 빌드 시 이 저장소에 접근할 필요가 없습니다. 공통 코드는 여기에서 변경하고 예제를 함께 갱신합니다.

```sh
npm test
npm run typecheck
npm run build-storybook
```

공개 배포는 저장소 쓰기 권한이 있는 개인 GitHub 계정으로 npm run deploy를 실행합니다. 동기화 테스트, 타입 검사와 정적 빌드가 통과하면 결과물만 gh-pages 브랜치에 올립니다. GitHub Pages가 이 브랜치의 루트에서 게시합니다. npm run deploy -- --dry-run으로 푸시 없이 변경량을 확인할 수 있습니다. main에 푸시하는 것만으로는 웹사이트가 갱신되지 않습니다. 앱 반영은 각 프로젝트에서 별도로 실행합니다.

```sh
npm run ui:update
npm run ui:check
```

`ui:update`는 main의 커밋을 한 번 조회하고 `scripts/nemo-ui.mjs`가 지정한 파일만 가져옵니다. 로컬 원본은 `npm run ui:update -- --from ../nemo-ui`처럼 경로로 지정합니다. 대상 파일을 직접 수정하면 덮어쓰기 전에 중단합니다. `ui:check`는 네트워크 없이 파일의 SHA-256을 `nemo-ui.lock.json`과 비교합니다. 변경 파일과 잠금 파일은 함께 관리합니다.

새 서비스에 연결할 때는 스크립트의 대상 목록과 테마를 먼저 검토합니다. 빈 경로에서 시작할 경우 서비스의 잠금 파일을 `{"theme":"imagen","files":{}}`처럼 만들고 `node scripts/nemo-ui.mjs --theme imagen`으로 동기화합니다. 기존 파일에는 자동으로 덮어쓰지 않습니다. 앱의 전역 CSS에서 `styles/nemo.css`를 불러오고 해당 테마의 Tailwind 매핑과 의존성을 확인하세요.
