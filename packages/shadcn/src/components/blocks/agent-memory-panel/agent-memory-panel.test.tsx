import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { AgentMemoryPanelProps } from "@patternbase/core";

import { AgentMemoryPanel } from "./agent-memory-panel";

const baseProps: AgentMemoryPanelProps = {
  memories: [{ id: "m1", label: "Preferred tone", value: "Direct and brief" }],
  onEditMemory: vi.fn(),
  onDeleteMemory: vi.fn(),
  dataItems: [
    {
      id: "d1",
      dataType: "Conversation History",
      retention: "90 days",
      deletable: true,
    },
  ],
  onDeleteData: vi.fn(),
  onExportData: vi.fn(),
  onDeleteAllData: vi.fn(),
  incognito: true,
  onToggleIncognito: vi.fn(),
  onEndIncognitoSession: vi.fn(),
  retentionNotice: "Deleted when the session ends",
};

/** A Delete button by position: the memory's comes first, the stored data's last. */
function deleteButton(index: number): HTMLElement {
  const button = screen.getAllByRole("button", { name: "Delete" }).at(index);
  if (!button) throw new Error("No Delete button at that position");
  return button;
}

describe("AgentMemoryPanel", () => {
  it("renders the memories, the stored data and the incognito state", () => {
    render(<AgentMemoryPanel {...baseProps} />);
    expect(screen.getByText("Preferred tone")).toBeInTheDocument();
    expect(screen.getByText("Direct and brief")).toBeInTheDocument();
    expect(screen.getByText("Conversation History")).toBeInTheDocument();
    expect(
      screen.getByText("Deleted when the session ends"),
    ).toBeInTheDocument();
  });

  it("reports an edited and a deleted memory with its id", async () => {
    const onEditMemory = vi.fn();
    const onDeleteMemory = vi.fn();
    render(
      <AgentMemoryPanel
        {...baseProps}
        onEditMemory={onEditMemory}
        onDeleteMemory={onDeleteMemory}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(onEditMemory).toHaveBeenCalledWith("m1", "Direct and brief");
    await userEvent.click(deleteButton(0));
    expect(onDeleteMemory).toHaveBeenCalledWith("m1");
  });

  it("reports deleting and exporting the stored data", async () => {
    const onDeleteData = vi.fn();
    const onExportData = vi.fn();
    const onDeleteAllData = vi.fn();
    render(
      <AgentMemoryPanel
        {...baseProps}
        onDeleteData={onDeleteData}
        onExportData={onExportData}
        onDeleteAllData={onDeleteAllData}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: /export/i }));
    expect(onExportData).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole("button", { name: /delete all/i }));
    expect(onDeleteAllData).toHaveBeenCalledTimes(1);
    await userEvent.click(deleteButton(-1));
    expect(onDeleteData).toHaveBeenCalledWith("d1");
  });

  it("toggles incognito and ends the session", async () => {
    const onToggleIncognito = vi.fn();
    const onEndIncognitoSession = vi.fn();
    render(
      <AgentMemoryPanel
        {...baseProps}
        onToggleIncognito={onToggleIncognito}
        onEndIncognitoSession={onEndIncognitoSession}
      />,
    );
    await userEvent.click(screen.getByRole("switch"));
    expect(onToggleIncognito).toHaveBeenCalledWith(false);
    await userEvent.click(screen.getByRole("button", { name: /end session/i }));
    expect(onEndIncognitoSession).toHaveBeenCalledTimes(1);
  });
});
