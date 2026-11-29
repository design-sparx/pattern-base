import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ReferenceItem } from "@patternbase/core";

import { References } from "./references";

const references: ReferenceItem[] = [
  {
    id: "1",
    title: "Style guide",
    type: "document",
    excerpt: "Voice and tone rules",
    location: "https://example.com/guide",
    relevance: 0.82,
  },
  { id: "2", title: "Pasted note", type: "snippet", selected: true },
];

describe("References", () => {
  it("renders the default title, count, and reference details", () => {
    render(<References references={references} />);
    expect(screen.getByText("References")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("Style guide")).toBeInTheDocument();
    expect(screen.getByText("document")).toBeInTheDocument();
    expect(screen.getByText("Voice and tone rules")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "https://example.com/guide" }),
    ).toHaveAttribute("href", "https://example.com/guide");
  });

  it("renders a custom title and an empty list", () => {
    render(<References references={[]} title="Sources" />);
    expect(screen.getByText("Sources")).toBeInTheDocument();
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("truncates long locations in the link text", () => {
    const location = `https://example.com/${"a".repeat(80)}`;
    render(<References references={[{ id: "1", title: "Long", location }]} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", location);
    expect(link.textContent).toBe(`${location.substring(0, 50)}...`);
  });

  it("marks selected references", () => {
    render(<References references={references} />);
    expect(screen.getByText("Selected")).toBeInTheDocument();
  });

  it("hides relevance unless showRelevance is set", () => {
    const { rerender } = render(<References references={references} />);
    expect(screen.queryByText("82%")).not.toBeInTheDocument();
    rerender(<References references={references} showRelevance />);
    expect(screen.getByText("82%")).toBeInTheDocument();
  });

  it.each(["list", "cards"] as const)(
    "renders every reference in the %s variant",
    (variant) => {
      render(<References references={references} variant={variant} />);
      expect(screen.getByText("Style guide")).toBeInTheDocument();
      expect(screen.getByText("Pasted note")).toBeInTheDocument();
    },
  );

  it("calls onSelectReference when a reference is clicked", async () => {
    const onSelectReference = vi.fn();
    render(
      <References
        references={references}
        onSelectReference={onSelectReference}
      />,
    );
    await userEvent.click(screen.getByText("Pasted note"));
    expect(onSelectReference).toHaveBeenCalledWith("2");
  });

  it("offers no remove button without onRemoveReference", () => {
    render(<References references={references} />);
    expect(
      screen.queryByRole("button", { name: "Remove" }),
    ).not.toBeInTheDocument();
  });

  it("removes without selecting the reference", async () => {
    const onSelectReference = vi.fn();
    const onRemoveReference = vi.fn();
    render(
      <References
        references={references}
        onSelectReference={onSelectReference}
        onRemoveReference={onRemoveReference}
      />,
    );
    const buttons = screen.getAllByRole("button", { name: "Remove" });
    expect(buttons).toHaveLength(2);
    const [first] = buttons;
    expect(first).toBeInstanceOf(HTMLElement);
    if (first) await userEvent.click(first);
    expect(onRemoveReference).toHaveBeenCalledWith("1");
    expect(onSelectReference).not.toHaveBeenCalled();
  });
});
