import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "../src";
const meta = {
  title: "Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: { component: "처음 불러오는 콘텐츠의 자리를 유지합니다." },
    },
  },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { args: { className: "h-5 w-48" } };
export const Circle: Story = { args: { className: "size-12 rounded-full" } };
