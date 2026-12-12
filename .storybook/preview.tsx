import type { Preview } from "@storybook/react-vite";
import { useLayoutEffect, type ReactNode } from "react";
import { Service } from "../src/components/ui/appearance";
import imagen from "../src/themes/imagen/preview.css?inline";
import nemodrop from "../src/themes/nemodrop/preview.css?inline";
import "./preview.css";

// 포털로 열리는 목록과 대화상자에도 같은 테마가 적용되어야 한다.
function Theme({
  theme,
  mode,
  children,
}: {
  theme: string;
  mode: string;
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.lang = "ko";
    html.dataset.theme = theme;
    html.dataset.mode = mode;
    html.style.colorScheme = mode;
    html.classList.toggle("dark", mode === "dark");
    let sheet = document.getElementById("nemo-theme");
    if (!sheet) {
      sheet = document.createElement("style");
      sheet.id = "nemo-theme";
      document.head.appendChild(sheet);
    }
    sheet.textContent = theme === "nemodrop" ? nemodrop : imagen;
  }, [theme, mode]);
  return <Service.Provider value={theme}>{children}</Service.Provider>;
}

export default {
  globalTypes: {
    theme: {
      description: "서비스",
      toolbar: {
        icon: "paintbrush",
        dynamicTitle: true,
        items: [
          { value: "imagen", title: "ImageGen" },
          { value: "nemodrop", title: "NemoDrop" },
        ],
      },
    },
    mode: {
      description: "화면 모드",
      toolbar: {
        icon: "contrast",
        dynamicTitle: true,
        items: [
          { value: "light", title: "라이트" },
          { value: "dark", title: "다크" },
        ],
      },
    },
  },
  initialGlobals: { theme: "imagen", mode: "light" },
  decorators: [
    (Story, context) => (
      <Theme theme={context.globals.theme} mode={context.globals.mode}>
        <div className={context.parameters.layout === "centered" ? "" : "demo"}>
          <Story />
        </div>
      </Theme>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    backgrounds: { disable: true },
    options: {
      storySort: { order: ["Overview", "Tokens", "Button", "Input", "Card"] },
    },
  },
} satisfies Preview;
