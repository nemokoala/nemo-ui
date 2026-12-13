import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlainButton } from "../src";
import { guidePage } from "./docs/page";
import guide from "./docs/plain-button.md?raw";
const meta = {
  title: "PlainButton",
  component: PlainButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      page: guidePage(guide),
      description: {
        component:
          'Button 변형으로 담기지 않는 모양의 클릭 영역입니다. 모양은 `className`이 정하고, 키보드 조작·포커스 링·`type="button"`은 이 컴포넌트가 맡습니다. ImageGen에만 있습니다.',
      },
    },
  },
  argTypes: {
    children: { description: "안에 그릴 내용", control: "text" },
    "aria-label": {
      description: "글자가 없을 때 동작 이름",
      control: "text",
    },
    type: {
      description: "폼 안에서도 제출하지 않도록 기본값이 button",
      table: { defaultValue: { summary: '"button"' } },
      control: "select",
      options: ["button", "submit", "reset"],
    },
    disabled: { description: "누를 수 없음", control: "boolean" },
    className: { description: "모양(크기·모서리·배경 등)", control: "text" },
  },
} satisfies Meta<typeof PlainButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  name: "기본",
  args: { children: "×", "aria-label": "닫기" },
};
export const Disabled: Story = {
  name: "비활성",
  args: { children: "×", "aria-label": "닫기", disabled: true },
};
