import type { Meta, StoryObj } from "@storybook/react-vite";
import { Overview } from "./Overview";

// bare: .demo 공통 여백·규칙 없이 Overview가 자체 레이아웃을 쓴다.
export default {
  title: "Overview",
  parameters: { bare: true },
} satisfies Meta;

export const Playground: StoryObj = {
  name: "한눈에 보기",
  render: (_, { globals }) => <Overview mode={globals.mode} />,
};
