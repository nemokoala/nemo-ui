import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label, Switch } from "../src";
import { guidePage } from "./docs/page";
import guide from "./docs/switch.md?raw";
const meta = {
  title: "Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "누르는 즉시 적용되는 켜기·끄기 설정에 씁니다. 상태가 바뀌어도 이름은 그대로 둡니다. ImageGen에만 있습니다.",
      },
    },
  },
  argTypes: {
    checked: { description: "제어 모드의 값", control: "boolean" },
    defaultChecked: {
      description: "비제어 모드의 처음 값",
      control: "boolean",
    },
    onCheckedChange: {
      description: "`(checked: boolean) => void`",
      control: false,
    },
    disabled: {
      description: "바꿀 수 없고 포커스도 받지 않음",
      table: { defaultValue: { summary: "false" } },
      control: "boolean",
    },
    name: { description: "폼 제출 이름", control: "text" },
    "aria-label": {
      description: "라벨을 화면에 둘 수 없을 때의 이름. 보통은 `Label htmlFor`",
      control: "text",
    },
  },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { name: "기본", args: { "aria-label": "알림" } };
export const On: Story = {
  name: "켜짐",
  args: { "aria-label": "알림", defaultChecked: true },
};
export const Disabled: Story = {
  name: "비활성",
  args: { "aria-label": "알림", disabled: true },
};
export const WithLabel: Story = {
  name: "라벨 연결",
  render: () => (
    <div className="flex items-center gap-2">
      <Switch id="autoplay" defaultChecked />
      <Label htmlFor="autoplay">자동 재생</Label>
    </div>
  ),
};
