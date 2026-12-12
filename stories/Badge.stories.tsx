import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../src";
const meta = {
  title: "Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "분류나 상태를 짧게 표시합니다. 색과 함께 상태 이름도 표시합니다.",
      },
    },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { args: { children: "신규" } };
export const Outline: Story = {
  args: { variant: "outline", children: "처리 중" },
};
export const Error: Story = {
  args: { variant: "destructive", children: "실패" },
};
