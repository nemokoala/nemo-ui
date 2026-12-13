import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "../src";
import { guidePage } from "./docs/page";
import guide from "./docs/textarea.md?raw";
const meta = {
  title: "Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "여러 줄을 입력합니다. 라벨·오류 연결은 Input과 같고, 높이와 안쪽 여백은 `--comp-textarea-*` 토큰이 정합니다.",
      },
    },
  },
  argTypes: {
    "aria-label": {
      description: "화면에 라벨을 둘 수 없을 때의 이름",
      control: "text",
    },
    placeholder: { description: "입력 예시", control: "text" },
    rows: {
      description:
        "처음 보이는 줄 수. 테마마다 적용 방식이 다릅니다(가이드 참고).",
      control: "number",
    },
    maxLength: { description: "최대 글자 수", control: "number" },
    disabled: { description: "수정·포커스 불가", control: "boolean" },
    readOnly: { description: "수정 불가, 값은 제출됨", control: "boolean" },
    "aria-invalid": { description: "오류 테두리와 링", control: "boolean" },
  },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  name: "기본",
  args: { "aria-label": "메모", placeholder: "메모를 입력하세요" },
};
export const Disabled: Story = {
  name: "비활성",
  args: { "aria-label": "메모", defaultValue: "저장된 내용", disabled: true },
};
export const ReadOnly: Story = {
  name: "읽기 전용",
  args: { "aria-label": "메모", defaultValue: "읽기 전용", readOnly: true },
};
