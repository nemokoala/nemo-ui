// Storybook 전용. 앱에는 이 파일 대신 선택한 테마의 src/themes/<theme>/appearance.ts가
// components/ui/appearance.ts로 들어간다. 컴포넌트는 테마 이름을 모른다.
import { createContext, useContext } from "react";
import { appearance as imagen } from "../../themes/imagen/appearance";
import { appearance as nemodrop } from "../../themes/nemodrop/appearance";
import { appearance as jukeroom } from "../../themes/jukeroom/appearance";
export {
  badgeVariants,
  buttonVariants,
  fieldClassName,
  tabsListVariants,
} from "../../themes/imagen/appearance";

// 네모 노트는 색(tokens.css)만 다르고 모양은 JukeRoom 파일을 그대로 받는다.
export const themes = { imagen, nemodrop, jukeroom, nemonote: jukeroom };
export type Theme = keyof typeof themes;
export const Service = createContext<Theme>("imagen");

// 세 테마가 같은 variant·size와 같은 슬롯을 제공해야 앱 코드가 그대로 동작한다.
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
type Options<T extends { buttonVariants: (...args: never[]) => unknown }> =
  NonNullable<Parameters<T["buttonVariants"]>[0]>;
type Shape<T> = {
  [K in keyof T]: K extends
    "buttonVariants" | "badgeVariants" | "tabsListVariants"
    ? unknown
    : T[K];
};
type BadgeOptions<T extends { badgeVariants: (...args: never[]) => unknown }> =
  NonNullable<Parameters<T["badgeVariants"]>[0]>;
type TabsOptions<
  T extends { tabsListVariants: (...args: never[]) => unknown },
> = NonNullable<Parameters<T["tabsListVariants"]>[0]>;
const parity: [
  Same<Options<typeof imagen>, Options<typeof nemodrop>>,
  Same<Options<typeof imagen>, Options<typeof jukeroom>>,
  Same<BadgeOptions<typeof imagen>, BadgeOptions<typeof nemodrop>>,
  Same<BadgeOptions<typeof imagen>, BadgeOptions<typeof jukeroom>>,
  Same<TabsOptions<typeof imagen>, TabsOptions<typeof nemodrop>>,
  Same<TabsOptions<typeof imagen>, TabsOptions<typeof jukeroom>>,
  Same<Shape<typeof imagen>, Shape<typeof nemodrop>>,
  Same<Shape<typeof imagen>, Shape<typeof jukeroom>>,
] = [true, true, true, true, true, true, true, true];
void parity;

export function useAppearance() {
  return themes[useContext(Service)] ?? imagen;
}
