import type { Meta, StoryObj } from "@storybook/react-vite";
import { SettingsIcon } from "lucide-react";
import { Button, Tooltip, TooltipProvider } from "../src";
import { guidePage } from "./docs/page";
import guide from "./docs/tooltip.md?raw";

const settings = (
  <Button type="button" variant="ghost" size="icon" aria-label="설정">
    <SettingsIcon />
  </Button>
);
// 화면 비교와 접근성 검사가 뜬 모습을 보도록 포커스로 연다.
const open: Story["play"] = async ({ canvasElement }) =>
  canvasElement.querySelector("button")?.focus();

const meta = {
  title: "Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
  parameters: {
    layout: "centered",
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "아이콘 버튼의 이름이나 짧은 보충 설명을 마우스와 키보드로 보여 줍니다. NemoDrop, JukeRoom, 네모 노트에 있습니다.",
      },
    },
  },
  args: { label: "설정", children: settings },
  argTypes: {
    label: { description: "보여 줄 글", control: "text" },
    describe: {
      description: "버튼 이름에 없는 내용일 때 화면 낭독기에도 전달",
      table: { defaultValue: { summary: "false" } },
      control: "boolean",
    },
    side: {
      description: "뜨는 쪽. 자리가 없으면 반대쪽에 뜬다",
      table: { defaultValue: { summary: "bottom" } },
      control: "select",
      options: ["top", "right", "bottom", "left"],
    },
    children: { description: "Button 하나", control: false },
  },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "기본" };
export const Open: Story = { name: "아이콘 버튼 이름", play: open };
export const Description: Story = {
  name: "긴 보충 설명",
  args: {
    label: "연결되면 자동으로 전송합니다. 이 기기에 보관 중: 변경 3개",
    describe: true,
    children: (
      <Button type="button" variant="outline">
        전송 대기 3
      </Button>
    ),
  },
  play: open,
};
