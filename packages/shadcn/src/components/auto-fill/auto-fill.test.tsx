import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { AutoFillSuggestion } from "@patternbase/core";

import { AutoFill } from "./auto-fill";

const suggestions: AutoFillSuggestion[] = [
  { id: "1", text: "Hello world", matchScore: 0.876, source: "History" },
  { id: "2", text: "Help me" },
  { id: "3", text: "Hero image" },
];

describe("AutoFill", () => {
  it("renders the placeholder and query value", () => {
    const { rerender } = render(
      <AutoFill suggestions={[]} onSelect={vi.fn()} />,
    );
    expect(screen.getByPlaceholderText("Start typing...")).toHaveValue("");
    rerender(
      <AutoFill
        suggestions={[]}
        onSelect={vi.fn()}
        query="abc"
        placeholder="Search"
      />,
    );
    expect(screen.getByPlaceholderText("Search")).toHaveValue("abc");
  });

  it("reports typed input through onQueryChange", async () => {
    const onQueryChange = vi.fn();
    render(
      <AutoFill
        suggestions={[]}
        onSelect={vi.fn()}
        onQueryChange={onQueryChange}
      />,
    );
    await userEvent.type(screen.getByRole("textbox"), "hi");
    expect(onQueryChange).toHaveBeenNthCalledWith(1, "h");
    expect(onQueryChange).toHaveBeenNthCalledWith(2, "i");
  });

  it("renders suggestions with score and source, and selects on click", async () => {
    const onSelect = vi.fn();
    render(<AutoFill suggestions={suggestions} onSelect={onSelect} />);
    expect(screen.getByText("88%")).toBeInTheDocument();
    expect(screen.getByText("History")).toBeInTheDocument();
    await userEvent.click(screen.getByText("Help me"));
    expect(onSelect).toHaveBeenCalledWith(suggestions[1]);
  });

  it("limits suggestions to maxSuggestions", () => {
    render(
      <AutoFill
        suggestions={suggestions}
        onSelect={vi.fn()}
        maxSuggestions={2}
      />,
    );
    expect(screen.getByText("Help me")).toBeInTheDocument();
    expect(screen.queryByText("Hero image")).not.toBeInTheDocument();
  });

  it("highlights the matching text case-insensitively", () => {
    const { container } = render(
      <AutoFill suggestions={suggestions} onSelect={vi.fn()} query="HEL" />,
    );
    const marks = Array.from(container.querySelectorAll("mark")).map(
      (m) => m.textContent,
    );
    expect(marks).toEqual(["Hel", "Hel"]);
  });

  it("does not highlight when highlightMatch is false or the query is blank", () => {
    const { container, rerender } = render(
      <AutoFill
        suggestions={suggestions}
        onSelect={vi.fn()}
        query="hel"
        highlightMatch={false}
      />,
    );
    expect(container.querySelector("mark")).toBeNull();
    rerender(
      <AutoFill suggestions={suggestions} onSelect={vi.fn()} query="  " />,
    );
    expect(container.querySelector("mark")).toBeNull();
  });

  it("renders only the input for an empty list", () => {
    render(<AutoFill suggestions={[]} onSelect={vi.fn()} />);
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
  });
});
