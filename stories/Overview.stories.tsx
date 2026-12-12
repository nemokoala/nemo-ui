import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../src";
import { ExampleCard, Tokens } from "./Examples";

export default { title: "Overview" } satisfies Meta;

export const Playground: StoryObj = {
  name: "한눈에 보기",
  render: () => (
    <section>
      <header>
        <h1>Nemo UI</h1>
        <p>
          상단에서 서비스와 화면 모드를 바꿔 보세요. Tab 키로 포커스를 확인할 수
          있습니다.
        </p>
      </header>
      <div className="columns">
        <ExampleCard />
        <Card>
          <h2>주요 토큰</h2>
          <Tokens compact />
        </Card>
      </div>
    </section>
  ),
};
