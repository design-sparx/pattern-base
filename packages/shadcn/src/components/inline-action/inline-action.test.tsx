import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { InlineActionItem } from "@patternbase/core";

import { InlineAction } from "./inline-action";

const actions: InlineActionItem[] = [
  { id: "copy", label: "Copy", icon: "C", type: "primary" },
  { id: "edit", label: "Edit", icon: <svg data-testid="edit-icon" /> },
  { id: "delete", label: "Delete", type: "danger" },
];

describe("InlineAction", () => {
  it("renders one labelled button per action", () => {
    render(<InlineAction actions={actions} onAction={vi.fn()} />);
    expect(screen.getAllByRole("button")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
  });

  it("renders string and element icons, with a fallback glyph", () => {
    render(<InlineAction actions={actions} onAction={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Copy" })).toHaveTextContent("C");
    expect(screen.getByTestId("edit-icon")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Delete" })).toHaveTextContent(
      "·",
    );
  });

  it("calls onAction with the action id", async () => {
    const onAction = vi.fn();
    render(<InlineAction actions={actions} onAction={onAction} />);
    await userEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(onAction).toHaveBeenCalledWith("edit");
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it("can be activated with the keyboard", async () => {
    const onAction = vi.fn();
    render(<InlineAction actions={actions} onAction={onAction} />);
    screen.getByRole("button", { name: "Delete" }).focus();
    await userEvent.keyboard("{Enter}");
    expect(onAction).toHaveBeenCalledWith("delete");
  });

  it("shows the label in a tooltip on focus", async () => {
    render(<InlineAction actions={actions} onAction={vi.fn()} />);
    await userEvent.hover(screen.getByRole("button", { name: "Copy" }));
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Copy");
  });

  it.each(["small", "medium"] as const)("renders in %s size", (size) => {
    render(<InlineAction actions={actions} onAction={vi.fn()} size={size} />);
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });

  it("renders nothing clickable for an empty list", () => {
    render(<InlineAction actions={[]} onAction={vi.fn()} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
