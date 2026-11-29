import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { AgentPlanReviewProps } from "@patternbase/core";

import { AgentPlanReview } from "./agent-plan-review";

const baseProps: AgentPlanReviewProps = {
  steps: [
    { id: "s1", title: "Search the web", status: "pending" },
    { id: "s2", title: "Draft the report", status: "pending" },
  ],
  breakdown: {
    inputTokens: 1000,
    outputTokens: 500,
    totalTokens: 1500,
    inputCost: 0.01,
    outputCost: 0.02,
    totalCost: 0.03,
    model: "Model One",
  },
  consentItems: [
    { id: "web", label: "Browse the web", defaultChecked: true },
    { id: "files", label: "Edit files" },
  ],
  onApprove: vi.fn(),
  onReject: vi.fn(),
  controls: [{ id: "net", label: "Network access", enabled: true }],
  onToggleControl: vi.fn(),
};

describe("AgentPlanReview", () => {
  it("renders the plan, the cost, the consent items and the controls", () => {
    render(<AgentPlanReview {...baseProps} />);
    expect(screen.getByText("Search the web")).toBeInTheDocument();
    expect(screen.getByText("Draft the report")).toBeInTheDocument();
    expect(screen.getByText("Cost Estimate")).toBeInTheDocument();
    expect(screen.getByText("Browse the web")).toBeInTheDocument();
    expect(screen.getByText("Network access")).toBeInTheDocument();
  });

  it("approves with the consent items the user allowed", async () => {
    const onApprove = vi.fn();
    render(<AgentPlanReview {...baseProps} onApprove={onApprove} />);
    await userEvent.click(
      screen.getByRole("checkbox", { name: /edit files/i }),
    );
    await userEvent.click(screen.getByRole("button", { name: /approve/i }));
    expect(onApprove).toHaveBeenCalledWith(["web", "files"]);
  });

  it("rejects the plan through onReject", async () => {
    const onReject = vi.fn();
    render(<AgentPlanReview {...baseProps} onReject={onReject} />);
    await userEvent.click(screen.getByRole("button", { name: /reject/i }));
    expect(onReject).toHaveBeenCalledTimes(1);
  });

  it("reports a toggled control with its id", async () => {
    const onToggleControl = vi.fn();
    render(
      <AgentPlanReview {...baseProps} onToggleControl={onToggleControl} />,
    );
    await userEvent.click(screen.getByRole("switch"));
    expect(onToggleControl).toHaveBeenCalledWith("net", false);
  });

  it("reports a clicked step through onStepClick", async () => {
    const onStepClick = vi.fn();
    render(<AgentPlanReview {...baseProps} onStepClick={onStepClick} />);
    await userEvent.click(screen.getByText("Draft the report"));
    expect(onStepClick).toHaveBeenCalledWith("s2");
  });
});
