import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { WritingStylePanelProps } from "@patternbase/core";

import { WritingStylePanel } from "./writing-style-panel";

const baseProps: WritingStylePanelProps = {
  axes: [
    {
      id: "formality",
      label: "Formality",
      leftLabel: "Casual",
      rightLabel: "Formal",
      value: 40,
    },
  ],
  onChangeAxis: vi.fn(),
  presets: [
    { id: "blog", label: "Clean blog", values: { tone: "professional" } },
  ],
  onApplyPreset: vi.fn(),
  savedStyles: [
    { id: "team", name: "Team default", values: { tone: "friendly" } },
  ],
  onSelectStyle: vi.fn(),
  onSaveStyle: vi.fn(),
  onDeleteStyle: vi.fn(),
};

describe("WritingStylePanel", () => {
  it("renders the voice axes, the presets and the saved styles", () => {
    render(<WritingStylePanel {...baseProps} />);
    expect(screen.getByText("Formality")).toBeInTheDocument();
    expect(screen.getByText("Clean blog")).toBeInTheDocument();
    expect(screen.getByText("Team default")).toBeInTheDocument();
  });

  it("applies a preset with its id and values", async () => {
    const onApplyPreset = vi.fn();
    render(<WritingStylePanel {...baseProps} onApplyPreset={onApplyPreset} />);
    await userEvent.click(screen.getByText("Clean blog"));
    expect(onApplyPreset).toHaveBeenCalledWith("blog", {
      tone: "professional",
    });
  });

  it("selects a saved style by id", async () => {
    const onSelectStyle = vi.fn();
    render(<WritingStylePanel {...baseProps} onSelectStyle={onSelectStyle} />);
    await userEvent.click(screen.getByText("Team default"));
    expect(onSelectStyle).toHaveBeenCalledWith("team");
  });

  it("saves the current style under the name the user types", async () => {
    const onSaveStyle = vi.fn();
    render(<WritingStylePanel {...baseProps} onSaveStyle={onSaveStyle} />);
    await userEvent.type(screen.getByPlaceholderText(/style name/i), "Launch");
    await userEvent.click(screen.getByRole("button", { name: /save/i }));
    expect(onSaveStyle).toHaveBeenCalledWith("Launch");
  });

  it("changes a voice axis from the keyboard", async () => {
    const onChangeAxis = vi.fn();
    render(<WritingStylePanel {...baseProps} onChangeAxis={onChangeAxis} />);
    screen.getByRole("slider").focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onChangeAxis).toHaveBeenCalledWith("formality", 41);
  });
});
