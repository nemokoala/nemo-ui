import {
  createContext,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { addons } from "storybook/preview-api";
import { SELECT_STORY } from "storybook/internal/core-events";
import type { ColumnDef } from "@tanstack/react-table";
import { ArrowUpRight, Heart, Share2 } from "lucide-react";
import { Service, type Theme } from "../src/components/ui/appearance";
import {
  Badge,
  Button,
  Checkbox,
  DataTable,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  LoadingButton,
  PlainButton,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from "../src";
import { CardAnatomy, PlusIcon, useComputed } from "./Examples";
import imagenCss from "../src/themes/imagen/tokens.css?raw";
import nemodropCss from "../src/themes/nemodrop/tokens.css?raw";
import jukeroomCss from "../src/themes/jukeroom/tokens.css?raw";
import nemonoteCss from "../src/themes/nemonote/tokens.css?raw";
import "./overview.css";

const serviceNames: Record<Theme, string> = {
  imagen: "ImageGen",
  nemodrop: "NemoDrop",
  jukeroom: "JukeRoom",
  nemonote: "네모 노트",
};

const Mode = createContext("light");

/* ───────────── 상세 스토리 이동 ───────────── */

// 실제 링크라 새 탭 열기·주소 복사가 된다. 일반 클릭은 Storybook 매니저에 selectStory를 보내
// 화면 전체를 다시 불러오지 않고 이동한다. 서비스·모드는 매니저의 globals가 그대로 유지된다.
// 상대 경로(./?path=…)라 /nemo-ui/ 같은 하위 배포 경로에서도 같은 위치를 가리킨다.
function StoryLink({
  id,
  className,
  children,
  ...props
}: { id: string } & Omit<ComponentProps<"a">, "href" | "id">) {
  const theme = useContext(Service);
  const mode = useContext(Mode);
  const kind = id.endsWith("--docs") ? "docs" : "story";
  const href = `./?path=/${kind}/${id}&globals=theme:${theme};mode:${mode}`;
  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      window.parent === window
    )
      return;
    event.preventDefault();
    addons.getChannel().emit(SELECT_STORY, { storyId: id });
  }
  return (
    <a
      {...props}
      href={href}
      target="_top"
      className={className}
      data-story={id}
      onClick={open}
    >
      {children}
    </a>
  );
}

/* ───────────── 레이아웃 ───────────── */

const sections = [
  { id: "foundations", title: "Foundations", ko: "기초" },
  { id: "actions", title: "Actions", ko: "동작" },
  { id: "forms", title: "Forms", ko: "입력" },
  { id: "display", title: "Display", ko: "표시" },
  { id: "navigation", title: "Navigation", ko: "탐색" },
  { id: "feedback", title: "Feedback", ko: "피드백" },
] as const;
type SectionId = (typeof sections)[number]["id"];

function Section({
  id,
  summary,
  children,
}: {
  id: SectionId;
  summary: ReactNode;
  children: ReactNode;
}) {
  const index = sections.findIndex((section) => section.id === id);
  const { title, ko } = sections[index];
  return (
    <section
      id={`ov-${id}`}
      className="ov-section"
      aria-labelledby={`ov-${id}-title`}
    >
      <header className="ov-section-head">
        <p className="ov-eyebrow" aria-hidden>
          {String(index + 1).padStart(2, "0")}
        </p>
        <h2 id={`ov-${id}-title`} tabIndex={-1}>
          {title} <span className="ov-ko">{ko}</span>
        </h2>
        <p className="ov-summary">{summary}</p>
      </header>
      <div className="ov-grid">{children}</div>
    </section>
  );
}

// 컴포넌트 하나의 견본. 이름이 상세 스토리 링크이고, 데모는 링크 밖에 둔다.
function Specimen({
  name,
  story,
  meta,
  more,
  span,
  children,
}: {
  name: string;
  story: string;
  meta?: ReactNode;
  more?: { label: string; story: string }[];
  span?: "full" | "third";
  children: ReactNode;
}) {
  return (
    <article className="ov-spec" data-span={span}>
      <header className="ov-spec-head">
        <h3>
          <StoryLink id={story} className="ov-name">
            {name}
            <span className="ov-sr"> 상세 스토리</span>
            <ArrowUpRight aria-hidden />
          </StoryLink>
        </h3>
        {more?.map((link) => (
          <StoryLink key={link.story} id={link.story} className="ov-more">
            <span className="ov-sr">{name} </span>
            {link.label}
          </StoryLink>
        ))}
      </header>
      {meta && <p className="ov-meta">{meta}</p>}
      <div className="ov-stage">{children}</div>
    </article>
  );
}

function SectionNav() {
  const [active, setActive] = useState<SectionId>("foundations");
  const list = useRef<HTMLOListElement>(null);
  // 좁은 화면에서는 목록이 가로로 스크롤되므로 현재 구역 항목이 보이게 옮긴다.
  useEffect(() => {
    const ol = list.current;
    const item = ol?.querySelector<HTMLElement>("[aria-current]");
    if (!ol || !item) return;
    const box = ol.getBoundingClientRect();
    const rect = item.getBoundingClientRect();
    if (rect.left < box.left || rect.right > box.right)
      ol.scrollBy({ left: rect.left - box.left - 16 });
  }, [active]);
  // 바로 가기로 이동하는 동안에는 지나치는 구역으로 표시가 흔들리지 않게 고정한다.
  const jumping = useRef(false);
  useEffect(() => {
    // 마지막 구역은 짧아서 관찰 띠에 닿지 않을 수 있다. 문서 끝이면 마지막 구역으로 본다.
    const last = sections[sections.length - 1].id;
    const isEnd = () =>
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;
    const observer = new IntersectionObserver(
      (entries) => {
        if (jumping.current) return;
        if (isEnd()) return setActive(last);
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id.slice(3) as SectionId);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    for (const { id } of sections) {
      const element = document.getElementById(`ov-${id}`);
      if (element) observer.observe(element);
    }
    function atEnd() {
      if (!jumping.current && isEnd()) setActive(last);
    }
    function release() {
      jumping.current = false;
    }
    window.addEventListener("scroll", atEnd, { passive: true });
    window.addEventListener("scrollend", release);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", atEnd);
      window.removeEventListener("scrollend", release);
    };
  }, []);
  // 해시를 바꾸지 않는다. iframe 기록이 쌓이면 브라우저 뒤로 가기가 Storybook 이동과 섞인다.
  function jump(event: MouseEvent<HTMLAnchorElement>, id: SectionId) {
    event.preventDefault();
    const target = document.getElementById(`ov-${id}`);
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    jumping.current = true;
    // 이미 그 위치라 scrollend가 오지 않을 때를 대비한다.
    window.setTimeout(() => (jumping.current = false), 1200);
    target.scrollIntoView({
      behavior: reduce.matches ? "auto" : "smooth",
      block: "start",
    });
    document.getElementById(`ov-${id}-title`)?.focus({ preventScroll: true });
    setActive(id);
  }
  return (
    <nav className="ov-nav" aria-label="구역 바로 가기">
      <ol ref={list}>
        {sections.map(({ id, title, ko }, index) => (
          <li key={id}>
            <a
              href={`#ov-${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={(event) => jump(event, id)}
            >
              <span className="ov-num" aria-hidden>
                {String(index + 1).padStart(2, "0")}
              </span>
              {title}
              <span className="ov-ko">{ko}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ───────────── 01 Foundations ───────────── */

const colorGroups = [
  {
    label: "면",
    items: [
      ["background", "페이지 배경"],
      ["card", "카드·입력 면"],
      ["muted", "약한 면"],
      ["popover", "떠 있는 면"],
    ],
  },
  {
    label: "글자",
    items: [
      ["foreground", "본문"],
      ["muted-foreground", "보조 설명"],
      ["subtle-foreground", "흐린 정보"],
    ],
  },
  {
    label: "강조",
    items: [
      ["primary", "주 동작"],
      ["primary-soft", "선택된 면"],
      ["accent", "hover·선택"],
    ],
  },
  {
    label: "상태",
    items: [
      ["destructive", "위험·오류"],
      ["success", "완료"],
      ["warning", "주의"],
    ],
  },
  {
    label: "경계",
    items: [
      ["border", "구분선"],
      ["input", "입력 테두리"],
      ["ring", "포커스 링"],
    ],
  },
] as const;
const colorNames = colorGroups.flatMap((group) =>
  group.items.map(([name]) => "--sys-color-" + name),
);

function Colors() {
  const { root, values } = useComputed(colorNames);
  return (
    <div ref={root} className="ov-colors">
      {colorGroups.map((group) => (
        <div key={group.label}>
          <h4>{group.label}</h4>
          <ul className="ov-swatches">
            {group.items.map(([name, role]) => {
              const token = "--sys-color-" + name;
              return (
                <li key={name} className="ov-swatch">
                  <span
                    className="ov-chip"
                    style={{ background: `var(${token})` }}
                    aria-hidden
                  />
                  <span>
                    <strong>{role}</strong>
                    <code title={token}>{name}</code>
                    <small className="ov-value">{values[token]}</small>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

const typeScale = [
  {
    role: "카드 제목",
    size: "--comp-card-title-font-size",
    leading: "--comp-card-title-leading",
    weight: "--comp-card-title-weight",
    sample: "이번 주 인기 신청곡",
  },
  {
    role: "본문",
    size: "--sys-text-body",
    leading: "--sys-text-body-leading",
    sample: "방에 들어온 누구나 곡을 신청하고 재생 순서를 함께 정합니다.",
  },
  {
    role: "라벨",
    size: "--sys-text-label",
    leading: "--sys-text-label-leading",
    weight: "--comp-button-font-weight",
    sample: "표시 이름",
  },
  {
    role: "캡션",
    size: "--sys-text-caption",
    leading: "--sys-text-caption-leading",
    sample: "3분 전 · 신청 12회",
  },
];

// 토큰 선언이 아니라 화면에 실제로 그려진 글자 크기·행간·굵기를 잰다.
function Typography() {
  const names = typeScale.flatMap((item) =>
    [item.size, item.leading, item.weight].filter(Boolean),
  ) as string[];
  const { root, values } = useComputed(names);
  const samples = useRef<(HTMLElement | null)[]>([]);
  const [measured, setMeasured] = useState<string[]>([]);
  useLayoutEffect(() => {
    setMeasured(
      samples.current.map((element) => {
        if (!element) return "";
        const css = getComputedStyle(element);
        return `${Math.round(parseFloat(css.fontSize) * 10) / 10}px / ${css.lineHeight} · ${css.fontWeight}`;
      }),
    );
  }, [values]);
  return (
    <div ref={root}>
      <ul className="ov-type">
        {typeScale.map((item, index) => (
          <li key={item.role}>
            <span className="ov-type-role">{item.role}</span>
            <span
              ref={(element) => {
                samples.current[index] = element;
              }}
              className="ov-type-sample"
              style={{
                fontSize: `var(${item.size})`,
                lineHeight: `var(${item.leading})`,
                fontWeight: item.weight ? `var(${item.weight})` : 400,
              }}
            >
              {item.sample}
            </span>
            <code className="ov-type-spec">
              {item.size.replace(/^--/, "")} · {measured[index]}
            </code>
          </li>
        ))}
      </ul>
    </div>
  );
}

const heights = ["xs", "sm", "md", "lg"].map(
  (size) => "--comp-control-h-" + size,
);
const spaces = [
  ["--comp-button-px-md", "버튼 좌우"],
  ["--comp-field-px", "입력 좌우"],
  ["--comp-card-gap", "카드 슬롯 간격"],
  ["--comp-panel-padding", "패널 안쪽"],
] as const;

function Dimensions() {
  const { root, values } = useComputed([
    ...heights,
    ...spaces.map(([name]) => name),
  ]);
  return (
    <div ref={root} className="ov-dims">
      <div>
        <p className="ov-sublabel">컨트롤 높이</p>
        <ul className="ov-heights">
          {heights.map((name) => (
            <li key={name}>
              <span
                className="ov-bar"
                style={{ height: `var(${name})` }}
                aria-hidden
              />
              <code>{name.slice(-2).replace("-", "")}</code>
              <small className="ov-value">{values[name]}</small>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="ov-sublabel">여백</p>
        <ul className="ov-spaces">
          {spaces.map(([name, role]) => (
            <li key={name}>
              <span>{role}</span>
              <span
                className="ov-bar"
                style={{ width: `var(${name})` }}
                aria-hidden
              />
              <small className="ov-value">{values[name]}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const radii = ["xs", "sm", "control", "tile", "panel"].map(
  (name) => "--sys-radius-" + name,
);
const shadows = ["xs", "raised", "overlay", "brand"].map(
  (name) => "--sys-shadow-" + name,
);

const tokenSources: Record<Theme, string> = {
  imagen: imagenCss,
  nemodrop: nemodropCss,
  jukeroom: jukeroomCss,
  nemonote: nemonoteCss,
};
// 현재 테마 원본에서 이 의미 토큰을 직접 가리키는 컴포넌트 토큰을 찾아 역할로 보여 준다.
function usedBy(theme: Theme, token: string) {
  const pattern = new RegExp(
    "--comp-([\\w-]+):\\s*var\\(" + token + "\\)",
    "g",
  );
  const names = [...tokenSources[theme].matchAll(pattern)].map((m) => m[1]);
  return [...new Set(names)].join(" · ");
}

function Shapes() {
  const theme = useContext(Service);
  const { root, values } = useComputed([...radii, ...shadows]);
  return (
    <div ref={root} className="ov-stack">
      <div>
        <p className="ov-sublabel">모서리</p>
        <ul className="ov-shapes ov-radii">
          {radii.map((name) => (
            <li key={name}>
              <span
                className="ov-shape ov-shape-radius"
                style={{ borderRadius: `var(${name})` }}
                aria-hidden
              />
              <code>{name.replace("--sys-radius-", "")}</code>
              <small className="ov-value">{values[name]}</small>
              <small className="ov-role">
                {usedBy(theme, name) || "컴포넌트 토큰 참조 없음"}
              </small>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="ov-sublabel">그림자</p>
        <ul className="ov-shapes ov-shadows">
          {shadows.map((name) => (
            <li key={name}>
              <span
                className="ov-shape ov-shape-shadow"
                style={{ boxShadow: `var(${name})` }}
                aria-hidden
              />
              <code>{name.replace("--sys-shadow-", "")}</code>
              <small className="ov-value">{values[name]}</small>
              <small className="ov-role">
                {usedBy(theme, name) || "컴포넌트 토큰 참조 없음"}
              </small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────────── 02 Actions ───────────── */

type Variant = ComponentProps<typeof Button>["variant"];
const variantSamples: [Variant, string][] = [
  ["default", "저장"],
  ["secondary", "보조 동작"],
  ["outline", "취소"],
  ["ghost", "더 보기"],
  ["soft", "선택됨"],
  ["destructive", "삭제"],
  ["link", "자세히"],
];

function Buttons() {
  return (
    <>
      <div className="ov-block">
        <p className="ov-sublabel">변형</p>
        <ul className="ov-variants">
          {variantSamples.map(([variant, label]) => (
            <li key={variant}>
              <Button variant={variant}>{label}</Button>
              <code>{variant}</code>
            </li>
          ))}
        </ul>
      </div>
      <div className="ov-block">
        <p className="ov-sublabel">크기</p>
        <div className="ov-row">
          {(["xs", "sm", "default", "lg"] as const).map((size) => (
            <Button key={size} size={size} variant="outline">
              {size}
            </Button>
          ))}
          <span className="ov-divider" aria-hidden />
          {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
            <Button
              key={size}
              size={size}
              variant="outline"
              aria-label={`추가 (${size})`}
            >
              <PlusIcon />
            </Button>
          ))}
        </div>
      </div>
      <div className="ov-block">
        <p className="ov-sublabel">아이콘 · 비활성 · 미디어 위</p>
        <div className="ov-row">
          <Button>
            <PlusIcon /> 곡 추가
          </Button>
          <Button disabled>비활성</Button>
          <Button variant="outline" disabled>
            비활성
          </Button>
          <div className="ov-media">
            <Button variant="overlay" size="sm">
              <Heart aria-hidden /> 좋아요
            </Button>
            <Button variant="overlay" size="icon-sm" aria-label="공유">
              <Share2 aria-hidden />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

function LoadingButtons() {
  const [state, setState] = useState<"idle" | "saving" | "done">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <>
      <div className="ov-row">
        <LoadingButton
          loading={state === "saving"}
          onClick={() => {
            setState("saving");
            timer.current = window.setTimeout(() => setState("done"), 1500);
          }}
        >
          변경 사항 저장
        </LoadingButton>
        <LoadingButton loading variant="outline">
          불러오기
        </LoadingButton>
      </div>
      <p className="ov-status" role="status">
        {state === "saving"
          ? "저장하는 중입니다…"
          : state === "done"
            ? "저장했습니다. 너비와 이름은 그대로 유지됩니다."
            : "누르면 1.5초 동안 로딩 상태가 됩니다."}
      </p>
    </>
  );
}

const covers = [
  ["새벽", "var(--sys-color-primary-soft)"],
  ["오후", "var(--sys-color-accent)"],
  ["밤", "var(--sys-color-muted)"],
] as const;

function PlainButtons() {
  const [picked, setPicked] = useState(0);
  return (
    <>
      <div className="ov-tiles" role="group" aria-label="방 커버">
        {covers.map(([label, background], index) => (
          <PlainButton
            key={label}
            className="ov-tile"
            style={{ background }}
            aria-pressed={picked === index}
            onClick={() => setPicked(index)}
          >
            {label}
          </PlainButton>
        ))}
      </div>
      <p className="ov-status" role="status">
        선택한 커버: {covers[picked][0]}
      </p>
    </>
  );
}

/* ───────────── 03 Forms ───────────── */

function TextFields() {
  const ids = { room: useId(), name: useId(), hint: useId(), code: useId() };
  const [name, setName] = useState("가");
  const invalid = name.trim().length < 2;
  return (
    <div className="ov-fields">
      <div className="ov-field">
        <Label htmlFor={ids.room}>방 이름</Label>
        <Input id={ids.room} placeholder="예: 금요일 밤 플레이리스트" />
      </div>
      <div className="ov-field">
        <Label htmlFor={ids.name}>표시 이름</Label>
        <Input
          id={ids.name}
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={invalid}
          aria-describedby={ids.hint}
        />
        <p
          id={ids.hint}
          className={invalid ? "ov-error" : "ov-hint"}
          aria-live="polite"
        >
          {invalid ? "두 글자 이상 입력하세요." : "사용할 수 있는 이름입니다."}
        </p>
      </div>
      <div className="ov-field">
        <Label htmlFor={ids.code}>초대 코드</Label>
        <Input id={ids.code} disabled defaultValue="NEMO-2048" />
      </div>
    </div>
  );
}

function Memo() {
  const id = useId();
  const count = useId();
  const [text, setText] = useState("");
  return (
    <div className="ov-fields">
      <div className="ov-field">
        <Label htmlFor={id}>신청 메모</Label>
        <Textarea
          id={id}
          value={text}
          maxLength={100}
          onChange={(event) => setText(event.target.value)}
          placeholder="호스트에게 남길 말을 적어 주세요"
          aria-describedby={count}
        />
        <p id={count} className="ov-hint ov-count">
          {text.length} / 100자
        </p>
      </div>
      <div className="ov-field">
        <Label htmlFor={id + "-off"}>공지 (호스트 전용)</Label>
        <Textarea
          id={id + "-off"}
          disabled
          defaultValue="오늘은 신청곡 3곡까지 받습니다."
        />
      </div>
    </div>
  );
}

const qualities: Record<string, string> = {
  auto: "자동",
  high: "고음질 320kbps",
  normal: "일반 128kbps",
};

function Selects() {
  const ids = { quality: useId(), scope: useId(), error: useId() };
  const [quality, setQuality] = useState("high");
  const [scope, setScope] = useState("");
  return (
    <div className="ov-fields">
      <div className="ov-field">
        <Label htmlFor={ids.quality}>재생 품질</Label>
        <Select value={quality} onValueChange={setQuality}>
          <SelectTrigger id={ids.quality} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>스트리밍</SelectLabel>
              <SelectItem value="auto">{qualities.auto}</SelectItem>
              <SelectItem value="high">{qualities.high}</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>데이터 절약</SelectLabel>
              <SelectItem value="normal">{qualities.normal}</SelectItem>
              <SelectItem value="offline" disabled>
                오프라인 저장 (준비 중)
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <p className="ov-hint">지금 품질: {qualities[quality]}</p>
      </div>
      <div className="ov-field">
        <Label htmlFor={ids.scope}>공개 범위</Label>
        <Select value={scope} onValueChange={setScope}>
          <SelectTrigger
            id={ids.scope}
            className="w-full"
            aria-invalid={!scope}
            aria-describedby={ids.error}
          >
            <SelectValue placeholder="선택하세요" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="public">링크가 있는 누구나</SelectItem>
            <SelectItem value="friends">초대한 사람만</SelectItem>
          </SelectContent>
        </Select>
        <p
          id={ids.error}
          className={scope ? "ov-hint" : "ov-error"}
          aria-live="polite"
        >
          {scope ? "공개 범위를 정했습니다." : "공개 범위를 선택하세요."}
        </p>
      </div>
    </div>
  );
}

const rules = [
  ["explicit", "청소년 이용 불가 곡 숨기기"],
  ["duplicate", "같은 곡을 여러 번 신청할 수 있게 하기"],
] as const;

function Checkboxes() {
  const id = useId();
  const [checked, setChecked] = useState<Record<string, boolean>>({
    explicit: true,
    duplicate: false,
  });
  const count = Object.values(checked).filter(Boolean).length + 1;
  return (
    <>
      <ul className="ov-choices">
        {rules.map(([key, label]) => (
          <li key={key}>
            <Checkbox
              id={id + key}
              checked={checked[key]}
              onCheckedChange={(value) =>
                setChecked((current) => ({ ...current, [key]: value === true }))
              }
            />
            <Label htmlFor={id + key}>{label}</Label>
          </li>
        ))}
        <li>
          <Checkbox id={id + "host"} checked disabled />
          <Label htmlFor={id + "host"}>호스트만 곡 건너뛰기 (고정)</Label>
        </li>
      </ul>
      <p className="ov-status" role="status">
        켜진 규칙 {count}개
      </p>
    </>
  );
}

function Switches() {
  const id = useId();
  const [autoplay, setAutoplay] = useState(true);
  const [lyrics, setLyrics] = useState(false);
  return (
    <ul className="ov-choices">
      <li>
        <Switch
          id={id + "a"}
          checked={autoplay}
          onCheckedChange={setAutoplay}
        />
        <Label htmlFor={id + "a"}>자동 재생</Label>
        <span className="ov-state">{autoplay ? "켜짐" : "꺼짐"}</span>
      </li>
      <li>
        <Switch id={id + "b"} checked={lyrics} onCheckedChange={setLyrics} />
        <Label htmlFor={id + "b"}>가사 함께 보기</Label>
        <span className="ov-state">{lyrics ? "켜짐" : "꺼짐"}</span>
      </li>
      <li>
        <Switch id={id + "c"} disabled />
        <Label htmlFor={id + "c"}>음량 고정 (요금제 필요)</Label>
      </li>
    </ul>
  );
}

/* ───────────── 04 Display ───────────── */

type Track = {
  title: string;
  artist: string;
  seconds: number;
  requests: number;
};
const tracks: Track[] = [
  {
    title: "새벽 세 시의 편의점",
    artist: "온유한 밤",
    seconds: 214,
    requests: 12,
  },
  {
    title: "밤하늘을 건너는 아주 긴 제목의 노래 (어쿠스틱)",
    artist: "구름 위 산책",
    seconds: 268,
    requests: 5,
  },
  { title: "Blue Hour", artist: "Mira Kim", seconds: 187, requests: 9 },
  { title: "여름의 끝자락", artist: "파란 자전거", seconds: 241, requests: 17 },
];
const time = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

const columns: ColumnDef<Track>[] = [
  { accessorKey: "title", header: "곡" },
  { accessorKey: "artist", header: "아티스트" },
  {
    accessorKey: "seconds",
    header: "길이",
    cell: ({ getValue }) => (
      <span className="tabular-nums">{time(getValue<number>())}</span>
    ),
  },
  {
    accessorKey: "requests",
    header: "신청",
    cell: ({ getValue }) => (
      <span className="tabular-nums">{getValue<number>()}회</span>
    ),
  },
];

function StaticTable() {
  return (
    <div className="ov-table-frame rounded-xl border border-border bg-card">
      <Table>
        <TableCaption className="mb-3 px-3 text-left">
          신청한 순서 그대로, 합계 행 포함
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="px-3">곡</TableHead>
            <TableHead className="px-3">아티스트</TableHead>
            <TableHead className="px-3 text-right">길이</TableHead>
            <TableHead className="px-3 text-right">신청</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tracks.map((track) => (
            <TableRow key={track.title}>
              <TableCell className="px-3">{track.title}</TableCell>
              <TableCell className="px-3">{track.artist}</TableCell>
              <TableCell className="px-3 text-right tabular-nums">
                {time(track.seconds)}
              </TableCell>
              <TableCell className="px-3 text-right tabular-nums">
                {track.requests}회
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell className="px-3" colSpan={2}>
              합계 {tracks.length}곡
            </TableCell>
            <TableCell className="px-3 text-right tabular-nums">
              {time(tracks.reduce((sum, track) => sum + track.seconds, 0))}
            </TableCell>
            <TableCell className="px-3 text-right tabular-nums">
              {tracks.reduce((sum, track) => sum + track.requests, 0)}회
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}

const tableStates = { ready: "목록", loading: "로딩", empty: "비어 있음" };

function SortableTable() {
  const [state, setState] = useState<keyof typeof tableStates>("ready");
  return (
    <>
      <div className="ov-row" role="group" aria-label="표 상태">
        {Object.entries(tableStates).map(([value, label]) => (
          <Button
            key={value}
            size="xs"
            variant={state === value ? "soft" : "ghost"}
            aria-pressed={state === value}
            onClick={() => setState(value as keyof typeof tableStates)}
          >
            {label}
          </Button>
        ))}
      </div>
      <DataTable
        columns={columns}
        data={state === "ready" ? tracks : []}
        isLoading={state === "loading"}
        loadingRows={3}
      />
    </>
  );
}

const badges = [
  ["default", "신규"],
  ["secondary", "추천"],
  ["outline", "검토 중"],
  ["destructive", "재생 오류"],
] as const;

/* ───────────── 05 Navigation ───────────── */

function RoomTabs() {
  return (
    <div className="ov-split">
      <Tabs defaultValue="queue">
        <TabsList aria-label="방 화면">
          <TabsTrigger value="queue">대기열</TabsTrigger>
          <TabsTrigger value="history">재생 기록</TabsTrigger>
          <TabsTrigger value="people">참여자 8명</TabsTrigger>
        </TabsList>
        <TabsContent value="queue" className="ov-panel">
          <ol className="ov-list">
            {tracks.slice(0, 3).map((track) => (
              <li key={track.title}>
                <span>{track.title}</span>
                <small>{track.artist}</small>
              </li>
            ))}
          </ol>
        </TabsContent>
        <TabsContent value="history" className="ov-panel">
          <p>오늘 재생한 곡 24곡 · 총 1시간 32분</p>
        </TabsContent>
        <TabsContent value="people" className="ov-panel">
          <div className="ov-row">
            {["호스트 지민", "서연", "도윤", "하은"].map((person) => (
              <Badge key={person} variant="outline">
                {person}
              </Badge>
            ))}
            <small className="ov-hint">외 4명</small>
          </div>
        </TabsContent>
      </Tabs>
      <Tabs defaultValue="all">
        <TabsList aria-label="신청곡 범위" className="w-full">
          <TabsTrigger value="all">전체 신청곡</TabsTrigger>
          <TabsTrigger value="mine">내가 신청한 곡</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="ov-panel ov-hint">
          4곡이 순서를 기다리고 있습니다.
        </TabsContent>
        <TabsContent value="mine" className="ov-panel ov-hint">
          내가 신청한 곡은 1곡입니다.
        </TabsContent>
      </Tabs>
    </div>
  );
}

/* ───────────── 06 Feedback ───────────── */

function ConfirmDialog() {
  const [removed, setRemoved] = useState<string | null>(null);
  return (
    <>
      <div className="ov-row">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">대기열에서 빼기</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>‘Blue Hour’를 대기열에서 뺄까요?</DialogTitle>
              <DialogDescription>
                신청한 사람에게 알림이 갑니다. 같은 곡은 다시 신청할 수
                있습니다.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">취소</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button
                  variant="destructive"
                  onClick={() => setRemoved("Blue Hour")}
                >
                  빼기
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <p className="ov-status" role="status">
        {removed
          ? `‘${removed}’를 대기열에서 뺐습니다.`
          : "Esc나 취소로 닫으면 포커스가 버튼으로 돌아옵니다."}
      </p>
    </>
  );
}

function LoadingList() {
  const id = useId();
  const [loading, setLoading] = useState(true);
  return (
    <>
      <div className="ov-choices">
        <div>
          <Switch id={id} checked={loading} onCheckedChange={setLoading} />
          <Label htmlFor={id}>불러오는 중으로 보기</Label>
        </div>
      </div>
      <ul className="ov-loading" aria-busy={loading} aria-label="신청곡">
        {tracks.slice(0, 3).map((track) => (
          <li key={track.title}>
            {loading ? (
              <>
                <Skeleton className="size-10 rounded-full" />
                <span className="ov-lines">
                  <Skeleton className="h-3.5 w-3/4" />
                  <Skeleton className="h-3 w-1/3" />
                </span>
              </>
            ) : (
              <>
                <span className="ov-avatar" aria-hidden>
                  {track.artist.slice(0, 1)}
                </span>
                <span className="ov-lines">
                  <span>{track.title}</span>
                  <small>
                    {track.artist} · {time(track.seconds)}
                  </small>
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

/* ───────────── 페이지 ───────────── */

export function Overview({ mode }: { mode: string }) {
  const theme = useContext(Service);
  return (
    <Mode.Provider value={mode}>
      <div className="nemo-overview">
        <header className="ov-hero ov-wrap">
          <p className="ov-eyebrow">Nemo UI · 컴포넌트 카탈로그</p>
          <h1>네 서비스 테마로 보는 컴포넌트 16종</h1>
          <p className="ov-lead">
            같은 컴포넌트를 ImageGen, NemoDrop, JukeRoom, 네모 노트의 토큰으로
            그립니다.
            Button·Input·Textarea·Card·Badge·Dialog는 네 서비스에 모두 들어가고,
            나머지는 지금 ImageGen에만 동기화됩니다. 상단 툴바에서 서비스와 화면
            모드를 바꾸면 아래 예시와 값이 모두 함께 바뀝니다.
          </p>
          <div className="ov-hero-meta">
            <span className="ov-current">
              <span className="ov-dot" aria-hidden />
              지금 보는 테마{" "}
              <strong>
                {serviceNames[theme]} · {mode === "dark" ? "다크" : "라이트"}
              </strong>
            </span>
            <StoryLink id="tokens--layers" className="ov-more">
              토큰 3계층 표
            </StoryLink>
            <StoryLink id="tokens--all" className="ov-more">
              주요 색
            </StoryLink>
          </div>
        </header>
        <SectionNav />
        <main className="ov-wrap">
          <Section
            id="foundations"
            summary="컴포넌트가 읽는 의미 토큰입니다. 값은 지금 화면에 적용된 결과입니다."
          >
            <Specimen
              name="의미 색상"
              story="tokens--all"
              more={[{ label: "3계층 표", story: "tokens--layers" }]}
              meta="--sys-color-* · 역할 / 토큰 / 적용 값"
              span="full"
            >
              <Colors />
            </Specimen>
            <Specimen
              name="타이포그래피"
              story="tokens--layers"
              meta="--sys-text-*와 카드 제목 토큰으로 그린 실제 크기 / 행간 · 굵기"
            >
              <Typography />
            </Specimen>
            <Specimen
              name="치수와 간격"
              story="tokens--layers"
              meta="--comp-control-h-* · 버튼·입력·카드·패널 여백"
            >
              <Dimensions />
            </Specimen>
            <Specimen
              name="모서리와 그림자"
              story="tokens--layers"
              meta="--sys-radius-* · --sys-shadow-* · 적용 값 / 이 값을 쓰는 --comp-*"
              span="full"
            >
              <Shapes />
            </Specimen>
          </Section>

          <Section
            id="actions"
            summary="누르면 일이 일어나는 요소입니다. 모양은 변형, 높이는 크기로 고릅니다."
          >
            <Specimen
              name="Button"
              story="button--default"
              more={[
                { label: "모든 변형", story: "button--matrix" },
                { label: "Docs", story: "button--docs" },
              ]}
              meta="variant 8종 · size 8종 (아이콘 전용 4종 포함)"
              span="full"
            >
              <Buttons />
            </Specimen>
            <Specimen
              name="LoadingButton"
              story="loadingbutton--default"
              meta="작업 중에는 비활성 + aria-busy, 문구는 유지"
            >
              <LoadingButtons />
            </Specimen>
            <Specimen
              name="PlainButton"
              story="plainbutton--default"
              meta="모양 없는 클릭 영역 · 썸네일, 업로드 영역처럼 쓸 때"
            >
              <PlainButtons />
            </Specimen>
          </Section>

          <Section
            id="forms"
            summary="값을 입력하고 고르는 요소입니다. 직접 입력하고 선택해 보세요."
          >
            <Specimen
              name="Input · Label"
              span="third"
              story="input--states"
              more={[
                { label: "Label 예시", story: "examples--options" },
                { label: "모든 상태", story: "input--matrix" },
              ]}
              meta="기본 · 오류(두 글자 미만) · 비활성"
            >
              <TextFields />
            </Specimen>
            <Specimen
              name="Textarea"
              span="third"
              story="textarea--default"
              meta="글자 수 연결 · 비활성"
            >
              <Memo />
            </Specimen>
            <Specimen
              name="Select"
              span="third"
              story="examples--options"
              meta="Group · Label · Separator · 비활성 항목 · 필수 선택 오류"
            >
              <Selects />
            </Specimen>
            <Specimen
              name="Checkbox"
              story="checkbox--default"
              meta="Label과 연결 · 고정(비활성) 항목"
            >
              <Checkboxes />
            </Specimen>
            <Specimen
              name="Switch"
              story="switch--default"
              meta="즉시 적용되는 켜기·끄기"
            >
              <Switches />
            </Specimen>
          </Section>

          <Section
            id="display"
            summary="정보를 묶고 상태를 알려 주는 요소입니다."
          >
            <Specimen
              name="Card"
              story="card--anatomy"
              more={[{ label: "부분 다크", story: "card--nested-dark" }]}
              meta="Header · Title · Description · Action · Content · Footer"
            >
              <CardAnatomy />
            </Specimen>
            <Specimen
              name="Badge"
              story="badge--default"
              meta="짧은 상태 표시 · variant 4종"
            >
              <ul className="ov-variants">
                {badges.map(([variant, label]) => (
                  <li key={variant}>
                    <Badge variant={variant}>{label}</Badge>
                    <code>{variant}</code>
                  </li>
                ))}
              </ul>
            </Specimen>
            <Specimen
              name="Table"
              story="table--default"
              meta="정해진 순서 · Caption · Footer 합계"
            >
              <StaticTable />
            </Specimen>
            <Specimen
              name="DataTable"
              story="examples--list"
              meta="같은 데이터 · 머리글을 눌러 정렬 · 로딩·빈 상태"
            >
              <SortableTable />
            </Specimen>
          </Section>

          <Section
            id="navigation"
            summary="같은 자리에서 보기를 바꿉니다. 선택 표시는 SlidingIndicator가 그립니다."
          >
            <Specimen
              name="Tabs"
              story="examples--navigation"
              meta="방향키로 이동 · 선택 표시가 탭 사이를 미끄러짐 · 가로 채움"
              span="full"
            >
              <RoomTabs />
            </Specimen>
          </Section>

          <Section
            id="feedback"
            summary="확인을 받거나 기다리는 동안 자리를 지킵니다."
          >
            <Specimen
              name="Dialog"
              story="examples--confirm"
              meta="Header · Title · Description · Footer · Close"
            >
              <ConfirmDialog />
            </Specimen>
            <Specimen
              name="Skeleton"
              story="skeleton--default"
              more={[{ label: "상태 표시 예시", story: "examples--status" }]}
              meta="처음 불러오는 콘텐츠의 자리 유지"
            >
              <LoadingList />
            </Specimen>
          </Section>
        </main>
      </div>
    </Mode.Provider>
  );
}
