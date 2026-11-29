import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ActionPlanStep } from "@patternbase/core";

import { ActionPlan } from "./action-plan";

const steps: ActionPlanStep[] = [
  {
    id: "a",
    title: "Search docs",
    description: "Look things up",
    status: "completed",
    tool: "search",
    estimatedDuration: "2s",
  },
  { id: "b", title: "Write answer", status: "pending" },
  { id: "c", title: "Run tests", status: "failed" },
];

describe("ActionPlan", () => {
  it("renders the title, steps, tools, descriptions and statuses", () => {
    render(<ActionPlan steps={steps} title="My plan" />);
    expect(screen.getByText("My plan")).toBeInTheDocument();
    expect(screen.getByText("Search docs")).toBeInTheDocument();
    expect(screen.getByText("(search)")).toBeInTheDocument();
    expect(screen.getByText("Look things up")).toBeInTheDocument();
    expect(screen.getByText("completed")).toBeInTheDocument();
    expect(screen.getByText("pending")).toBeInTheDocument();
    expect(screen.getByText("failed")).toBeInTheDocument();
  });

  it("shows estimates only when showEstimates is set", () => {
    const { rerender } = render(<ActionPlan steps={steps} />);
    expect(screen.queryByText(/Est:/)).not.toBeInTheDocument();
    rerender(<ActionPlan steps={steps} showEstimates />);
    expect(screen.getByText("Est: 2s")).toBeInTheDocument();
  });

  it("renders no controls without callbacks", () => {
    render(<ActionPlan steps={steps} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("fires onApprove and onReject", async () => {
    const onApprove = vi.fn();
    const onReject = vi.fn();
    render(
      <ActionPlan steps={steps} onApprove={onApprove} onReject={onReject} />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Approve" }));
    await userEvent.click(screen.getByRole("button", { name: "Reject" }));
    expect(onApprove).toHaveBeenCalledTimes(1);
    expect(onReject).toHaveBeenCalledTimes(1);
  });

  it("shows only the buttons whose handler is provided", () => {
    render(<ActionPlan steps={steps} onApprove={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Approve" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Reject" }),
    ).not.toBeInTheDocument();
  });

  it("makes steps clickable by mouse and keyboard when onStepClick is set", async () => {
    const onStepClick = vi.fn();
    render(<ActionPlan steps={steps} onStepClick={onStepClick} />);
    await userEvent.click(screen.getByRole("button", { name: "Write answer" }));
    expect(onStepClick).toHaveBeenLastCalledWith("b");

    screen.getByRole("button", { name: "Run tests" }).focus();
    await userEvent.keyboard("{Enter}");
    expect(onStepClick).toHaveBeenLastCalledWith("c");
    await userEvent.keyboard(" ");
    expect(onStepClick).toHaveBeenCalledTimes(3);
  });

  it("renders an empty plan", () => {
    render(<ActionPlan steps={[]} title="Empty" />);
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
});
