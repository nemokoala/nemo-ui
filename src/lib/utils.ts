import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["caption", "note", "micro", "display", "body"],
      radius: ["check", "modal"],
      shadow: ["brand"],
    },
  },
});
export function cn(...values: ClassValue[]) {
  return merge(clsx(values));
}
