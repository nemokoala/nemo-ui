import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Input } from "../src";
import { FieldMatrix, Fields } from "./Examples";
import { guidePage } from "./docs/page";
import guide from "./docs/input.md?raw";

const meta = {
  title: "Input",
  tags: ["autodocs"],
  component: Input,
  parameters: {
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "한 줄 텍스트 입력칸입니다. `<input>` 하나만 그리므로 라벨과 오류 문구는 쓰는 쪽에서 연결합니다.",
      },
    },
  },
  argTypes: {
    "aria-label": {
      description:
        "화면에 라벨을 둘 수 없을 때의 이름. 보통은 `<label htmlFor>`를 씁니다.",
      control: "text",
    },
    placeholder: {
      description: "입력 예시. 라벨을 대신하지 않습니다.",
      control: "text",
    },
    type: {
      description: "입력 종류",
      table: { defaultValue: { summary: '"text"' } },
      control: "select",
      options: ["text", "email", "password", "search", "number", "tel", "url"],
    },
    disabled: {
      description: "수정·포커스 불가. 값은 폼 제출에서 빠집니다.",
      control: "boolean",
    },
    readOnly: {
      description: "포커스·복사는 되지만 수정 불가. 값은 제출됩니다.",
      control: "boolean",
    },
    "aria-invalid": {
      description:
        "참이면 오류 테두리와 링을 그립니다. 오류 문구는 `aria-describedby`로 연결합니다.",
      control: "boolean",
    },
  },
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

export const WithAction: Story = {
  name: "검색 입력과 버튼",
  render: () => (
    <div className="flex w-full max-w-md items-center gap-2">
      <Input type="search" aria-label="검색어" placeholder="곡명 또는 아티스트" />
      <Button type="button" variant="solid" size="field">
        검색
      </Button>
    </div>
  ),
};

export const States: Story = {
  name: "기본 · 오류 · 비활성",
  render: () => (
    <section>
      <Fields />
    </section>
  ),
};

export const Matrix: Story = {
  name: "입력과 여러 줄 입력",
  render: () => (
    <section>
      <FieldMatrix />
    </section>
  ),
};

export const ReadOnly: Story = {
  name: "읽기 전용",
  args: { "aria-label": "이름", defaultValue: "읽기 전용", readOnly: true },
};
export const Invalid: Story = {
  name: "오류 문구 연결",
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
  name: "비활성",
  args: { "aria-label": "이름", placeholder: "사용할 수 없음", disabled: true },
};
