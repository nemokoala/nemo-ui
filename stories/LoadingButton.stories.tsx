import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoadingButton } from "../src";
import { guidePage } from "./docs/page";
import guide from "./docs/loading-button.md?raw";
const meta = {
  title: "LoadingButton",
  component: LoadingButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "서버 응답을 기다리는 동작의 버튼입니다. 요청 중에는 비활성·`aria-busy`가 되고, 너비와 접근 가능한 이름은 그대로 유지합니다. ImageGen에만 있습니다.",
      },
    },
  },
  argTypes: {
    loading: {
      description: "요청 중 여부 (필수)",
      type: { name: "boolean", required: true },
      control: "boolean",
    },
    children: { description: "버튼 문구", control: "text" },
    type: {
      description: '폼 제출 버튼이면 `"submit"`',
      table: { defaultValue: { summary: '"button"' } },
      control: "select",
      options: ["button", "submit", "reset"],
    },
    variant: {
      description: "Button과 같은 모양 변형",
      table: { defaultValue: { summary: '"default"' } },
      control: "select",
      options: [
        "default",
        "secondary",
        "soft",
        "ghost",
        "outline",
        "link",
        "destructive",
        "overlay",
      ],
    },
    size: {
      description: "Button과 같은 크기",
      table: { defaultValue: { summary: '"default"' } },
      control: "select",
      options: ["xs", "sm", "default", "lg"],
    },
    disabled: {
      description: "`loading`과 별개인 비활성. 둘 중 하나라도 참이면 비활성",
      control: "boolean",
    },
  },
} satisfies Meta<typeof LoadingButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  name: "기본",
  args: { loading: false, children: "저장" },
};
export const Pending: Story = {
  name: "요청 중",
  args: { loading: true, children: "저장" },
};
