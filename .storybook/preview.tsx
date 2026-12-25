import type { Preview } from "@storybook/react-vite";
import { useLayoutEffect, type ReactNode } from "react";
import { Service, type Theme } from "../src/components/ui/appearance";
import imagen from "../src/themes/imagen/preview.css?inline";
import nemodrop from "../src/themes/nemodrop/preview.css?inline";
import jukeroom from "../src/themes/jukeroom/preview.css?inline";
import nemonote from "../src/themes/nemonote/preview.css?inline";
import "./preview.css";

const sheets: Record<Theme, string> = {
  imagen,
  nemodrop,
  jukeroom,
  nemonote,
};

// 포털로 열리는 목록과 대화상자에도 같은 테마가 적용되어야 한다.
function ThemeScope({
  theme,
  mode,
  children,
}: {
  theme: Theme;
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
    sheet.textContent = sheets[theme] ?? imagen;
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
          { value: "jukeroom", title: "JukeRoom" },
          { value: "nemonote", title: "네모 노트" },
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
      <ThemeScope theme={context.globals.theme} mode={context.globals.mode}>
        {/* bare: 자체 레이아웃을 가진 스토리(Overview)는 .demo 공통 규칙을 받지 않는다. */}
        <div
          className={
            context.parameters.layout === "centered" || context.parameters.bare
              ? ""
              : "demo"
          }
        >
          <Story />
        </div>
      </ThemeScope>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: ["Overview", "Tokens", "Button", "Input", "Textarea", "Card"],
      },
    },
  },
} satisfies Preview;
