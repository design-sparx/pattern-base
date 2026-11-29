import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ModelInfo } from "@patternbase/core";

import { ModelManagement } from "./model-management";

const models: ModelInfo[] = [
  {
    id: "a1",
    name: "Alpha One",
    provider: "Acme",
    description: "Fast model",
    contextWindow: 128000,
    costPer1kInput: 0.5,
    capabilities: ["chat", "code", "vision"],
  },
  { id: "b1", name: "Beta One", provider: "Bolt" },
  { id: "a2", name: "Alpha Two", provider: "Acme" },
];

describe("ModelManagement", () => {
  it("renders models grouped by provider", () => {
    render(
      <ModelManagement
        models={models}
        selectedModelId="a1"
        onSelectModel={vi.fn()}
      />,
    );
    expect(screen.getByText("Model Selection")).toBeInTheDocument();
    expect(screen.getByText("Acme")).toBeInTheDocument();
    expect(screen.getByText("Bolt")).toBeInTheDocument();
    expect(screen.getByText("Alpha One")).toBeInTheDocument();
    expect(screen.getByText("Beta One")).toBeInTheDocument();
  });

  it("omits provider headings when groupByProvider is false", () => {
    render(
      <ModelManagement
        models={models}
        selectedModelId="a1"
        onSelectModel={vi.fn()}
        groupByProvider={false}
      />,
    );
    expect(screen.queryByText("Acme")).not.toBeInTheDocument();
    expect(screen.queryByText("Bolt")).not.toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
  });

  it("shows details, and the first two capabilities only", () => {
    render(
      <ModelManagement
        models={models}
        selectedModelId="a1"
        onSelectModel={vi.fn()}
      />,
    );
    expect(screen.getByText("Fast model")).toBeInTheDocument();
    expect(screen.getByText(/128k\s+ctx/)).toBeInTheDocument();
    expect(screen.getByText("$0.5/1k in")).toBeInTheDocument();
    expect(screen.getByText("chat")).toBeInTheDocument();
    expect(screen.getByText("code")).toBeInTheDocument();
    expect(screen.queryByText("vision")).not.toBeInTheDocument();
  });

  it("hides details when showDetails is false", () => {
    render(
      <ModelManagement
        models={models}
        selectedModelId="a1"
        onSelectModel={vi.fn()}
        showDetails={false}
      />,
    );
    expect(screen.queryByText("Fast model")).not.toBeInTheDocument();
    expect(screen.queryByText("$0.5/1k in")).not.toBeInTheDocument();
  });

  it("checks the selected model's radio", () => {
    render(
      <ModelManagement
        models={models}
        selectedModelId="b1"
        onSelectModel={vi.fn()}
      />,
    );
    const radios = screen.getAllByRole("radio");
    const checked = radios.filter(
      (r) => r.getAttribute("aria-checked") === "true",
    );
    expect(checked).toHaveLength(1);
    expect(radios.indexOf(checked[0]!)).toBe(2);
  });

  it("calls onSelectModel when a model card is clicked", async () => {
    const onSelectModel = vi.fn();
    render(
      <ModelManagement
        models={models}
        selectedModelId="a1"
        onSelectModel={onSelectModel}
      />,
    );
    await userEvent.click(screen.getByText("Beta One"));
    expect(onSelectModel).toHaveBeenCalledWith("b1");
  });

  it("calls onSelectModel when a radio is clicked", async () => {
    const onSelectModel = vi.fn();
    render(
      <ModelManagement
        models={models}
        selectedModelId="a1"
        onSelectModel={onSelectModel}
      />,
    );
    await userEvent.click(screen.getAllByRole("radio")[1]!);
    expect(onSelectModel).toHaveBeenCalledWith("a2");
  });

  it("calls onSelectModel exactly once per click", async () => {
    const onSelectModel = vi.fn();
    render(
      <ModelManagement
        models={models}
        selectedModelId="a1"
        onSelectModel={onSelectModel}
      />,
    );
    await userEvent.click(screen.getAllByRole("radio")[1]!);
    expect(onSelectModel).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByText("Beta One"));
    expect(onSelectModel).toHaveBeenCalledTimes(2);
  });

  it("renders no radios for an empty list", () => {
    render(
      <ModelManagement
        models={[]}
        selectedModelId=""
        onSelectModel={vi.fn()}
      />,
    );
    expect(screen.queryByRole("radio")).not.toBeInTheDocument();
  });
});
