import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { RestructureOption } from "@patternbase/core";

import { Restructure } from "./restructure";

const options: RestructureOption[] = [
  { id: "bullets", label: "Bullets", description: "Turn into a list" },
  { id: "table", label: "Table" },
];

describe("Restructure", () => {
  it("renders the title and the content", () => {
    render(
      <Restructure
        content="Some prose"
        options={options}
        onRestructure={vi.fn()}
      />,
    );
    expect(screen.getByText("Restructure")).toBeInTheDocument();
    expect(screen.getByText("Some prose")).toBeInTheDocument();
  });

  it("renders a custom title", () => {
    render(
      <Restructure
        content="x"
        options={options}
        onRestructure={vi.fn()}
        title="Reshape"
      />,
    );
    expect(screen.getByText("Reshape")).toBeInTheDocument();
  });

  it("calls onRestructure from the default buttons variant", async () => {
    const onRestructure = vi.fn();
    render(
      <Restructure
        content="x"
        options={options}
        onRestructure={onRestructure}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Table" }));
    expect(onRestructure).toHaveBeenCalledWith("table");
  });

  it("disables the option buttons while processing", async () => {
    const onRestructure = vi.fn();
    render(
      <Restructure
        content="x"
        options={options}
        onRestructure={onRestructure}
        isProcessing
      />,
    );
    const button = screen.getByRole("button", { name: "Bullets" });
    expect(button).toBeDisabled();
    await userEvent.click(button);
    expect(onRestructure).not.toHaveBeenCalled();
  });

  it("renders presets with descriptions and calls onRestructure on click", async () => {
    const onRestructure = vi.fn();
    render(
      <Restructure
        content="x"
        options={options}
        onRestructure={onRestructure}
        variant="presets"
      />,
    );
    expect(screen.getByText("Turn into a list")).toBeInTheDocument();
    await userEvent.click(screen.getByText("Bullets"));
    expect(onRestructure).toHaveBeenCalledWith("bullets");
  });

  it("shows no result section without restructuredContent", () => {
    render(
      <Restructure content="x" options={options} onRestructure={vi.fn()} />,
    );
    expect(screen.queryByText("Result")).not.toBeInTheDocument();
    expect(screen.queryByText("Changes")).not.toBeInTheDocument();
  });

  it("shows the restructured content under a Result heading", () => {
    render(
      <Restructure
        content="x"
        options={options}
        onRestructure={vi.fn()}
        restructuredContent="A bulleted version"
      />,
    );
    expect(screen.getByText("Result")).toBeInTheDocument();
    expect(screen.getByText("A bulleted version")).toBeInTheDocument();
  });

  it("labels the result as Changes when showDiff is set", () => {
    render(
      <Restructure
        content="x"
        options={options}
        onRestructure={vi.fn()}
        restructuredContent="new"
        showDiff
      />,
    );
    expect(screen.getByText("Changes")).toBeInTheDocument();
    expect(screen.queryByText("Result")).not.toBeInTheDocument();
  });
});
