import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoadingButton } from "../src";
const meta = {
  title: "LoadingButton",
  component: LoadingButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "요청 중 너비와 접근 가능한 이름을 유지하고 중복 제출을 막습니다.",
      },
    },
  },
} satisfies Meta<typeof LoadingButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { args: { loading: false, children: "저장" } };
export const Pending: Story = { args: { loading: true, children: "저장" } };
