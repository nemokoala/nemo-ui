import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "../src";
import { guidePage } from "./docs/page";
import guide from "./docs/skeleton.md?raw";
const meta = {
  title: "Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "처음 불러오는 콘텐츠의 자리를 같은 크기로 잡아 둡니다. 크기와 모양은 `className`으로 정합니다. ImageGen에만 있습니다.",
      },
    },
  },
  argTypes: {
    className: {
      description: "높이·너비·모서리. 예: `h-4 w-48`, `size-10 rounded-full`",
      control: "text",
    },
    "aria-hidden": {
      description:
        "자리 표시는 읽지 않도록 숨깁니다. 감싸는 영역에 `aria-busy`를 둡니다.",
      control: "boolean",
    },
  },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  name: "기본",
  args: { className: "h-5 w-48", "aria-hidden": true },
};
export const Circle: Story = {
  name: "원형",
  args: { className: "size-12 rounded-full", "aria-hidden": true },
};
