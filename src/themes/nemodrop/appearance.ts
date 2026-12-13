import { cn } from "@/lib/utils";
import {
  badgeStyles,
  buttonStyles,
  card,
  dialog,
  dialogFluid,
  field as commonField,
  fieldHeight,
  fieldShape,
  fieldStates,
  inlineLink,
  pressable,
  tabs,
  tabsListStyles,
  textarea,
} from "@/components/ui/appearance-base";

// 공통 스타일은 appearance-base.ts, 값은 styles/nemo.css의 --comp-*에 있다.
// 이 파일에는 NemoDrop만의 상태 표현(눌림, 비활성, 변형별 hover)만 둔다.
export const buttonVariants = buttonStyles({
  base: cn(pressable, "disabled:opacity-45"),
  variant: {
    default: "disabled:shadow-none",
    secondary:
      "ring-1 ring-(--sys-color-border-subtle) ring-inset hover:bg-(--sys-color-accent)",
    outline: "hover:ring-(--comp-button-outline-border-hover)",
    link: inlineLink.variant,
  },
  compoundVariants: inlineLink.compoundVariants,
});

// 연한 채움이 기본이다. 색은 --comp-badge-*가 정한다.
export const badgeVariants = badgeStyles({
  variant: {
    outline:
      "text-(--sys-color-muted-foreground) ring-1 ring-(--sys-color-border) ring-inset",
    neutral: "ring-1 ring-(--sys-color-border-subtle) ring-inset",
  },
});

const field = cn(commonField, fieldStates);

// 높이는 input에서만 붙인다.
export const fieldClassName = cn(field, fieldShape);

export const tabsListVariants = tabsListStyles({
  base: "flex",
  variant: { default: "ring-1 ring-(--sys-color-border-subtle) ring-inset" },
});

export const appearance = {
  buttonVariants,
  badgeVariants,
  tabsListVariants,
  input: cn(fieldClassName, fieldHeight),
  textarea: cn(field, textarea, "scrollbar-thin"),
  ...card,
  ...dialog,
  DialogOverlay: cn(dialog.DialogOverlay, "backdrop-blur-[2px]"),
  DialogContent: cn(dialog.DialogContent, dialogFluid),
  DialogClose: cn(
    dialog.DialogClose,
    "top-3 right-3 flex size-8 cursor-pointer items-center justify-center rounded-(--sys-radius-sm) text-(--sys-color-subtle-foreground) transition-colors hover:bg-(--sys-color-accent) hover:text-(--sys-color-foreground) focus-visible:ring-2 focus-visible:ring-(--sys-color-ring) focus-visible:outline-hidden [&_svg:not([class*='size-'])]:size-4",
  ),
  ...tabs,
  TabsTrigger: cn(
    tabs.TabsTrigger,
    "cursor-pointer gap-2 transition-[color,box-shadow] duration-(--sys-motion-fast) focus-visible:ring-2 focus-visible:ring-(--sys-color-ring) group-data-[variant=default]/tabs-list:h-(--comp-control-h-md)",
    // 선택 표시가 준비되기 전에도 테두리와 그림자를 그린다. 포커스 링과 겹치지 않게 그림자 하나로 쓴다.
    "data-[state=active]:shadow-[0_0_0_1px_var(--sys-color-border),var(--sys-shadow-xs)] group-data-[indicator]/segment:data-[state=active]:shadow-none",
  ),
  TabsIndicator: cn(
    tabs.TabsIndicator,
    "shadow-xs ring-1 ring-(--sys-color-border)",
  ),
  // 사용자가 탭을 바꿀 때만 새 내용이 방향을 따라 들어온다(data-motion은 Tabs가 붙인다).
  TabsContent: cn(
    tabs.TabsContent,
    "data-[motion]:data-[state=active]:animate-in data-[motion]:data-[state=active]:duration-(--comp-tabs-content-duration) data-[motion]:data-[state=active]:ease-(--comp-tabs-indicator-ease) data-[motion]:data-[state=active]:fade-in data-[motion=backward]:data-[state=active]:slide-in-from-left-3 data-[motion=forward]:data-[state=active]:slide-in-from-right-3",
  ),
};

// 앱에서는 선택한 테마만 포함하고 카탈로그에서는 같은 인터페이스로 전환한다.
export function useAppearance() {
  return appearance;
}
