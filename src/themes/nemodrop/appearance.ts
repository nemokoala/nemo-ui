import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-(--comp-control-radius) font-semibold outline-none select-none",
    "transition-[background-color,color,box-shadow,transform] duration-(--sys-motion-fast) active:scale-[0.98]",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
    "disabled:pointer-events-none disabled:opacity-45",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-brand hover:bg-primary-hover disabled:shadow-none",
        secondary:
          "bg-secondary text-secondary-foreground ring-1 ring-border-subtle ring-inset hover:bg-accent",
        outline:
          "bg-card text-foreground shadow-xs ring-1 ring-border ring-inset hover:bg-accent hover:ring-border-strong",
        ghost: "text-muted-foreground hover:bg-accent hover:text-foreground",
        soft: "bg-primary-soft text-primary-soft-foreground hover:bg-primary-soft-hover",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-hover",
        link: "h-auto px-0 text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-(--comp-control-h-md) px-4 text-sm",
        xs: "h-7 gap-1 rounded-sm px-2 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-(--comp-control-h-sm) gap-1.5 px-3 text-sm",
        lg: "h-(--comp-control-h-lg) px-5 text-base",
        icon: "size-(--comp-control-h-md)",
        "icon-xs": "size-7 rounded-sm [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-(--comp-control-h-sm)",
        "icon-lg": "size-(--comp-control-h-lg)",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
export const fieldClassName = cn(
  "w-full min-w-0 rounded-(--comp-control-radius) border border-border bg-muted px-3.5 text-base text-foreground outline-none",
  "transition-[border-color,box-shadow,background-color] duration-(--sys-motion-fast)",
  "placeholder:text-subtle-foreground hover:border-border-strong",
  "focus-visible:border-primary focus-visible:bg-card focus-visible:ring-4 focus-visible:ring-primary-soft",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "aria-invalid:border-destructive aria-invalid:ring-destructive-soft",
);

export const appearance = {
  buttonVariants,
  input: cn(fieldClassName, "h-(--comp-control-h-lg)"),
  textarea: cn(fieldClassName, "scrollbar-thin py-3 leading-relaxed"),
  Card: "flex flex-col gap-5 rounded-(--comp-panel-radius) border border-border bg-card py-(--comp-panel-padding) text-foreground shadow-sm",
  CardHeader:
    "grid auto-rows-min items-start gap-1.5 px-(--comp-panel-padding)",
  CardTitle: "text-lg font-semibold",
  CardDescription: "text-sm text-muted-foreground",
  CardAction: "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
  CardContent: "px-(--comp-panel-padding)",
  CardFooter: "flex items-center px-(--comp-panel-padding)",
};

// 앱에서는 선택한 테마만 포함하고 카탈로그에서는 같은 인터페이스로 전환한다.
export function useAppearance() {
  return appearance;
}
