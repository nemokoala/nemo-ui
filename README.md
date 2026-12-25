# Nemo UI

[Storybook 열기](https://storybook.nemokoala.com/) · [테마 비교하기](https://storybook.nemokoala.com/?path=/story/overview--playground)

ImageGen, NemoDrop, JukeRoom, 네모 노트가 함께 쓰는 React 19 컴포넌트와 Tailwind CSS 4 테마입니다. Storybook 상단에서 서비스를 고르고 라이트와 다크 모드를 전환해 보세요. 같은 입력 폼에서 색상, 입력 높이, 카드 모서리가 바뀝니다.

| 기본 규격   | ImageGen          | NemoDrop          | JukeRoom                   |
| ----------- | ----------------- | ----------------- | -------------------------- |
| 강조색      | 바이올렛          | 코발트            | 오렌지 (오프화이트·차콜 면)|
| 기본 버튼   | 40px · 14px · 500 | 40px · 13px · 600 | 40px · 14px · 600 · 알약형 |
| 입력 높이   | 36px              | 48px              | 40px                       |
| 카드 모서리 | 14px              | 16px              | 16px                       |

네모 노트(`nemonote`)는 강조색만 잉크 블루이고 나머지 규격은 JukeRoom과 같습니다. 모양 파일(`appearance.ts`)은 JukeRoom 것을 그대로 받으므로 JukeRoom의 모양을 바꾸면 네모 노트도 함께 바뀝니다. `tokens.css`는 따로 있습니다.

## 둘러보기

- **Overview**에서 같은 폼을 여덟 가지 조합(네 서비스 × 라이트·다크)으로 확인합니다.
- **Tokens › 3계층 구조**는 현재 테마의 원시 → 의미 → 컴포넌트 토큰과 선언, 실제 적용 값을 표로 보여 줍니다. 호환 별칭도 함께 표시합니다.
- **Button › 모든 변형과 크기**, **Input › 입력과 여러 줄 입력**, **Card › 구성 요소**에서 변형·크기·오류·비활성 상태를 한 화면에서 봅니다. **Card › 부분 다크 영역**은 라이트 화면 안의 `dark` 영역에서도 토큰이 다크 값으로 바뀌는지 확인합니다.
- 폼 안에서는 `type="button"` 또는 `type="submit"`을 명시합니다. 링크는 `Button asChild`로 감쌉니다.
- **Examples**에서 대화상자를 열고 Esc로 닫아 보세요. 포커스가 열기 버튼으로 돌아옵니다. 선택 메뉴와 탭은 방향키로 이동합니다. 표에서는 정렬, 로딩, 데이터 없음, 오류와 재시도를 가상 데이터로 재현합니다.

## 로컬 실행

Node.js 24와 npm을 사용합니다.

```sh
npm ci
npm run storybook
```

[로컬 카탈로그](http://127.0.0.1:6007/)는 앱 서버와 DB 없이 동작합니다. 서비스의 폰트 파일을 포함하지 않아 설치된 글꼴에 따라 글자 폭이 달라질 수 있습니다.

## 토큰 구조

각 테마의 `src/themes/<theme>/tokens.css`가 앱의 `styles/nemo.css`가 됩니다. 토큰은 원시 → 의미 → 컴포넌트의 3계층이고, 같은 파일 끝에 앱 호환용 별칭을 덧붙입니다. 별칭은 계층이 아니며 값을 따로 갖지 않습니다.

| 계층     | 이름                                                                                                                                                                                    | 규칙                                                                                            |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 원시     | `--ref-*`                                                                                                                                                                               | 값 자체. 서비스마다 이름이 다르고 컴포넌트에서 쓰지 않습니다.                                   |
| 의미     | `--sys-color-*`, `--sys-radius-*`, `--sys-text-*`, `--sys-shadow-*`, `--sys-motion-*`                                                                                                   | 모든 서비스가 같은 이름을 씁니다. 라이트·다크는 여기서만 갈립니다.                                |
| 컴포넌트 | `--comp-control-*`, `--comp-button-*`, `--comp-field-*`, `--comp-textarea-*`, `--comp-panel-*`, `--comp-card-*`, `--comp-dialog-*`, `--comp-badge-*`, `--comp-tabs-*`, `--comp-tooltip-*`, `--comp-toast-*` | Button·Input·Textarea·Card·Dialog·Badge·Tabs·Tooltip·Toast의 높이, 여백, 글자, 모서리, 그림자, 주요 색. |

호환 별칭(`--primary`, `--palette-*` 등)은 앱의 기존 사용처를 위해서만 둡니다. 모두 `var(--sys-*)` 또는 `var(--ref-*)`를 가리킬 뿐 값을 직접 갖지 않으므로, 값은 3계층에서만 관리합니다. 새 코드는 `--sys-*`, `--comp-*`를 씁니다. 별칭 목록은 테마마다 `contract.json`의 `aliases`에 있습니다.

- 공통 키 목록은 `src/tokens/contract.json`입니다. 모든 테마는 의미·컴포넌트 키를 빠짐없이 같은 이름으로 정의해야 하며, 테스트가 이를 확인합니다.
- 다른 토큰을 참조하는 의미·컴포넌트·호환 토큰은 `:root, .dark`에 선언합니다. 일부 영역에만 `dark` 클래스를 붙여도 그 안에서 다시 계산됩니다.
- 참조 방향은 원시 → 의미 → 컴포넌트입니다. 반대 방향이나 없는 이름을 가리키면 테스트가 실패합니다.
- 제품 전용 토큰(사이드바, 차트, 브랜드 띠 등)은 각 앱에 둡니다.

## 공통 UI 구조

- `src/components/ui`에 공통 마크업과 키보드 동작을 둡니다. JSX에는 서비스 분기가 없습니다. Button, Input, Textarea, Card, Badge, Dialog, Tabs, Toaster(sonner)는 모든 앱에 같은 파일로 들어갑니다. ImageGen은 Select, DataTable 등 9개 파일도 사용합니다. DropdownMenu는 ImageGen과 네모 노트에 들어갑니다. Tooltip은 ImageGen을 뺀 나머지 앱에 들어갑니다. ImageGen은 사이드바가 쓰는 앱의 툴팁을 유지합니다.
- `src/components/ui/appearance-base.ts`에 모든 테마가 함께 쓰는 Button·Input·Textarea·Card·Dialog·Badge 스타일(variant, size, hover, 포커스)을 둡니다. 크기·모서리·글자·색은 `--comp-*`와 `--sys-*`로 읽으므로 값을 바꿀 때는 `tokens.css`만 고칩니다. 모든 앱에 같은 파일로 들어갑니다.
- 각 테마의 `src/themes/<theme>/appearance.ts`는 공통 스타일에 서비스 고유 클래스만 덧붙입니다. ImageGen의 `dark:` 우선순위, NemoDrop·JukeRoom의 눌림 표현과 링크 여백이 여기에 있습니다. 공통 파일은 클래스를 빼거나 서비스로 분기하지 않으므로, 한 테마에만 없는 클래스는 공통에 넣지 않습니다. 모든 테마의 variant·size와 슬롯 이름은 같아야 하며 타입 검사와 테스트가 확인합니다.
- Storybook은 `src/components/ui/appearance.ts`로 모든 테마를 전환하고, 각 테마의 `preview.css`에서 앱과 같은 Tailwind 매핑을 씁니다. 문서 전체에 테마를 적용해 포털까지 전환합니다.
- 호스트가 제공하는 `@/lib/utils`의 `cn`은 클래스 충돌을 처리합니다. Radix는 모든 앱이 `radix-ui` 통합 패키지에서 가져옵니다(`import { Dialog, Slot } from "radix-ui"`). 개별 `@radix-ui/react-*` 패키지만 있는 앱은 `radix-ui`를 먼저 설치합니다.

## 검사

```sh
npm test               # 토큰 계약, 기존 값 보존, 테마별 클래스 우선순위, 동기화 회귀
npm run typecheck      # 모든 테마의 API 일치 포함
npm run build-storybook
```

공개 배포는 저장소 쓰기 권한이 있는 개인 GitHub 계정으로 npm run deploy를 실행합니다. 동기화 테스트, 타입 검사와 정적 빌드가 통과하면 결과물만 gh-pages 브랜치에 올립니다. GitHub Pages가 이 브랜치의 루트에서 게시합니다. npm run deploy -- --dry-run으로 푸시 없이 변경량을 확인할 수 있습니다. main에 푸시하는 것만으로는 웹사이트가 갱신되지 않습니다.

PR과 main 푸시마다 GitHub Actions(`.github/workflows/check.yml`)가 동기화 테스트, 타입 검사, Storybook 정적 빌드, 접근성 검사를 돌립니다. 배포는 하지 않습니다.

- **접근성 검사** (`npm run a11y`): 빌드된 Storybook의 모든 스토리를 모든 테마의 라이트·다크로 열어 axe-core(WCAG 2.1 A·AA)로 검사합니다. `tests/a11y-baseline.json`은 이미 알고 있는 위반(색 대비)의 개수이고, 이보다 늘면 실패합니다. 위반을 줄였으면 `npm run a11y -- --update`로 기준선을 낮춥니다.
- **화면 비교** (`.github/workflows/visual.yml`): PR마다 기준 브랜치와 PR을 같은 러너에서 빌드해 스토리 화면을 찍고 견줍니다. 기준 이미지는 저장하지 않습니다. 1px 이내로 밀린 차이는 같다고 봅니다. 화면이 달라지면 실패하고 `visual-diff` 아티팩트에 전·후·차이 이미지를 남깁니다. 의도한 변경이면 PR에 `visual-change` 라벨을 붙입니다. 라벨이 붙어 있는 동안에는 뒤따르는 푸시의 화면 변경도 통과하므로, 푸시를 더 할 때는 요약의 달라진 화면 목록을 다시 확인합니다.
- 로컬에서 돌릴 때는 `npm run build-storybook` 뒤에 실행합니다. Playwright 브라우저를 받지 않았다면 `PLAYWRIGHT_CHANNEL=chrome`으로 설치된 Chrome을 씁니다.

## 앱에 반영하기

소스 파일을 각 앱에 포함하므로 앱 빌드 시 이 저장소에 접근할 필요가 없습니다. 테마별 대상 파일은 `nemo-ui.json`에 있습니다.

| 테마     | 관리 파일 | 위치                                                                                                                                                    |
| -------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| imagen   | 25개      | `components/ui/*` 21개, `styles/nemo.css`, `scripts/nemo-ui.mjs`                                                                                        |
| nemodrop | 16개      | `components/ui/{button,input,textarea,card,badge,dialog,tabs,tooltip,sliding-indicator,sonner,appearance,appearance-base}`, `styles/nemo.css`, 스크립트         |
| jukeroom | 16개      | `src/components/ui/{button,input,textarea,card,badge,dialog,tabs,tooltip,sliding-indicator,sonner,appearance,appearance-base}`, `src/styles/nemo.css`, 스크립트 |
| nemonote | 17개      | jukeroom과 같은 위치에 `dropdown-menu`를 더함 |

```sh
npm run ui:update                       # 원격 main의 한 커밋에서 가져오기
npm run ui:update -- --from ../nemo-ui  # 로컬 원본에서 가져오기
npm run ui:check                        # 네트워크 없이 잠금 파일과 비교
```

- 모든 파일을 같은 커밋에서 받고, 잠금 파일(`nemo-ui.lock.json`)에 SHA-256과 구조 버전, 출처를 기록합니다. 변경 파일과 잠금 파일은 함께 커밋합니다.
- 관리 파일을 직접 고쳤으면 덮어쓰기 전에 중단합니다. 쓰는 도중 실패하면 이번에 쓴 파일을 되돌립니다.
- 원본의 구조 버전이 잠금 파일보다 낮으면 받지 않습니다. 로컬 원본으로 올린 뒤 아직 원격 main이 예전 구조일 때 `ui:update`가 되돌리지 않도록 막습니다. 스크립트보다 높은 버전이면 스크립트를 먼저 바꾸라고 안내합니다.
- `scripts/nemo-ui.mjs`도 관리 파일이라 다음부터는 함께 갱신됩니다.
- 원본에 관리 파일이 늘어도 구조 버전이 같으면 `ui:update`만으로 받습니다. 다만 새로 관리하게 된 파일과 같은 이름의 파일이 앱에 이미 있으면 멈춥니다. NemoDrop·JukeRoom의 `badge.tsx`, `dialog.tsx`, `tabs.tsx`, `sonner.tsx`와 ImageGen의 `dropdown-menu.tsx`가 그렇습니다. 차이를 확인한 뒤 `--adopt`로 넘겨받습니다.

### 공통 외형 검사

위 파일 수에는 모든 테마에 배포되는 `scripts/check-ui-overrides.mjs`와 `scripts/check-ui-overrides.test.mjs`가 포함됩니다. 이 저장소가 두 파일의 원본입니다. 앱에 별도 검사기를 만들거나 동기화된 파일을 수정하지 마세요.

- 기존 v2 앱은 최초 한 번만 `npm run ui:update`를 두 차례 실행합니다. 첫 실행에서 업데이트기가 바뀌고 두 번째 실행에서 검사기도 관리 대상이 됩니다. 같은 경로의 기존 구현은 차이를 검토한 뒤에만 `--adopt`를 사용합니다.
- 각 앱은 postcss, postcss-selector-parser, typescript를 개발 의존성으로 둡니다. 해시 검사 뒤 `node scripts/check-ui-overrides.mjs`를 실행하고 `node --test scripts/check-ui-overrides.test.mjs`로 규칙을 검증합니다. Agent Kit의 편집 훅도 같은 검사기를 사용합니다.
- 공통 CSS 변수 재정의와 공통 컴포넌트의 색·높이·패딩·글꼴·테두리·그림자 변경을 검사합니다. 너비, 위치, 바깥 여백과 Skeleton의 모양, PlainButton의 제품별 외형은 허용합니다. 정적 검사로 확인할 수 없는 동적 클래스나 래퍼는 화면 검증과 리뷰에서 확인합니다.

### v1에서 올리기 (기존 19개·6개 관리 앱)

```sh
cp ../nemo-ui/scripts/nemo-ui.mjs scripts/nemo-ui.mjs
npm run ui:update -- --from ../nemo-ui
npm run ui:check
```

스크립트를 먼저 바꾸지 않으면 예전 스크립트가 관리하지 않던 `scripts/nemo-ui.mjs`가 달라 중단합니다. ImageGen은 `--palette-*`와 `--primary` 같은 기존 이름을 호환 별칭으로 계속 쓸 수 있습니다.

### 새 서비스에 연결하기

잠금 파일이 없으면 지정한 테마로 새로 만듭니다. 같은 이름의 기존 파일이 있으면 덮어쓰지 않고 목록을 보여 줍니다. 내용을 확인한 뒤 `--adopt`를 주면 그 파일들을 넘겨받습니다. git diff로 바뀐 내용을 확인하세요.

```sh
mkdir -p scripts && cp ../nemo-ui/scripts/nemo-ui.mjs scripts/
node scripts/nemo-ui.mjs --theme jukeroom --from ../nemo-ui           # 기존 파일 목록 확인
node scripts/nemo-ui.mjs --theme jukeroom --from ../nemo-ui --adopt   # 넘겨받기
```

앱의 전역 CSS에서 `styles/nemo.css`를 가장 먼저 불러오고, 테마의 Tailwind 매핑과 `@/lib/utils`, `radix-ui` 패키지를 확인하세요.

### 입력과 카드 조합

- `Textarea`의 `embedded`는 포커스를 표시하는 `focus-within` 컨테이너 안에서만 사용합니다. 최소 높이는 `size`의 sm, md, lg, xl, 2xl, 3xl 중에서 선택합니다.
- 이미지 카드는 `media`, 옅은 배경은 `subtle`, 내부에서 여백을 정하는 강조 카드는 `raised`를 씁니다. 표는 `spacing="relaxed"`로 좌우 여백을 늘리고 합계 셀에 `emphasis`를 적용합니다.
