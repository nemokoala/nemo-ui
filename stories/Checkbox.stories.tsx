import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "../src";
const meta = {
  title: "Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "여러 항목을 선택할 때 사용합니다. Space로 전환합니다.",
      },
    },
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { args: { "aria-label": "선택" } };
export const Checked: Story = {
  args: { "aria-label": "선택", defaultChecked: true },
};
export const Disabled: Story = {
  args: { "aria-label": "선택", disabled: true },
};
