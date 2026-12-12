import type { StorybookConfig } from "@storybook/react-vite";

export default {
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs"],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  features: { sidebarOnboardingChecklist: false },
  viteFinal: (config) => ({
    ...config,
    resolve: {
      ...config.resolve,
      alias: {
        "@": decodeURIComponent(
          new URL("../src", import.meta.url).pathname,
        ).replace(/^\/([A-Za-z]:)/, "$1"),
      },
    },
    envDir: false,
    publicDir: false,
  }),
} satisfies StorybookConfig;
