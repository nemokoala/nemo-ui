import { createContext, useContext } from "react";
import { appearance as imagen } from "../../themes/imagen/appearance";
import { appearance as nemodrop } from "../../themes/nemodrop/appearance";
export { buttonVariants, fieldClassName } from "../../themes/imagen/appearance";
export const Service = createContext("imagen");

export function useAppearance() {
  if (useContext(Service) !== "nemodrop") return imagen;
  // 사진 위 동작은 제품 색에 관계없이 같은 대비를 유지한다.
  return {
    ...nemodrop,
    buttonVariants(options: Parameters<typeof imagen.buttonVariants>[0]) {
      if (options?.variant === "overlay") return imagen.buttonVariants(options);
      return nemodrop.buttonVariants({ ...options, variant: options?.variant });
    },
  };
}
