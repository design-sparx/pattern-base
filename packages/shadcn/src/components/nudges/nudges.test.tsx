import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { NudgeItem } from "@patternbase/core";

import { Nudges } from "./nudges";

const nudges: NudgeItem[] = [
  { id: "1", message: "Try a shorter prompt", type: "tip" },
  { id: "2", message: "Remember to save", type: "reminder" },
  { id: "3", message: "Add some context", type: "suggestion" },
];

describe("Nudges", () => {
  it("renders every nudge message", () => {
    render(<Nudges nudges={nudges} />);
    expect(screen.getByText("Try a shorter prompt")).toBeInTheDocument();
    expect(screen.getByText("Remember to save")).toBeInTheDocument();
    expect(screen.getByText("Add some context")).toBeInTheDocument();
  });

  it("renders nothing for an empty list", () => {
    const { container } = render(<Nudges nudges={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("limits the visible nudges to maxVisible", () => {
    render(<Nudges nudges={nudges} maxVisible={2} />);
    expect(screen.getByText("Try a shorter prompt")).toBeInTheDocument();
    expect(screen.getByText("Remember to save")).toBeInTheDocument();
    expect(screen.queryByText("Add some context")).not.toBeInTheDocument();
  });

  it("renders a custom icon", () => {
    render(
      <Nudges
        nudges={[{ id: "1", message: "Hi", icon: <b data-testid="custom" /> }]}
      />,
    );
    expect(screen.getByTestId("custom")).toBeInTheDocument();
  });

  it("offers no dismiss button without onDismiss", () => {
    render(<Nudges nudges={nudges} />);
    expect(
      screen.queryByRole("button", { name: "Dismiss" }),
    ).not.toBeInTheDocument();
  });

  it("dismisses a nudge and calls onDismiss", async () => {
    const onDismiss = vi.fn();
    render(<Nudges nudges={nudges} onDismiss={onDismiss} />);
    const buttons = screen.getAllByRole("button", { name: "Dismiss" });
    expect(buttons).toHaveLength(3);
    await userEvent.click(buttons[1]!);
    expect(onDismiss).toHaveBeenCalledWith("2");
    expect(screen.queryByText("Remember to save")).not.toBeInTheDocument();
    expect(screen.getByText("Try a shorter prompt")).toBeInTheDocument();
  });

  it("reveals the next nudge after dismissing when maxVisible is set", async () => {
    render(<Nudges nudges={nudges} maxVisible={1} onDismiss={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByText("Try a shorter prompt")).not.toBeInTheDocument();
    expect(screen.getByText("Remember to save")).toBeInTheDocument();
  });

  it("renders nothing once all nudges are dismissed", async () => {
    const { container } = render(
      <Nudges nudges={[nudges[0]!]} onDismiss={vi.fn()} />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(container).toBeEmptyDOMElement();
  });

  it("shows an action button only when label and handler are both set", async () => {
    const onAction = vi.fn();
    render(
      <Nudges
        nudges={[
          { id: "1", message: "A", actionLabel: "Do it", onAction },
          { id: "2", message: "B", actionLabel: "No handler" },
          { id: "3", message: "C", onAction },
        ]}
      />,
    );
    expect(
      screen.queryByRole("button", { name: "No handler" }),
    ).not.toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    await userEvent.click(screen.getByRole("button", { name: "Do it" }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
