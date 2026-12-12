import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../src";
import { Buttons } from "./Examples";

const meta = {
  title: "Button",
  tags: ["autodocs"],
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "soft",
        "ghost",
        "outline",
        "link",
        "destructive",
      ],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "default", "lg", "icon", "icon-sm", "icon-xs"],
    },
    asChild: { control: false },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본",
  args: {
    children: "저장",
    size: "default",
    variant: "default",
    disabled: false,
  },
};

export const States: Story = {
  name: "종류와 크기",
  render: () => (
    <section>
      <Buttons />
    </section>
  ),
};

export const Disabled: Story = { args: { children: "저장", disabled: true } };
export const Link: Story = {
  render: () => (
    <Button asChild variant="link">
      <a href="#example">도움말</a>
    </Button>
  ),
};
export const Icon: Story = {
  args: { size: "icon", "aria-label": "추가", children: "+" },
};
