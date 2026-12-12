import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "../src";
const meta = {
  title: "Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "여러 줄을 입력합니다. 오류 설명은 aria-describedby로 연결합니다.",
      },
    },
  },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  args: { "aria-label": "메모", placeholder: "메모를 입력하세요" },
};
export const Disabled: Story = {
  args: { "aria-label": "메모", defaultValue: "저장된 내용", disabled: true },
};
export const ReadOnly: Story = {
  args: { "aria-label": "메모", defaultValue: "읽기 전용", readOnly: true },
};
