// 테마의 appearance.ts를 Node에서 그대로 불러온다. 타입은 Node가 지우고 "@/" 경로만 src로 잇는다.
import { registerHooks } from "node:module";

const src = new URL("../src/", import.meta.url).href;
registerHooks({
  resolve(specifier, context, next) {
    return next(
      specifier.startsWith("@/") ? src + specifier.slice(2) + ".ts" : specifier,
      context,
    );
  },
});

export const variants = [
  "default",
  "soft",
  "destructive",
  "outline",
  "secondary",
  "ghost",
  "muted",
  "danger-ghost",
  "reaction",
  "solid",
  "floating",
  "glass",
  "link",
  "overlay",
];
export const sizes = [
  "default",
  "xs",
  "sm",
  "lg",
  "icon",
  "icon-xs",
  "icon-sm",
  "field",
  "icon-control",
  "icon-lg",
];

export const badgeVariantNames = [
  "default",
  "secondary",
  "destructive",
  "outline",
  "neutral",
  "soft",
];

export const tabsListVariantNames = ["default", "line"];

// 테마가 내보내는 모든 클래스 문자열: 버튼은 variant × size, 배지는 variant, 나머지는 슬롯 이름별.
export async function load(theme) {
  const {
    appearance,
    badgeVariants,
    buttonVariants,
    fieldClassName,
    tabsListVariants,
  } = await import(src + "themes/" + theme + "/appearance.ts");
  const buttons = {};
  for (const variant of variants)
    for (const size of sizes)
      buttons[variant + "/" + size] = buttonVariants({ variant, size });
  const badges = {};
  for (const variant of badgeVariantNames)
    badges[variant] = badgeVariants({ variant });
  const tabsLists = {};
  for (const variant of tabsListVariantNames)
    tabsLists["TabsList:" + variant] = tabsListVariants({ variant });
  const {
    buttonVariants: same,
    badgeVariants: sameBadge,
    tabsListVariants: sameTabs,
    ...slots
  } = appearance;
  return {
    button: (variant = "default", size = "default") =>
      buttons[variant + "/" + size].split(" "),
    buttonVariants,
    buttons,
    badges,
    tabsLists,
    slots: { fieldClassName, ...slots },
    same:
      same === buttonVariants &&
      sameBadge === badgeVariants &&
      sameTabs === tabsListVariants,
  };
}
