import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { VariationItem } from "@patternbase/core";

import { Variations } from "./variations";

const variations: VariationItem[] = [
  { id: "a", content: "First take" },
  { id: "b", content: "Second take", label: "Playful" },
  { id: "c", content: "Third take" },
];

describe("Variations", () => {
  it("renders content and default labels in the grid layout", () => {
    render(<Variations variations={variations} />);
    expect(screen.getByText("First take")).toBeInTheDocument();
    expect(screen.getByText("Variation 1")).toBeInTheDocument();
    expect(screen.getByText("Playful")).toBeInTheDocument();
    expect(screen.getByText("Variation 3")).toBeInTheDocument();
  });

  it("uses numbered labels in the list layout", () => {
    render(<Variations variations={variations} layout="list" />);
    expect(screen.getByText("#1")).toBeInTheDocument();
    expect(screen.getByText("Playful")).toBeInTheDocument();
    expect(screen.getByText("#3")).toBeInTheDocument();
  });

  it("renders nothing selectable for an empty list", () => {
    render(<Variations variations={[]} />);
    expect(screen.queryByText(/Variation/)).not.toBeInTheDocument();
  });

  it.each(["grid", "list"] as const)(
    "marks the selected card in the %s layout",
    (layout) => {
      render(
        <Variations variations={variations} layout={layout} selectedId="b" />,
      );
      expect(screen.getAllByText("Selected")).toHaveLength(1);
    },
  );

  it.each(["grid", "list"] as const)(
    "calls onSelect on card click in the %s layout",
    async (layout) => {
      const onSelect = vi.fn();
      render(
        <Variations
          variations={variations}
          layout={layout}
          onSelect={onSelect}
        />,
      );
      await userEvent.click(screen.getByText("Third take"));
      expect(onSelect).toHaveBeenCalledWith("c");
    },
  );

  it("does not throw when clicking a card without onSelect", async () => {
    render(<Variations variations={variations} />);
    await userEvent.click(screen.getByText("First take"));
    expect(screen.getByText("First take")).toBeInTheDocument();
  });

  it("supports three columns", () => {
    render(<Variations variations={variations} columns={3} />);
    expect(screen.getByText("Third take")).toBeInTheDocument();
  });

  it("renders tabs with the first variation active by default", () => {
    render(<Variations variations={variations} layout="tabs" />);
    expect(screen.getAllByRole("tab")).toHaveLength(3);
    expect(screen.getByRole("tab", { name: "Variation 1" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("First take")).toBeInTheDocument();
    expect(screen.queryByText("Second take")).not.toBeInTheDocument();
  });

  it("activates the tab matching selectedId", () => {
    render(<Variations variations={variations} layout="tabs" selectedId="b" />);
    expect(screen.getByRole("tab", { name: "Playful" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("Second take")).toBeInTheDocument();
  });

  it("calls onSelect when a tab is chosen", async () => {
    const onSelect = vi.fn();
    render(
      <Variations variations={variations} layout="tabs" onSelect={onSelect} />,
    );
    await userEvent.click(screen.getByRole("tab", { name: "Playful" }));
    expect(onSelect).toHaveBeenCalledWith("b");
  });
});
