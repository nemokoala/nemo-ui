import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, Label } from "../src";
import { guidePage } from "./docs/page";
import guide from "./docs/checkbox.md?raw";
const meta = {
  title: "Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "여러 항목을 골라 두었다가 저장·제출할 때 씁니다. 즉시 적용되는 설정은 Switch를 씁니다. Space로 전환합니다. ImageGen에만 있습니다.",
      },
    },
  },
  argTypes: {
    checked: {
      description: '제어 모드의 값. `true`, `false`, `"indeterminate"`',
      control: "select",
      options: [true, false, "indeterminate"],
    },
    defaultChecked: {
      description: "비제어 모드의 처음 값",
      control: "boolean",
    },
    onCheckedChange: {
      description: '`(checked: boolean | "indeterminate") => void`',
      control: false,
    },
    disabled: {
      description: "바꿀 수 없고 포커스도 받지 않음",
      table: { defaultValue: { summary: "false" } },
      control: "boolean",
    },
    required: { description: "폼 제출 시 필수", control: "boolean" },
    name: { description: "폼 제출 이름", control: "text" },
    value: {
      description: "폼 제출 값",
      table: { defaultValue: { summary: '"on"' } },
      control: "text",
    },
    "aria-label": {
      description: "라벨을 화면에 둘 수 없을 때의 이름. 보통은 `Label htmlFor`",
      control: "text",
    },
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { name: "기본", args: { "aria-label": "선택" } };
export const Checked: Story = {
  name: "선택됨",
  args: { "aria-label": "선택", defaultChecked: true },
};
export const Disabled: Story = {
  name: "비활성",
  args: { "aria-label": "선택", disabled: true },
};
export const WithLabel: Story = {
  name: "라벨 연결",
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="hide-explicit" />
      <Label htmlFor="hide-explicit">청소년 이용 불가 곡 숨기기</Label>
    </div>
  ),
};
