import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ChainedActionStep } from "@patternbase/core";

import { ChainedAction } from "./chained-action";

const steps: ChainedActionStep[] = [
  { id: "a", label: "Draft", status: "completed", result: "Done drafting" },
  { id: "b", label: "Review", status: "active", description: "Checking" },
  { id: "c", label: "Publish", status: "idle" },
];

describe("ChainedAction", () => {
  it("renders title, labels, descriptions and results", () => {
    render(<ChainedAction steps={steps} onExecute={vi.fn()} title="Flow" />);
    expect(screen.getByText("Flow")).toBeInTheDocument();
    expect(screen.getByText("Draft")).toBeInTheDocument();
    expect(screen.getByText("Done drafting")).toBeInTheDocument();
    expect(screen.getByText("Checking")).toBeInTheDocument();
  });

  it("numbers pending steps and replaces done ones with an icon", () => {
    render(<ChainedAction steps={steps} onExecute={vi.fn()} />);
    expect(screen.queryByText("1")).not.toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("calls onExecute while work remains", async () => {
    const onExecute = vi.fn();
    render(<ChainedAction steps={steps} onExecute={onExecute} />);
    await userEvent.click(screen.getByRole("button", { name: "Execute" }));
    expect(onExecute).toHaveBeenCalledTimes(1);
  });

  it("disables Execute once every step is completed", () => {
    render(
      <ChainedAction
        steps={steps.map((s) => ({ ...s, status: "completed" as const }))}
        onExecute={vi.fn()}
      />,
    );
    expect(screen.getByRole("button", { name: "Execute" })).toBeDisabled();
  });

  it("renders steps as buttons only when onStepClick is provided", async () => {
    const onStepClick = vi.fn();
    const { rerender } = render(
      <ChainedAction steps={steps} onExecute={vi.fn()} />,
    );
    expect(
      screen.queryByRole("button", { name: "Review" }),
    ).not.toBeInTheDocument();
    rerender(
      <ChainedAction
        steps={steps}
        onExecute={vi.fn()}
        onStepClick={onStepClick}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Review" }));
    expect(onStepClick).toHaveBeenCalledWith("b");
  });

  it("shows an error step distinctly from a numbered one", () => {
    render(
      <ChainedAction
        steps={[
          { id: "a", label: "Boom", status: "error" },
          { id: "b", label: "Next", status: "idle" },
        ]}
        onExecute={vi.fn()}
      />,
    );
    expect(screen.queryByText("1")).not.toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("handles an empty step list", () => {
    render(<ChainedAction steps={[]} onExecute={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Execute" })).toBeInTheDocument();
  });
});
