import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { InpaintingRegion } from "@patternbase/core";

import { Inpainting } from "./inpainting";

const regions: InpaintingRegion[] = [{ id: "r1", label: "Sky" }, { id: "r2" }];

const baseProps = {
  content: "A blue sky over hills",
  regions,
  onRegionSelect: vi.fn(),
  onApply: vi.fn(),
};

const promptBox = () =>
  screen.getByPlaceholderText(
    "Describe what to replace in the selected region...",
  );

describe("Inpainting", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the content and default title", () => {
    render(<Inpainting {...baseProps} />);
    expect(screen.getByText("A blue sky over hills")).toBeInTheDocument();
    expect(screen.getByText("Inpainting")).toBeInTheDocument();
  });

  it("renders a custom title", () => {
    render(<Inpainting {...baseProps} title="Edit region" />);
    expect(screen.getByText("Edit region")).toBeInTheDocument();
  });

  it("renders regions using label or id", () => {
    render(<Inpainting {...baseProps} />);
    expect(screen.getByText("Sky")).toBeInTheDocument();
    expect(screen.getByText("r2")).toBeInTheDocument();
  });

  it("hides the regions section when there are none", () => {
    render(<Inpainting {...baseProps} regions={[]} />);
    expect(screen.queryByText("Regions")).not.toBeInTheDocument();
  });

  it("calls onRegionSelect when a region is clicked", async () => {
    render(<Inpainting {...baseProps} />);
    await userEvent.click(screen.getByText("Sky"));
    expect(baseProps.onRegionSelect).toHaveBeenCalledWith("r1");
  });

  it("disables the prompt and Apply until a region is selected", () => {
    render(<Inpainting {...baseProps} />);
    expect(promptBox()).toBeDisabled();
    expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
    expect(screen.queryByText(/Selected:/)).not.toBeInTheDocument();
  });

  it("shows the selected region", () => {
    render(<Inpainting {...baseProps} selectedRegionId="r1" />);
    expect(screen.getByText(/Selected:/)).toHaveTextContent("Sky");
    expect(promptBox()).toBeEnabled();
  });

  it("keeps Apply disabled for a blank prompt", async () => {
    render(<Inpainting {...baseProps} selectedRegionId="r1" />);
    expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
    await userEvent.type(promptBox(), "   ");
    expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
  });

  it("reports prompt changes and applies the trimmed prompt", async () => {
    const onPromptChange = vi.fn();
    render(
      <Inpainting
        {...baseProps}
        selectedRegionId="r1"
        onPromptChange={onPromptChange}
      />,
    );
    await userEvent.type(promptBox(), " sunset ");
    expect(onPromptChange).toHaveBeenLastCalledWith(" sunset ");
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(baseProps.onApply).toHaveBeenCalledWith("r1", "sunset");
  });

  it("starts with the initial prompt", () => {
    render(<Inpainting {...baseProps} selectedRegionId="r1" prompt="stars" />);
    expect(promptBox()).toHaveValue("stars");
    expect(screen.getByRole("button", { name: "Apply" })).toBeEnabled();
  });

  it("disables Apply while processing", () => {
    render(
      <Inpainting
        {...baseProps}
        selectedRegionId="r1"
        prompt="stars"
        isProcessing
      />,
    );
    expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
  });

  it.each(["brush", "segment", "inline"] as const)(
    "renders in %s variant",
    (variant) => {
      render(<Inpainting {...baseProps} variant={variant} />);
      expect(screen.getByRole("button", { name: "Apply" })).toBeInTheDocument();
    },
  );
});
