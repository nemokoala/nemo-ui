import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../src";
import { guidePage } from "./docs/page";
import guide from "./docs/table.md?raw";

const meta = {
  title: "Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      page: guidePage(guide),
      description: {
        component:
          "정렬이나 상태 없이 정해진 순서로 보여 주는 표입니다. 정렬·로딩·빈 상태가 필요하면 DataTable(Examples 문서)을 씁니다. ImageGen에만 있습니다.",
      },
    },
  },
  argTypes: {
    children: {
      description: "`TableCaption`, `TableHeader`, `TableBody`, `TableFooter`",
      control: false,
    },
    className: { description: "`<table>`에 덧붙일 클래스", control: "text" },
  },
} satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;

const rows = [
  { month: "1월", plays: 1240, rooms: 38 },
  { month: "2월", plays: 1385, rooms: 41 },
  { month: "3월", plays: 1702, rooms: 52 },
];

export const Default: Story = {
  name: "기본",
  render: () => (
    <Table>
      <TableCaption>분기별 재생 수</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>월</TableHead>
          <TableHead className="text-right">재생</TableHead>
          <TableHead className="text-right">방</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.month}>
            <TableCell>{row.month}</TableCell>
            <TableCell className="text-right tabular-nums">
              {row.plays.toLocaleString("ko-KR")}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {row.rooms}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>합계</TableCell>
          <TableCell className="text-right tabular-nums">
            {rows
              .reduce((sum, row) => sum + row.plays, 0)
              .toLocaleString("ko-KR")}
          </TableCell>
          <TableCell className="text-right tabular-nums">
            {rows.reduce((sum, row) => sum + row.rooms, 0)}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};

export const Relaxed: Story = {
  render: () => (
    <Table spacing="relaxed">
      <TableHeader><TableRow><TableHead>기간</TableHead><TableHead>합계</TableHead></TableRow></TableHeader>
      <TableBody><TableRow><TableCell>이번 주</TableCell><TableCell emphasis>1,000</TableCell></TableRow></TableBody>
    </Table>
  ),
};
