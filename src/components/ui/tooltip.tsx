"use client";

import type { ComponentProps, ReactElement } from "react";
import { Tooltip as Primitive } from "radix-ui";
import { useAppearance } from "./appearance";

/** 앱 전체를 한 번 감싼다. 한 번 뜬 뒤에는 옆 버튼의 설명이 기다리지 않고 뜬다. */
function TooltipProvider({
  delayDuration = 400,
  // 설명이 바로 아래의 버튼을 가리지 않게, 버튼을 벗어나면 닫는다.
  disableHoverableContent = true,
  ...props
}: ComponentProps<typeof Primitive.Provider>) {
  return (
    <Primitive.Provider
      delayDuration={delayDuration}
      disableHoverableContent={disableHoverableContent}
      {...props}
    />
  );
}

type TooltipProps = Omit<
  ComponentProps<typeof Primitive.Trigger>,
  "children" | "asChild"
> & {
  label: string;
  /** 버튼 이름에 없는 내용이라 화면 낭독기도 따로 읽어야 할 때 켠다. */
  describe?: boolean;
  side?: ComponentProps<typeof Primitive.Content>["side"];
  children: ReactElement;
};

/**
 * 마우스를 올리거나 키보드로 옮겨 가면 뜨는 짧은 설명. 안에는 Button 하나를 넣는다.
 * 손가락으로는 뜨지 않으므로 아이콘 버튼에는 aria-label도 적는다.
 * 나머지 속성은 버튼에 넘긴다. 그래서 메뉴의 trigger나 DialogClose 안에도 넣을 수 있다.
 */
function Tooltip({
  label,
  describe = false,
  side = "bottom",
  children,
  onFocus,
  ...trigger
}: TooltipProps) {
  const styles = useAppearance();
  return (
    <Primitive.Root>
      <Primitive.Trigger
        {...trigger}
        {...(!describe && { "aria-describedby": undefined })}
        asChild
        onFocus={(event) => {
          onFocus?.(event);
          // 메뉴나 대화상자를 마우스로 닫아 포커스가 돌아온 때에는 띄우지 않는다.
          if (!event.currentTarget.matches(":focus-visible"))
            event.preventDefault();
        }}
      >
        {children}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Content
          data-slot="tooltip"
          side={side}
          sideOffset={6}
          collisionPadding={8}
          className={styles.Tooltip}
        >
          {label}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}

export { Tooltip, TooltipProvider };
