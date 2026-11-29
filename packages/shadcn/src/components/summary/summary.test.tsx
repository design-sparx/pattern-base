import { render, screen } from "@testing-library/react";

import { describeVariantParts } from "@/test/variant-parts";

import {
  Summary,
  SummaryCard,
  SummaryCollapsible,
  SummaryInline,
} from "./summary";

describeVariantParts(
  "Summary",
  Summary,
  {
    card: SummaryCard,
    inline: SummaryInline,
    collapsible: SummaryCollapsible,
  },
  {
    content: "Long text",
    originalLength: 100,
    summaryLength: 20,
    onCopy: vi.fn(),
    onRegenerate: vi.fn(),
    onExpand: vi.fn(),
  },
);

describe("Summary", () => {
  it("renders content", () => {
    render(<Summary content="Long text" title="Research Summary" />);
    expect(screen.getByText("Research Summary")).toBeInTheDocument();
    expect(screen.getByText("Long text")).toBeInTheDocument();
  });
});
