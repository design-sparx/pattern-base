import { render, screen } from "@testing-library/react";

import type { CostBreakdown } from "@patternbase/core";

import { CostEstimate } from "./cost-estimate";

const breakdown: CostBreakdown = {
  inputTokens: 1000,
  outputTokens: 3000,
  totalTokens: 4000,
  inputCost: 0.001,
  outputCost: 0.009,
  totalCost: 0.01,
  model: "gpt-test",
};

describe("CostEstimate", () => {
  it("renders the total cost, model and token table", () => {
    render(<CostEstimate breakdown={breakdown} />);
    expect(screen.getByText("Cost Estimate")).toBeInTheDocument();
    expect(screen.getByText("Model: gpt-test")).toBeInTheDocument();
    expect(screen.getByText("1,000")).toBeInTheDocument();
    expect(screen.getByText("3,000")).toBeInTheDocument();
    expect(screen.getByText("4,000")).toBeInTheDocument();
    expect(screen.getByText("$0.0010")).toBeInTheDocument();
    expect(screen.getByText("$0.0090")).toBeInTheDocument();
    expect(screen.getAllByText("$0.0100")).toHaveLength(2);
  });

  it("hides the token breakdown when showTokens is false", () => {
    render(<CostEstimate breakdown={breakdown} showTokens={false} />);
    expect(screen.getByText("$0.0100")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(screen.queryByText("Input")).not.toBeInTheDocument();
  });

  it("formats in the given currency", () => {
    render(<CostEstimate breakdown={breakdown} currency="EUR" />);
    expect(screen.getAllByText(/€0\.0100/).length).toBeGreaterThan(0);
  });

  it("omits the model line when absent", () => {
    render(<CostEstimate breakdown={{ ...breakdown, model: undefined }} />);
    expect(screen.queryByText(/Model:/)).not.toBeInTheDocument();
  });

  it("handles zero tokens without NaN", () => {
    render(
      <CostEstimate
        breakdown={{
          inputTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          inputCost: 0,
          outputCost: 0,
          totalCost: 0,
        }}
      />,
    );
    expect(screen.getAllByText("$0.0000").length).toBeGreaterThan(0);
    expect(document.body).not.toHaveTextContent("NaN");
  });
});
