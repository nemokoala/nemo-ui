import { Card } from "../src";
import { TokenLayers, Tokens } from "./Examples";

export default { title: "Tokens" };
export const Layers = {
  name: "3계층 구조",
  render: () => (
    <section>
      <header>
        <h1>토큰 계층</h1>
        <p>
          원시 값 → 의미 역할 → 컴포넌트 규격 순서로 연결됩니다. 상단에서
          서비스와 화면 모드를 바꾸면 같은 이름의 값이 바뀝니다.
        </p>
      </header>
      <TokenLayers />
    </section>
  ),
};
export const All = {
  name: "주요 색",
  render: () => (
    <section>
      <Card>
        <h1>의미 색</h1>
        <Tokens />
      </Card>
    </section>
  ),
};
