import { useContext, useId, useLayoutEffect, useRef, useState } from "react";
import { Service } from "../src/components/ui/appearance";
import { Button, Card, Input } from "../src";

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

const roles = [
  "background",
  "card",
  "foreground",
  "muted-foreground",
  "primary",
  "primary-foreground",
  "primary-soft",
  "accent",
  "border",
  "ring",
  "destructive",
  "success",
  "warning",
];

export function Tokens({ compact = false }: { compact?: boolean }) {
  const theme = useContext(Service);
  const root = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  useLayoutEffect(() => {
    const html = document.documentElement;
    function refresh() {
      const css = getComputedStyle(root.current!);
      setValues(
        Object.fromEntries(
          roles.map((name) => [
            name,
            css
              .getPropertyValue(
                (theme === "nemodrop" ? "--sys-color-" : "--") + name,
              )
              .trim(),
          ]),
        ),
      );
    }
    const observer = new MutationObserver(refresh);
    observer.observe(html, { attributes: true });
    const frame = requestAnimationFrame(refresh);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [theme]);
  return (
    <div ref={root} className="tokens">
      {(compact ? roles.slice(0, 7) : roles).map((name) => (
        <div className="sample" key={name}>
          <span className="chip" style={{ background: values[name] }} />
          <div>
            <code>{name}</code>
            <br />
            <small>{values[name]}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
