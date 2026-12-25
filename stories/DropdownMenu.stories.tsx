import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  FolderInputIcon,
  MoreHorizontalIcon,
  PinIcon,
  Trash2Icon,
} from "lucide-react";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../src";
import { guidePage } from "./docs/page";
import guide from "./docs/dropdown-menu.md?raw";

const meta = {
  title: "DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "버튼을 누르면 뜨는 짧은 동작 목록입니다. 네모 노트에 있습니다.",
      },
    },
  },
  argTypes: {
    defaultOpen: { description: "처음부터 열어 둔다", control: false },
  },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="ghost" size="icon" aria-label="노트 메뉴">
          <MoreHorizontalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <PinIcon />맨 위에 고정
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <FolderInputIcon />
          폴더로 옮기기
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2Icon />
          휴지통으로 옮기기
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
} satisfies Meta<typeof DropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "기본" };
// 화면 비교와 접근성 검사가 뜬 모습을 보도록 열어 둔다. 문서에서는 화면을 막지 않게 뺀다.
// 모달로 열면 Radix가 뒤 화면을 aria-hidden으로 가려 axe가 버튼을 위반으로 센다. 포커스는 메뉴 안에
// 갇혀 있어 실제 문제가 아니므로, 메뉴 자체를 검사하도록 비모달로 연다.
export const Open: Story = {
  name: "열린 모습",
  tags: ["!autodocs"],
  args: { defaultOpen: true, modal: false },
};
// 강조된 위험 항목의 글자 대비를 접근성 검사가 보게 한다.
export const Highlighted: Story = {
  ...Open,
  name: "위험 항목 강조",
  play: async ({ canvasElement }) =>
    canvasElement.ownerDocument
      .querySelector<HTMLElement>("[data-variant=destructive]")
      ?.focus(),
};
