import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { SynthesisInsight, SynthesisSource } from "@patternbase/core";

import { Synthesis } from "./synthesis";

const sources: SynthesisSource[] = [
  {
    id: "s1",
    title: "Report A",
    content: "Quarterly numbers",
    url: "https://example.com/a",
    relevance: 0.9,
  },
  { id: "s2", title: "Report B", content: "" },
];

const insights: SynthesisInsight[] = [
  {
    id: "i1",
    text: "Revenue grew",
    type: "fact",
    confidence: 0.75,
    sourceIds: ["s1", "missing"],
  },
  { id: "i2", text: "Costs may fall", sourceIds: [] },
];

describe("Synthesis", () => {
  it("renders title, source count, insights and sources", () => {
    render(<Synthesis sources={sources} insights={insights} />);
    expect(screen.getByText("Synthesis")).toBeInTheDocument();
    expect(screen.getByText("2 sources")).toBeInTheDocument();
    expect(screen.getByText("Revenue grew")).toBeInTheDocument();
    expect(screen.getByText("fact")).toBeInTheDocument();
    expect(screen.getByText("Insights")).toBeInTheDocument();
    expect(screen.getByText("Sources")).toBeInTheDocument();
    expect(screen.getByText("90% relevant")).toBeInTheDocument();
  });

  it("renders a custom title and nothing else for empty data", () => {
    render(<Synthesis sources={[]} insights={[]} title="Summary" />);
    expect(screen.getByText("Summary")).toBeInTheDocument();
    expect(screen.queryByText("Insights")).not.toBeInTheDocument();
    expect(screen.queryByText("Sources")).not.toBeInTheDocument();
    expect(screen.queryByText(/sources$/)).not.toBeInTheDocument();
  });

  it("hides the sources list when showSources is false", () => {
    render(
      <Synthesis sources={sources} insights={insights} showSources={false} />,
    );
    expect(screen.queryByText("Sources")).not.toBeInTheDocument();
    expect(screen.queryByText("Quarterly numbers")).not.toBeInTheDocument();
  });

  it("shows insight confidence only when showConfidence is set", () => {
    const { rerender } = render(
      <Synthesis sources={sources} insights={insights} />,
    );
    expect(screen.queryByText("75%")).not.toBeInTheDocument();
    rerender(
      <Synthesis sources={sources} insights={insights} showConfidence />,
    );
    expect(screen.getByText("75%")).toBeInTheDocument();
  });

  it("links to the source URL", () => {
    render(<Synthesis sources={sources} insights={insights} />);
    expect(
      screen.getByRole("link", { name: "https://example.com/a" }),
    ).toHaveAttribute("href", "https://example.com/a");
  });

  it("calls onSourceClick from an insight's source badge", async () => {
    const onSourceClick = vi.fn();
    render(
      <Synthesis
        sources={sources}
        insights={insights}
        showSources={false}
        onSourceClick={onSourceClick}
      />,
    );
    await userEvent.click(screen.getByText("Report A"));
    expect(onSourceClick).toHaveBeenCalledWith("s1");
  });

  it("calls onSourceClick from a source card but not from its link", async () => {
    const onSourceClick = vi.fn();
    render(
      <Synthesis
        sources={sources}
        insights={[]}
        onSourceClick={onSourceClick}
      />,
    );
    await userEvent.click(screen.getByText("Report B"));
    expect(onSourceClick).toHaveBeenCalledWith("s2");
    onSourceClick.mockClear();
    await userEvent.click(screen.getByRole("link"));
    expect(onSourceClick).not.toHaveBeenCalled();
  });

  it("ignores insight source ids that match no source", () => {
    render(
      <Synthesis sources={sources} insights={insights} showSources={false} />,
    );
    expect(screen.queryByText("missing")).not.toBeInTheDocument();
  });

  it("offers Regenerate only with a handler and fires it", async () => {
    const onRegenerate = vi.fn();
    const { rerender } = render(
      <Synthesis sources={sources} insights={insights} />,
    );
    expect(
      screen.queryByRole("button", { name: /Regenerate/ }),
    ).not.toBeInTheDocument();
    rerender(
      <Synthesis
        sources={sources}
        insights={insights}
        onRegenerate={onRegenerate}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: /Regenerate/ }));
    expect(onRegenerate).toHaveBeenCalledTimes(1);
  });

  it("disables Regenerate while processing", () => {
    render(
      <Synthesis
        sources={sources}
        insights={insights}
        onRegenerate={vi.fn()}
        isProcessing
      />,
    );
    expect(screen.getByRole("button", { name: /Regenerate/ })).toBeDisabled();
  });

  it("renders insights inside their own section", () => {
    render(<Synthesis sources={sources} insights={insights} />);
    const heading = screen.getByText("Insights");
    expect(heading.parentElement).not.toBeNull();
    expect(
      within(heading.parentElement ?? document.body).getByText(
        "Costs may fall",
      ),
    ).toBeInTheDocument();
  });
});
