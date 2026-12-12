import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlainButton } from "../src";
const meta = {
  title: "PlainButton",
  component: PlainButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "별도 모양이 필요한 클릭 영역에 사용합니다. 아이콘에 동작 이름을 붙입니다.",
      },
    },
  },
} satisfies Meta<typeof PlainButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { args: { children: "×", "aria-label": "닫기" } };
export const Disabled: Story = {
  args: { children: "×", "aria-label": "닫기", disabled: true },
};
