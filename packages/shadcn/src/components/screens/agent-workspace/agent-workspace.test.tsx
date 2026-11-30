import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { AgentWorkspaceProps } from "@patternbase/core";

import { AgentWorkspace } from "./agent-workspace";

const baseProps: AgentWorkspaceProps = {
  taskTitle: "Summarise Q3 results",
  planReview: {
    steps: [{ id: "s1", title: "Search the web", status: "pending" }],
    breakdown: {
      inputTokens: 1000,
      outputTokens: 500,
      totalTokens: 1500,
      inputCost: 0.01,
      outputCost: 0.02,
      totalCost: 0.03,
    },
    consentItems: [
      { id: "web", label: "Browse the web", defaultChecked: true },
    ],
    onApprove: vi.fn(),
    onReject: vi.fn(),
    controls: [{ id: "plan-net", label: "Plan network", enabled: true }],
    onToggleControl: vi.fn(),
  },
  runProgress: {
    steps: [
      {
        id: "t1",
        type: "thinking",
        content: "Look for recent sources",
        timestamp: new Date("2026-01-01T10:00:00Z"),
      },
    ],
    claims: [
      {
        id: "cl1",
        text: "Revenue grew 12%",
        confidence: 0.9,
        status: "verified",
      },
    ],
    onRunVerification: vi.fn(),
    controls: [{ id: "run-net", label: "Run network", enabled: true }],
    onToggleControl: vi.fn(),
    entries: [
      {
        id: "e1",
        action: "Opened the report",
        timestamp: new Date("2026-01-01T10:01:00Z"),
      },
    ],
  },
  memoryPanel: {
    memories: [
      { id: "m1", label: "Preferred tone", value: "Direct and brief" },
    ],
    onEditMemory: vi.fn(),
    onDeleteMemory: vi.fn(),
    dataItems: [],
    onDeleteData: vi.fn(),
    onExportData: vi.fn(),
    onDeleteAllData: vi.fn(),
    incognito: false,
    onToggleIncognito: vi.fn(),
  },
};

describe("AgentWorkspace", () => {
  it("renders the task with the plan, the run and the memory", () => {
    render(<AgentWorkspace {...baseProps} />);
    expect(screen.getByText("Summarise Q3 results")).toBeInTheDocument();
    expect(screen.getByText("Search the web")).toBeInTheDocument();
    expect(screen.getByText(/Look for recent sources/)).toBeInTheDocument();
    expect(screen.getByText("Preferred tone")).toBeInTheDocument();
  });

  it("routes each block's callbacks to the props of that block", async () => {
    const onApprove = vi.fn();
    const onRunVerification = vi.fn();
    const onDeleteMemory = vi.fn();
    render(
      <AgentWorkspace
        {...baseProps}
        planReview={{ ...baseProps.planReview, onApprove }}
        runProgress={{ ...baseProps.runProgress, onRunVerification }}
        memoryPanel={{ ...baseProps.memoryPanel, onDeleteMemory }}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: /approve/i }));
    expect(onApprove).toHaveBeenCalledWith(["web"]);
    await userEvent.click(
      screen.getByRole("button", { name: /run verification/i }),
    );
    expect(onRunVerification).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onDeleteMemory).toHaveBeenCalledWith("m1");
  });
});
