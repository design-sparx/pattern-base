import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { FilterGroup } from "@patternbase/core";

import { Filters } from "./filters";

const groups: FilterGroup[] = [
  {
    id: "tags",
    label: "Tags",
    type: "checkbox",
    options: [
      { id: "t1", label: "Red", value: "red", count: 3 },
      { id: "t2", label: "Blue", value: "blue" },
    ],
  },
  {
    id: "size",
    label: "Size",
    type: "radio",
    options: [
      { id: "s1", label: "Small", value: "s" },
      { id: "s2", label: "Large", value: "l" },
    ],
  },
  { id: "price", label: "Price", type: "range", min: 0, max: 50, step: 5 },
  {
    id: "sort",
    label: "Sort",
    type: "select",
    options: [
      { id: "o1", label: "Newest", value: "new" },
      { id: "o2", label: "Oldest", value: "old" },
    ],
  },
];

describe("Filters", () => {
  it("renders title, group labels and options with counts", () => {
    render(
      <Filters groups={groups} values={{}} onChange={vi.fn()} title="Filter" />,
    );
    expect(screen.getByText("Filter")).toBeInTheDocument();
    expect(screen.getByText("Tags")).toBeInTheDocument();
    expect(screen.getByText("Size")).toBeInTheDocument();
    expect(screen.getByText("(3)")).toBeInTheDocument();
    expect(screen.getByText("Small")).toBeInTheDocument();
    expect(screen.getByText("50")).toBeInTheDocument();
  });

  it("adds a value to the checkbox group", async () => {
    const onChange = vi.fn();
    render(
      <Filters
        groups={groups}
        values={{ tags: ["red"] }}
        onChange={onChange}
      />,
    );
    expect(screen.getByRole("checkbox", { name: /Red/ })).toBeChecked();
    await userEvent.click(screen.getByRole("checkbox", { name: /Blue/ }));
    expect(onChange).toHaveBeenCalledWith("tags", ["red", "blue"]);
  });

  it("removes a value from the checkbox group", async () => {
    const onChange = vi.fn();
    render(
      <Filters
        groups={groups}
        values={{ tags: ["red", "blue"] }}
        onChange={onChange}
      />,
    );
    await userEvent.click(screen.getByRole("checkbox", { name: /Red/ }));
    expect(onChange).toHaveBeenCalledWith("tags", ["blue"]);
  });

  it("selects a radio option", async () => {
    const onChange = vi.fn();
    render(
      <Filters groups={groups} values={{ size: "s" }} onChange={onChange} />,
    );
    expect(screen.getByRole("radio", { name: "Small" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: "Large" }));
    expect(onChange).toHaveBeenCalledWith("size", "l");
  });

  it("changes the range value with the keyboard", async () => {
    const onChange = vi.fn();
    render(
      <Filters groups={groups} values={{ price: 10 }} onChange={onChange} />,
    );
    const thumb = screen.getByRole("slider");
    expect(thumb).toHaveAttribute("aria-valuenow", "10");
    thumb.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onChange).toHaveBeenCalledWith("price", 15);
  });

  it("shows the selected value in the select and a placeholder otherwise", () => {
    const { rerender } = render(
      <Filters groups={groups} values={{}} onChange={vi.fn()} />,
    );
    expect(screen.getByRole("combobox")).toHaveTextContent("Select...");
    rerender(
      <Filters groups={groups} values={{ sort: "old" }} onChange={vi.fn()} />,
    );
    expect(screen.getByRole("combobox")).toHaveTextContent("Oldest");
  });

  it("shows Clear all only with onClear and active values", async () => {
    const onClear = vi.fn();
    const clearButton = () =>
      screen.queryByRole("button", { name: "Clear all" });
    const { rerender } = render(
      <Filters
        groups={groups}
        values={{}}
        onChange={vi.fn()}
        onClear={onClear}
      />,
    );
    expect(clearButton()).not.toBeInTheDocument();

    rerender(
      <Filters
        groups={groups}
        values={{ tags: [], size: "" }}
        onChange={vi.fn()}
        onClear={onClear}
      />,
    );
    expect(clearButton()).not.toBeInTheDocument();

    rerender(
      <Filters
        groups={groups}
        values={{ size: "s" }}
        onChange={vi.fn()}
        onClear={onClear}
      />,
    );
    await userEvent.click(clearButton()!);
    expect(onClear).toHaveBeenCalledTimes(1);

    rerender(
      <Filters groups={groups} values={{ size: "s" }} onChange={vi.fn()} />,
    );
    expect(clearButton()).not.toBeInTheDocument();
  });

  it.each(["vertical", "horizontal"] as const)(
    "renders all groups in %s layout",
    (layout) => {
      render(
        <Filters
          groups={groups}
          values={{}}
          onChange={vi.fn()}
          layout={layout}
        />,
      );
      expect(screen.getByText("Tags")).toBeInTheDocument();
      expect(screen.getByText("Sort")).toBeInTheDocument();
    },
  );

  it("renders with no groups", () => {
    render(
      <Filters groups={[]} values={{}} onChange={vi.fn()} title="Empty" />,
    );
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
});
