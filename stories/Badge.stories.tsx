import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../src";
import { guidePage } from "./docs/page";
import guide from "./docs/badge.md?raw";
const meta = {
  title: "Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "분류나 상태를 짧은 낱말로 표시합니다. 누르는 요소가 아니며, 색과 함께 상태 이름을 씁니다. 세 서비스에 모두 있고 채움 방식은 테마가 정합니다.",
      },
    },
  },
  argTypes: {
    children: { description: "상태·분류 낱말", control: "text" },
    variant: {
      description: "강조 정도",
      table: { defaultValue: { summary: '"default"' } },
      control: "select",
      options: [
        "default",
        "secondary",
        "outline",
        "neutral",
        "soft",
        "destructive",
      ],
    },
    asChild: {
      description: "자식 요소(`<a>` 등)에 모양을 넘깁니다.",
      table: { defaultValue: { summary: "false" } },
      control: false,
    },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { name: "기본", args: { children: "신규" } };
export const Outline: Story = {
  name: "중립 상태",
  args: { variant: "outline", children: "처리 중" },
};
export const Error: Story = {
  name: "오류",
  args: { variant: "destructive", children: "실패" },
};
