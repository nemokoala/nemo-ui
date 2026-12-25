import {
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Service, type Theme } from "../src/components/ui/appearance";
import contract from "../src/tokens/contract.json";
import imagenCss from "../src/themes/imagen/tokens.css?raw";
import nemodropCss from "../src/themes/nemodrop/tokens.css?raw";
import jukeroomCss from "../src/themes/jukeroom/tokens.css?raw";
import nemonoteCss from "../src/themes/nemonote/tokens.css?raw";
import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Textarea,
} from "../src";

export function Buttons() {
  return (
    <div className="fields">
      <div className="row">
        <Button>저장</Button>
        <Button variant="outline">취소</Button>
        <Button variant="ghost">초기화</Button>
        <Button disabled>비활성</Button>
      </div>
      <div className="row">
        <Button size="sm">작게</Button>
        <Button>기본</Button>
        <Button size="lg">크게</Button>
      </div>
    </div>
  );
}

export function Fields() {
  const error = useId();
  return (
    <div className="fields">
      <label>
        이름
        <Input placeholder="이름을 입력하세요" />
      </label>
      <div>
        <label>
          표시 이름
          <Input defaultValue="가" aria-invalid aria-describedby={error} />
        </label>
        <small id={error} role="alert">
          두 글자 이상 입력하세요.
        </small>
      </div>
      <label>
        그룹
        <Input disabled defaultValue="기본 그룹" />
      </label>
    </div>
  );
}

export function ExampleCard() {
  return (
    <Card>
      <h2>기본 정보</h2>
      <Fields />
      <Buttons />
    </Card>
  );
}

const sources: Record<Theme, string> = {
  imagen: imagenCss,
  nemodrop: nemodropCss,
  jukeroom: jukeroomCss,
  nemonote: nemonoteCss,
};

const flatten = (prefix: string, groups: Record<string, string[]>) =>
  Object.entries(groups).map(([group, names]) => ({
    group,
    names: names.map((name) => prefix + group + "-" + name),
  }));
export const sysGroups = flatten("--sys-", contract.sys);
export const compGroups = flatten("--comp-", contract.comp);
const highlights = [
  "--sys-color-background",
  "--sys-color-card",
  "--sys-color-foreground",
  "--sys-color-muted-foreground",
  "--sys-color-primary",
  "--sys-color-primary-foreground",
  "--sys-color-primary-soft",
  "--sys-color-accent",
  "--sys-color-border",
  "--sys-color-ring",
  "--sys-color-destructive",
  "--sys-color-success",
  "--sys-color-warning",
];

// 테마 원본의 선언을 그대로 보여 준다. 값은 화면에 적용된 결과를 읽는다.
function declared(theme: Theme, name: string) {
  const match = new RegExp("(?:^|[;{\\s])" + name + ":\\s*([^;]+);").exec(
    sources[theme],
  );
  return match?.[1].replace(/\s+/g, " ").trim() ?? "";
}

export function useComputed(names: string[]) {
  const theme = useContext(Service);
  const root = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const key = names.join();
  useLayoutEffect(() => {
    const html = document.documentElement;
    function refresh() {
      if (!root.current) return;
      const css = getComputedStyle(root.current);
      setValues(
        Object.fromEntries(
          names.map((name) => [name, css.getPropertyValue(name).trim()]),
        ),
      );
    }
    const observer = new MutationObserver(() => requestAnimationFrame(refresh));
    observer.observe(html, { attributes: true });
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    const frame = requestAnimationFrame(refresh);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, key]);
  return { root, values, theme };
}

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="sample">
      <span className="chip" style={{ background: value }} />
      <div>
        <code>{name}</code>
        <br />
        <small>{value}</small>
      </div>
    </div>
  );
}

export function Tokens({ compact = false }: { compact?: boolean }) {
  const names = compact ? highlights.slice(0, 7) : highlights;
  const { root, values } = useComputed(names);
  return (
    <div ref={root} className="tokens">
      {names.map((name) => (
        <Swatch key={name} name={name} value={values[name]} />
      ))}
    </div>
  );
}

function Table({
  caption,
  rows,
  values,
  theme,
}: {
  caption: ReactNode;
  rows: string[];
  values: Record<string, string>;
  theme: Theme;
}) {
  return (
    <table className="token-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">이름</th>
          <th scope="col">원본 선언(첫 값)</th>
          <th scope="col">적용 값</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((name) => (
          <tr key={name}>
            <th scope="row">
              <code>{name}</code>
            </th>
            <td>
              <small>{declared(theme, name)}</small>
            </td>
            <td>
              {/color/.test(name) && (
                <span className="dot" style={{ background: values[name] }} />
              )}
              <small>{values[name]}</small>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// 원시 → 의미 → 컴포넌트 순서로 현재 테마와 모드의 값을 보여 준다.
export function TokenLayers() {
  const theme = useContext(Service);
  const refs = [...sources[theme].matchAll(/(--ref-[\w-]+):/g)].map(
    (match) => match[1],
  );
  const aliases: string[] = contract.aliases[theme];
  const all = [
    ...refs,
    ...sysGroups.flatMap((group) => group.names),
    ...compGroups.flatMap((group) => group.names),
    ...aliases,
  ];
  const { root, values } = useComputed(all);
  return (
    <div ref={root} className="layers">
      <section aria-labelledby="layer-ref">
        <h2 id="layer-ref">1. 원시 --ref-*</h2>
        <p>
          서비스마다 이름이 다릅니다. 컴포넌트에서 직접 쓰지 않고 의미 토큰이
          가리킵니다.
        </p>
        <div className="tokens grid-tokens">
          {refs
            .filter((name) => !/font|radius|duration|size/.test(name))
            .map((name) => (
              <Swatch key={name} name={name} value={values[name]} />
            ))}
        </div>
      </section>
      <section aria-labelledby="layer-sys">
        <h2 id="layer-sys">2. 의미 --sys-*</h2>
        <p>
          모든 서비스가 같은 이름을 씁니다. 라이트와 다크는 이 계층에서 갈립니다.
        </p>
        {sysGroups.map(({ group, names }) => (
          <Table
            key={group}
            caption={group}
            rows={names}
            values={values}
            theme={theme}
          />
        ))}
      </section>
      <section aria-labelledby="layer-comp">
        <h2 id="layer-comp">3. 컴포넌트 --comp-*</h2>
        <p>
          Button, Input, Textarea, Card가 이 값만 읽어 크기와 모양을 정합니다.
        </p>
        {compGroups.map(({ group, names }) => (
          <Table
            key={group}
            caption={group}
            rows={names}
            values={values}
            theme={theme}
          />
        ))}
      </section>
      <section aria-labelledby="layer-alias">
        <h2 id="layer-alias">호환 별칭</h2>
        <p>
          {aliases.length
            ? "앱의 기존 사용처를 위해 남긴 이름입니다. 새 코드는 --sys-*와 --comp-*를 씁니다."
            : "이 서비스는 별칭 없이 --sys-*와 --comp-*를 직접 씁니다."}
        </p>
        {aliases.length > 0 && (
          <Table caption="alias" rows={aliases} values={values} theme={theme} />
        )}
      </section>
    </div>
  );
}

const variants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "muted",
  "danger-ghost",
  "reaction",
  "solid",
  "floating",
  "glass",
  "soft",
  "destructive",
  "link",
] as const;
const sizes = ["xs", "sm", "default", "lg"] as const;
const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;

// 변형과 크기를 한 화면에 모아 테마 간 차이와 회귀를 확인한다.
export function ButtonMatrix() {
  return (
    <div className="matrix">
      {variants.map((variant) => (
        <div className="row" key={variant}>
          <code className="label">{variant}</code>
          {sizes.map((size) => (
            <Button key={size} variant={variant} size={size}>
              {size}
            </Button>
          ))}
          {iconSizes.map((size) => (
            <Button key={size} variant={variant} size={size} aria-label={size}>
              <PlusIcon />
            </Button>
          ))}
          <Button variant={variant} disabled>
            비활성
          </Button>
        </div>
      ))}
      <div className="row photo">
        <code className="label">overlay</code>
        <Button variant="overlay" size="sm">
          <PlusIcon /> 좋아요
        </Button>
        <Button variant="overlay" size="icon" aria-label="공유">
          <PlusIcon />
        </Button>
      </div>
    </div>
  );
}

export function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor">
      <path d="M8 3v10M3 8h10" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function FieldMatrix() {
  const error = useId();
  return (
    <div className="fields">
      <Input aria-label="기본" placeholder="기본" />
      <Input aria-label="값" defaultValue="입력한 값" />
      <Input
        aria-label="오류"
        defaultValue="가"
        aria-invalid
        aria-describedby={error}
      />
      <small id={error} role="alert">
        두 글자 이상 입력하세요.
      </small>
      <Input aria-label="비활성" disabled defaultValue="비활성" />
      <Textarea aria-label="메모" placeholder="여러 줄 입력" />
      <Textarea aria-label="오류 메모" aria-invalid defaultValue="오류" />
    </div>
  );
}

export function CardAnatomy({ className }: { className?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>재생 목록</CardTitle>
        <CardDescription>카드 머리글, 동작, 본문, 바닥글</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" aria-label="추가">
            <PlusIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Input aria-label="제목" placeholder="제목" />
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">저장</Button>
        <Button size="sm" variant="outline">
          취소
        </Button>
      </CardFooter>
    </Card>
  );
}
