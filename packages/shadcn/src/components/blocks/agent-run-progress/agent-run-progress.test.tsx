import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { AgentRunProgressProps } from "@patternbase/core";

import { AgentRunProgress } from "./agent-run-progress";

const baseProps: AgentRunProgressProps = {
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
  onSelectClaim: vi.fn(),
  controls: [{ id: "net", label: "Network access", enabled: true }],
  onToggleControl: vi.fn(),
  entries: [
    {
      id: "e1",
      action: "Opened the report",
      timestamp: new Date("2026-01-01T10:01:00Z"),
    },
  ],
  onEntryClick: vi.fn(),
  onClearEntries: vi.fn(),
};

describe("AgentRunProgress", () => {
  it("renders the reasoning, the claims, the controls and the actions taken", () => {
    render(<AgentRunProgress {...baseProps} />);
    expect(screen.getByText(/Look for recent sources/)).toBeInTheDocument();
    expect(screen.getByText("Revenue grew 12%")).toBeInTheDocument();
    expect(screen.getByText("Network access")).toBeInTheDocument();
    expect(screen.getByText("Opened the report")).toBeInTheDocument();
  });

  it("does not print locale-formatted timestamps, which differ between the server and the browser", () => {
    render(<AgentRunProgress {...baseProps} />);
    expect(screen.getByText("Opened the report")).toBeInTheDocument();
    expect(screen.queryByText(/2026/)).not.toBeInTheDocument();
  });

  it("asks to verify through onRunVerification", async () => {
    const onRunVerification = vi.fn();
    render(
      <AgentRunProgress {...baseProps} onRunVerification={onRunVerification} />,
    );
    await userEvent.click(
      screen.getByRole("button", { name: /run verification/i }),
    );
    expect(onRunVerification).toHaveBeenCalledTimes(1);
  });

  it("reports a selected claim with its id", async () => {
    const onSelectClaim = vi.fn();
    render(<AgentRunProgress {...baseProps} onSelectClaim={onSelectClaim} />);
    await userEvent.click(screen.getByText("Revenue grew 12%"));
    expect(onSelectClaim).toHaveBeenCalledWith("cl1");
  });

  it("lets the user change a control while the agent runs", async () => {
    const onToggleControl = vi.fn();
    render(
      <AgentRunProgress {...baseProps} onToggleControl={onToggleControl} />,
    );
    await userEvent.click(screen.getByRole("switch"));
    expect(onToggleControl).toHaveBeenCalledWith("net", false);
  });

  it("reports a clicked action and a cleared history", async () => {
    const onEntryClick = vi.fn();
    const onClearEntries = vi.fn();
    render(
      <AgentRunProgress
        {...baseProps}
        onEntryClick={onEntryClick}
        onClearEntries={onClearEntries}
      />,
    );
    await userEvent.click(screen.getByText("Opened the report"));
    expect(onEntryClick).toHaveBeenCalledWith("e1");
    await userEvent.click(screen.getByRole("button", { name: /clear/i }));
    expect(onClearEntries).toHaveBeenCalledTimes(1);
  });
});
