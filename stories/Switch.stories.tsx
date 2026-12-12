import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "../src";
const meta = {
  title: "Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "즉시 적용하는 설정에 사용합니다. 상태가 바뀌어도 이름을 유지합니다.",
      },
    },
  },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { args: { "aria-label": "알림" } };
export const On: Story = {
  args: { "aria-label": "알림", defaultChecked: true },
};
export const Disabled: Story = {
  args: { "aria-label": "알림", disabled: true },
};
