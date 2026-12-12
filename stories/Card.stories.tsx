import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../src";
import { ExampleCard } from "./Examples";

const meta = {
  title: "Card",
  tags: ["autodocs"],
  component: Card,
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
