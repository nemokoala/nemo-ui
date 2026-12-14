import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../src";
import { ButtonMatrix, Buttons } from "./Examples";
import { guidePage } from "./docs/page";
import guide from "./docs/button.md?raw";

const meta = {
  title: "Button",
  tags: ["autodocs"],
  component: Button,
  parameters: {
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "누르면 바로 동작이 실행되는 기본 버튼입니다. 모양은 `variant`, 높이와 여백은 `size`로 고릅니다.",
      },
    },
  },
  argTypes: {
    children: {
      description: "버튼 문구. 아이콘만 쓰면 `aria-label`을 함께 줍니다.",
    },
    variant: {
      description: "모양과 강조 정도",
      table: { defaultValue: { summary: '"default"' } },
      control: "select",
      options: [
        "default",
        "secondary",
        "soft",
        "ghost",
        "muted",
        "danger-ghost",
        "reaction",
        "solid",
        "floating",
        "glass",
        "outline",
        "link",
        "destructive",
        "overlay",
      ],
    },
    size: {
      description: "높이·여백. `icon-*`은 아이콘만 있는 정사각형",
      table: { defaultValue: { summary: '"default"' } },
      control: "select",
      options: [
        "xs",
        "sm",
        "default",
        "lg",
        "icon-xs",
        "icon-sm",
        "icon",
        "field",
        "icon-control",
        "icon-lg",
      ],
    },
    asChild: {
      description: "자식 요소(`<a>`, `Link`)를 버튼 모양으로 렌더",
      table: { defaultValue: { summary: "false" } },
      control: false,
    },
    disabled: { description: "누를 수 없고 포커스도 받지 않음" },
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

export const Matrix: Story = {
  name: "모든 변형과 크기",
  render: () => (
    <section>
      <ButtonMatrix />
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
