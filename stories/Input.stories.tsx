import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../src";
import { Fields } from "./Examples";

const meta = {
  title: "Input",
  tags: ["autodocs"],
  component: Input,
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본",
  args: {
    "aria-label": "이름",
    placeholder: "이름",
    disabled: false,
    "aria-invalid": false,
  },
};

export const States: Story = {
  name: "기본 · 오류 · 비활성",
  render: () => (
    <section>
      <Fields />
    </section>
  ),
};

export const ReadOnly: Story = {
  args: { "aria-label": "이름", defaultValue: "읽기 전용", readOnly: true },
};
export const Invalid: Story = {
  render: () => (
    <label>
      표시 이름
      <Input defaultValue="가" aria-invalid aria-describedby="message" />
      <span role="alert" id="message">
        두 글자 이상 입력하세요.
      </span>
    </label>
  ),
};
export const Disabled: Story = {
  args: { "aria-label": "이름", placeholder: "사용할 수 없음", disabled: true },
};
