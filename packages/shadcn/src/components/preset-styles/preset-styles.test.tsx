import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { PresetStyle } from "@patternbase/core";

import { PresetStyles } from "./preset-styles";

const presets: PresetStyle[] = [
  {
    id: "formal",
    label: "Formal",
    description: "Polished tone",
    icon: <span data-testid="icon-formal" />,
    values: { tone: "formal" },
  },
  { id: "casual", label: "Casual", values: { tone: "casual" } },
];

describe("PresetStyles", () => {
  it("renders the title when given", () => {
    render(
      <PresetStyles presets={presets} onApplyPreset={vi.fn()} title="Styles" />,
    );
    expect(screen.getByText("Styles")).toBeInTheDocument();
  });

  it("defaults to the buttons variant and applies a preset", async () => {
    const onApplyPreset = vi.fn();
    render(<PresetStyles presets={presets} onApplyPreset={onApplyPreset} />);
    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(screen.getByTestId("icon-formal")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Casual" }));
    expect(onApplyPreset).toHaveBeenCalledWith("casual", { tone: "casual" });
  });

  it("renders cards with descriptions and applies a preset on click", async () => {
    const onApplyPreset = vi.fn();
    render(
      <PresetStyles
        presets={presets}
        onApplyPreset={onApplyPreset}
        variant="cards"
      />,
    );
    expect(screen.getByText("Polished tone")).toBeInTheDocument();
    expect(screen.getByTestId("icon-formal")).toBeInTheDocument();
    await userEvent.click(screen.getByText("Formal"));
    expect(onApplyPreset).toHaveBeenCalledWith("formal", { tone: "formal" });
  });

  it("marks the selected preset as Active in cards variant only", () => {
    const { rerender } = render(
      <PresetStyles
        presets={presets}
        onApplyPreset={vi.fn()}
        selectedPresetId="formal"
        variant="cards"
      />,
    );
    expect(screen.getAllByText("Active")).toHaveLength(1);
    rerender(
      <PresetStyles
        presets={presets}
        onApplyPreset={vi.fn()}
        selectedPresetId="formal"
        variant="buttons"
      />,
    );
    expect(screen.queryByText("Active")).not.toBeInTheDocument();
  });

  it("shows no Active badge when nothing is selected", () => {
    render(
      <PresetStyles
        presets={presets}
        onApplyPreset={vi.fn()}
        variant="cards"
      />,
    );
    expect(screen.queryByText("Active")).not.toBeInTheDocument();
  });

  it.each(["buttons", "cards"] as const)(
    "renders nothing selectable for an empty list in %s variant",
    (variant) => {
      render(
        <PresetStyles presets={[]} onApplyPreset={vi.fn()} variant={variant} />,
      );
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    },
  );
});
