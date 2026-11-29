import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { TransformOption } from "@patternbase/core";

import { Transform } from "./transform";

const options: TransformOption[] = [
  { id: "short", label: "Shorten" },
  { id: "formal", label: "Formalize", icon: <b data-testid="custom-icon" /> },
];

describe("Transform", () => {
  it("renders the content and an option button for each option", () => {
    render(
      <Transform
        content="Hello there"
        options={options}
        onTransform={vi.fn()}
      />,
    );
    expect(screen.getByText("Hello there")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Shorten" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Formalize" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("renders the title only when provided", () => {
    const { rerender } = render(
      <Transform content="x" options={options} onTransform={vi.fn()} />,
    );
    expect(screen.queryByText("Rewrite")).not.toBeInTheDocument();
    rerender(
      <Transform
        content="x"
        options={options}
        onTransform={vi.fn()}
        title="Rewrite"
      />,
    );
    expect(screen.getByText("Rewrite")).toBeInTheDocument();
  });

  it("shows transformedContent in place of content", () => {
    render(
      <Transform
        content="Original"
        options={options}
        onTransform={vi.fn()}
        transformedContent="Rewritten"
      />,
    );
    expect(screen.getByText("Rewritten")).toBeInTheDocument();
    expect(screen.queryByText("Original")).not.toBeInTheDocument();
  });

  it("calls onTransform with the option id", async () => {
    const onTransform = vi.fn();
    render(
      <Transform content="x" options={options} onTransform={onTransform} />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Formalize" }));
    expect(onTransform).toHaveBeenCalledWith("formal");
  });

  it("disables every option while transforming", async () => {
    const onTransform = vi.fn();
    render(
      <Transform
        content="x"
        options={options}
        onTransform={onTransform}
        isTransforming
      />,
    );
    for (const button of screen.getAllByRole("button")) {
      expect(button).toBeDisabled();
    }
    await userEvent.click(screen.getByRole("button", { name: "Shorten" }));
    expect(onTransform).not.toHaveBeenCalled();
  });

  it("renders no buttons for empty options", () => {
    render(<Transform content="x" options={[]} onTransform={vi.fn()} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
