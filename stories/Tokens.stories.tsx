import { Card } from "../src";
import { Tokens } from "./Examples";

export default { title: "Tokens" };
export const All = {
  name: "전체 토큰",
  render: () => (
    <section>
      <Card>
        <h1>의미 토큰</h1>
        <Tokens />
      </Card>
    </section>
  ),
};
