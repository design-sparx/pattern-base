import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { WritingInlineToolbarProps } from "@patternbase/core";

import { WritingInlineToolbar } from "./writing-inline-toolbar";

const baseProps: WritingInlineToolbarProps = {
  selectedText: "The quick brown fox jumps over the lazy dog.",
  actions: [{ id: "copy", label: "Copy selection", type: "secondary" }],
  onAction: vi.fn(),
  transformOptions: [{ id: "shorter", label: "Make shorter" }],
  onTransform: vi.fn(),
  onExpand: vi.fn(),
  summary: "A fox jumps a dog.",
  restyleOptions: [{ id: "formal", label: "Formal" }],
  onRestyle: vi.fn(),
};

describe("WritingInlineToolbar", () => {
  it("renders the selection, the actions, the options and the summary", () => {
    render(<WritingInlineToolbar {...baseProps} />);
    expect(screen.getAllByText(baseProps.selectedText).length).toBeGreaterThan(
      0,
    );
    expect(
      screen.getByRole("button", { name: "Copy selection" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /make shorter/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("A fox jumps a dog.")).toBeInTheDocument();
    expect(screen.getByText("Formal")).toBeInTheDocument();
  });

  it("reports a quick action with its id", async () => {
    const onAction = vi.fn();
    render(<WritingInlineToolbar {...baseProps} onAction={onAction} />);
    await userEvent.click(
      screen.getByRole("button", { name: "Copy selection" }),
    );
    expect(onAction).toHaveBeenCalledWith("copy");
  });

  it("reports a transform with its option id", async () => {
    const onTransform = vi.fn();
    render(<WritingInlineToolbar {...baseProps} onTransform={onTransform} />);
    await userEvent.click(
      screen.getByRole("button", { name: /make shorter/i }),
    );
    expect(onTransform).toHaveBeenCalledWith("shorter");
  });

  it("shows the transformed text in place of the selection", () => {
    render(
      <WritingInlineToolbar {...baseProps} transformedText="A short fox." />,
    );
    expect(screen.getByText("A short fox.")).toBeInTheDocument();
  });

  it("asks to expand the selection", async () => {
    const onExpand = vi.fn();
    render(<WritingInlineToolbar {...baseProps} onExpand={onExpand} />);
    await userEvent.click(
      screen.getByRole("button", { name: /expand selection/i }),
    );
    expect(onExpand).toHaveBeenCalledTimes(1);
  });

  it("reports a restyle with its option id and shows the restyled text", async () => {
    const onRestyle = vi.fn();
    render(
      <WritingInlineToolbar
        {...baseProps}
        onRestyle={onRestyle}
        restyledText="Pray, observe the fox."
      />,
    );
    await userEvent.click(screen.getByText("Formal"));
    expect(onRestyle).toHaveBeenCalledWith("formal");
    expect(screen.getByText("Pray, observe the fox.")).toBeInTheDocument();
  });

  it("copies and regenerates the summary through its callbacks", async () => {
    const onCopySummary = vi.fn();
    const onRegenerateSummary = vi.fn();
    render(
      <WritingInlineToolbar
        {...baseProps}
        onCopySummary={onCopySummary}
        onRegenerateSummary={onRegenerateSummary}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(onCopySummary).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole("button", { name: "Regenerate" }));
    expect(onRegenerateSummary).toHaveBeenCalledTimes(1);
  });
});
