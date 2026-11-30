import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { WritingEditorProps } from "@patternbase/core";

import { WritingEditor } from "./writing-editor";

const baseProps: WritingEditorProps = {
  documentTitle: "Launch announcement",
  content: "We are launching a new feature today.",
  onContentChange: vi.fn(),
  inlineToolbar: {
    selectedText: "a new feature",
    actions: [{ id: "copy", label: "Copy selection" }],
    onAction: vi.fn(),
    transformOptions: [{ id: "shorter", label: "Make shorter" }],
    onTransform: vi.fn(),
    onExpand: vi.fn(),
    summary: "A feature launch.",
    restyleOptions: [{ id: "formal", label: "Formal" }],
    onRestyle: vi.fn(),
  },
  stylePanel: {
    axes: [
      {
        id: "formality",
        label: "Formality",
        leftLabel: "Casual",
        rightLabel: "Formal",
        value: 40,
      },
    ],
    onChangeAxis: vi.fn(),
    presets: [
      { id: "blog", label: "Clean blog", values: { tone: "professional" } },
    ],
    onApplyPreset: vi.fn(),
    savedStyles: [],
    onSelectStyle: vi.fn(),
    onSaveStyle: vi.fn(),
  },
  draftCompare: {
    variations: [{ id: "v1", label: "Formal", content: "We are pleased." }],
    onSelectVariation: vi.fn(),
    drafts: [{ id: "d1", number: 1, label: "First pass" }],
    onSelectDraft: vi.fn(),
    onRevertToDraft: vi.fn(),
    branches: [{ id: "main", label: "Main thread" }],
    onSelectBranch: vi.fn(),
    onCreateBranch: vi.fn(),
  },
};

describe("WritingEditor", () => {
  it("renders the document with the toolbar, the style panel and the drafts", () => {
    render(<WritingEditor {...baseProps} />);
    expect(screen.getByText("Launch announcement")).toBeInTheDocument();
    expect(
      screen.getByDisplayValue("We are launching a new feature today."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Copy selection" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Formality")).toBeInTheDocument();
    expect(screen.getByText("We are pleased.")).toBeInTheDocument();
  });

  it("reports edits to the text through onContentChange", async () => {
    const onContentChange = vi.fn();
    render(
      <WritingEditor
        {...baseProps}
        content=""
        onContentChange={onContentChange}
      />,
    );
    await userEvent.type(
      screen.getByRole("textbox", { name: /document/i }),
      "H",
    );
    expect(onContentChange).toHaveBeenCalledWith("H");
  });

  it("routes each block's callbacks to the props of that block", async () => {
    const onAction = vi.fn();
    const onApplyPreset = vi.fn();
    const onSelectVariation = vi.fn();
    render(
      <WritingEditor
        {...baseProps}
        inlineToolbar={{ ...baseProps.inlineToolbar, onAction }}
        stylePanel={{ ...baseProps.stylePanel, onApplyPreset }}
        draftCompare={{ ...baseProps.draftCompare, onSelectVariation }}
      />,
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Copy selection" }),
    );
    expect(onAction).toHaveBeenCalledWith("copy");
    await userEvent.click(screen.getByText("Clean blog"));
    expect(onApplyPreset).toHaveBeenCalledWith("blog", {
      tone: "professional",
    });
    await userEvent.click(screen.getByText("We are pleased."));
    expect(onSelectVariation).toHaveBeenCalledWith("v1");
  });
});
