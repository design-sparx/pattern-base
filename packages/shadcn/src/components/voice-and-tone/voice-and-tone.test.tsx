import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { VoiceToneAxis } from "@patternbase/core";

import { VoiceAndTone } from "./voice-and-tone";

const axes: VoiceToneAxis[] = [
  {
    id: "formality",
    label: "Formality",
    leftLabel: "Casual",
    rightLabel: "Formal",
    value: 40,
  },
  {
    id: "humor",
    label: "Humor",
    leftLabel: "Serious",
    rightLabel: "Funny",
    value: 5,
    min: 0,
    max: 10,
    step: 1,
  },
];

describe("VoiceAndTone", () => {
  it("renders the default title, axis labels and end labels", () => {
    render(<VoiceAndTone axes={axes} onChange={vi.fn()} />);
    expect(screen.getByText("Voice & Tone")).toBeInTheDocument();
    expect(screen.getByText("Formality")).toBeInTheDocument();
    expect(screen.getByText("Casual")).toBeInTheDocument();
    expect(screen.getByText("Funny")).toBeInTheDocument();
  });

  it("omits the title when it is empty", () => {
    render(<VoiceAndTone axes={axes} onChange={vi.fn()} title="" />);
    expect(screen.queryByText("Voice & Tone")).not.toBeInTheDocument();
  });

  it("renders no sliders for an empty axes list", () => {
    render(<VoiceAndTone axes={[]} onChange={vi.fn()} />);
    expect(screen.queryByRole("slider")).not.toBeInTheDocument();
  });

  it("renders one slider per axis with its value and bounds", () => {
    render(<VoiceAndTone axes={axes} onChange={vi.fn()} />);
    const sliders = screen.getAllByRole("slider");
    expect(sliders).toHaveLength(2);
    expect(sliders[0]).toHaveAttribute("aria-valuenow", "40");
    expect(sliders[0]).toHaveAttribute("aria-valuemax", "100");
    expect(sliders[1]).toHaveAttribute("aria-valuenow", "5");
    expect(sliders[1]).toHaveAttribute("aria-valuemax", "10");
  });

  it("shows numeric values only when showValues is set", () => {
    const { rerender } = render(
      <VoiceAndTone axes={axes} onChange={vi.fn()} />,
    );
    expect(screen.queryByText("40")).not.toBeInTheDocument();
    rerender(<VoiceAndTone axes={axes} onChange={vi.fn()} showValues />);
    expect(screen.getByText("40")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("calls onChange with the axis id and new value from the keyboard", async () => {
    const onChange = vi.fn();
    render(<VoiceAndTone axes={axes} onChange={onChange} />);
    const sliders = screen.getAllByRole("slider");
    sliders[1]?.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onChange).toHaveBeenCalledWith("humor", 6);
  });

  it("renders end labels and sliders in the compact variant", async () => {
    const onChange = vi.fn();
    render(<VoiceAndTone axes={axes} onChange={onChange} variant="compact" />);
    expect(screen.getByText("Casual")).toBeInTheDocument();
    expect(screen.getByText("Formal")).toBeInTheDocument();
    const sliders = screen.getAllByRole("slider");
    expect(sliders).toHaveLength(2);
    sliders[0]?.focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(onChange).toHaveBeenCalledWith("formality", 39);
  });
});
