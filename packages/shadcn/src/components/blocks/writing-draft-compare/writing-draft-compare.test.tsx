import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { WritingDraftCompareProps } from "@patternbase/core";

import { WritingDraftCompare } from "./writing-draft-compare";

const baseProps: WritingDraftCompareProps = {
  variations: [
    { id: "v1", label: "Formal", content: "Dear reader, welcome." },
    { id: "v2", label: "Casual", content: "Hey, welcome!" },
  ],
  onSelectVariation: vi.fn(),
  drafts: [
    { id: "d1", number: 1, label: "First pass", preview: "Rough outline" },
    { id: "d2", number: 2, label: "Second pass", preview: "Tighter outline" },
  ],
  onSelectDraft: vi.fn(),
  onRevertToDraft: vi.fn(),
  onBranchFromDraft: vi.fn(),
  branches: [
    { id: "main", label: "Main thread", depth: 0 },
    { id: "alt", parentId: "main", label: "Shorter cut", depth: 1 },
  ],
  onSelectBranch: vi.fn(),
  onCreateBranch: vi.fn(),
};

describe("WritingDraftCompare", () => {
  it("renders the variations, the drafts and the branches", () => {
    render(<WritingDraftCompare {...baseProps} />);
    expect(screen.getByText("Dear reader, welcome.")).toBeInTheDocument();
    expect(screen.getByText("First pass")).toBeInTheDocument();
    expect(screen.getByText("Shorter cut")).toBeInTheDocument();
  });

  it("selects a variation by id", async () => {
    const onSelectVariation = vi.fn();
    render(
      <WritingDraftCompare
        {...baseProps}
        onSelectVariation={onSelectVariation}
      />,
    );
    await userEvent.click(screen.getByText("Hey, welcome!"));
    expect(onSelectVariation).toHaveBeenCalledWith("v2");
  });

  it("selects and reverts to a draft by id", async () => {
    const onSelectDraft = vi.fn();
    const onRevertToDraft = vi.fn();
    render(
      <WritingDraftCompare
        {...baseProps}
        onSelectDraft={onSelectDraft}
        onRevertToDraft={onRevertToDraft}
      />,
    );
    await userEvent.click(screen.getByText("Second pass"));
    expect(onSelectDraft).toHaveBeenCalledWith("d2");
    await userEvent.click(
      screen.getAllByRole("button", { name: /revert/i })[0] as HTMLElement,
    );
    expect(onRevertToDraft).toHaveBeenCalledWith("d1");
  });

  it("selects a branch and creates one from it", async () => {
    const onSelectBranch = vi.fn();
    const onCreateBranch = vi.fn();
    render(
      <WritingDraftCompare
        {...baseProps}
        onSelectBranch={onSelectBranch}
        onCreateBranch={onCreateBranch}
      />,
    );
    await userEvent.click(screen.getByText("Shorter cut"));
    expect(onSelectBranch).toHaveBeenCalledWith("alt");
    await userEvent.click(
      screen.getAllByRole("button", {
        name: /branch from here/i,
      })[1] as HTMLElement,
    );
    expect(onCreateBranch).toHaveBeenCalledWith("alt");
  });

  it("branches from a draft by id", async () => {
    const onBranchFromDraft = vi.fn();
    render(
      <WritingDraftCompare
        {...baseProps}
        onBranchFromDraft={onBranchFromDraft}
      />,
    );
    await userEvent.click(
      screen.getAllByRole("button", { name: /^branch$/i })[1] as HTMLElement,
    );
    expect(onBranchFromDraft).toHaveBeenCalledWith("d2");
  });
});
