import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ResearchSourcesProps } from "@patternbase/core";

import { ResearchSources } from "./research-sources";

const baseProps: ResearchSourcesProps = {
  references: [{ id: "r1", title: "Coffee and health review" }],
  onSelectReference: vi.fn(),
  onRemoveReference: vi.fn(),
  claims: [
    {
      id: "k1",
      text: "Three cups a day is safe.",
      confidence: 0.8,
      status: "verified",
    },
  ],
  onRunVerification: vi.fn(),
  onSelectClaim: vi.fn(),
  footprints: [
    { id: "e1", action: "Searched journals", timestamp: new Date(0) },
  ],
  onFootprintClick: vi.fn(),
  onClearFootprints: vi.fn(),
};

describe("ResearchSources", () => {
  it("renders the references, the claims and the footprints", () => {
    render(<ResearchSources {...baseProps} />);
    expect(screen.getByText("Coffee and health review")).toBeInTheDocument();
    expect(screen.getByText("Three cups a day is safe.")).toBeInTheDocument();
    expect(screen.getByText("Searched journals")).toBeInTheDocument();
  });

  it("selects and removes a reference by id", async () => {
    const onSelectReference = vi.fn();
    const onRemoveReference = vi.fn();
    render(
      <ResearchSources
        {...baseProps}
        onSelectReference={onSelectReference}
        onRemoveReference={onRemoveReference}
      />,
    );
    await userEvent.click(screen.getByText("Coffee and health review"));
    expect(onSelectReference).toHaveBeenCalledWith("r1");
    await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(onRemoveReference).toHaveBeenCalledWith("r1");
  });

  it("selects a claim and runs verification", async () => {
    const onSelectClaim = vi.fn();
    const onRunVerification = vi.fn();
    render(
      <ResearchSources
        {...baseProps}
        onSelectClaim={onSelectClaim}
        onRunVerification={onRunVerification}
      />,
    );
    await userEvent.click(screen.getByText("Three cups a day is safe."));
    expect(onSelectClaim).toHaveBeenCalledWith("k1");
    await userEvent.click(screen.getByRole("button", { name: /verif/i }));
    expect(onRunVerification).toHaveBeenCalledTimes(1);
  });

  it("opens and clears the footprints", async () => {
    const onFootprintClick = vi.fn();
    const onClearFootprints = vi.fn();
    render(
      <ResearchSources
        {...baseProps}
        onFootprintClick={onFootprintClick}
        onClearFootprints={onClearFootprints}
      />,
    );
    await userEvent.click(screen.getByText("Searched journals"));
    expect(onFootprintClick).toHaveBeenCalledWith("e1");
    await userEvent.click(screen.getByRole("button", { name: /clear/i }));
    expect(onClearFootprints).toHaveBeenCalledTimes(1);
  });

  it("does not print footprint times, which differ between server and browser", () => {
    render(<ResearchSources {...baseProps} />);
    expect(
      screen.queryByText(new Date(0).toLocaleTimeString()),
    ).not.toBeInTheDocument();
  });
});
