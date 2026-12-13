import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../src";
import { CardAnatomy, ExampleCard } from "./Examples";
import { guidePage } from "./docs/page";
import guide from "./docs/card.md?raw";

const meta = {
  title: "Card",
  tags: ["autodocs"],
  component: Card,
  parameters: {
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "관련된 정보와 동작을 한 덩어리로 묶는 면입니다. 머리글·본문·바닥 슬롯을 조합하고, 좌우 여백은 각 슬롯이 맞춥니다.",
      },
    },
  },
  argTypes: {
    children: {
      description: "슬롯(`CardHeader`, `CardContent`, `CardFooter` 등)",
      control: "text",
    },
    className: {
      description:
        "너비 등 배치만 덧붙입니다. 면의 색·모서리·그림자는 토큰이 정합니다.",
      control: "text",
    },
  },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본",
  args: { children: "카드 내용" },
};

export const States: Story = {
  name: "입력 폼",
  render: () => (
    <section>
      <ExampleCard />
    </section>
  ),
};

export const Anatomy: Story = {
  name: "구성 요소",
  render: () => (
    <section>
      <CardAnatomy />
    </section>
  ),
};

// 라이트 화면 안의 일부 영역에만 dark 클래스를 붙여도 컴포넌트 토큰이 다크 값으로 바뀐다.
export const NestedDark: Story = {
  name: "부분 다크 영역",
  render: () => (
    <section className="columns">
      <CardAnatomy />
      <div className="dark nested-dark">
        <CardAnatomy />
      </div>
    </section>
  ),
};
