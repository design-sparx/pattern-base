import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { PromptEnhancer } from "./prompt-enhancer";

describe("PromptEnhancer", () => {
  it("renders the original prompt and optional title", () => {
    render(
      <PromptEnhancer prompt="a cat" onEnhance={vi.fn()} title="Enhancer" />,
    );
    expect(screen.getByText("Enhancer")).toBeInTheDocument();
    expect(screen.getByText("Original")).toBeInTheDocument();
    expect(screen.getByText("a cat")).toBeInTheDocument();
  });

  it("calls onEnhance with the prompt", async () => {
    const onEnhance = vi.fn();
    render(<PromptEnhancer prompt="a cat" onEnhance={onEnhance} />);
    await userEvent.click(
      screen.getByRole("button", { name: "Enhance Prompt" }),
    );
    expect(onEnhance).toHaveBeenCalledWith("a cat");
  });

  it("disables enhance while enhancing", () => {
    render(<PromptEnhancer prompt="a cat" onEnhance={vi.fn()} isEnhancing />);
    expect(
      screen.getByRole("button", { name: "Enhance Prompt" }),
    ).toBeDisabled();
  });

  it("hides the enhanced section without an enhanced prompt", () => {
    render(<PromptEnhancer prompt="a cat" onEnhance={vi.fn()} />);
    expect(screen.queryByText("Enhanced")).not.toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Apply" }),
    ).not.toBeInTheDocument();
  });

  it("shows the enhanced prompt as read-only without a change handler", () => {
    render(
      <PromptEnhancer
        prompt="a cat"
        enhancedPrompt="a fluffy cat on a sofa"
        onEnhance={vi.fn()}
      />,
    );
    expect(screen.getByText("AI Improved")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveValue("a fluffy cat on a sofa");
    expect(screen.getByRole("textbox")).toHaveAttribute("readonly");
  });

  it("reports edits to the enhanced prompt", async () => {
    const onEnhancedPromptChange = vi.fn();
    render(
      <PromptEnhancer
        prompt="a cat"
        enhancedPrompt="x"
        onEnhance={vi.fn()}
        onEnhancedPromptChange={onEnhancedPromptChange}
      />,
    );
    expect(screen.getByRole("textbox")).not.toHaveAttribute("readonly");
    await userEvent.type(screen.getByRole("textbox"), "y");
    expect(onEnhancedPromptChange).toHaveBeenCalledWith("xy");
  });

  it("applies the enhanced prompt", async () => {
    const onApply = vi.fn();
    render(
      <PromptEnhancer
        prompt="a cat"
        enhancedPrompt="a fluffy cat"
        onEnhance={vi.fn()}
        onApply={onApply}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(onApply).toHaveBeenCalledWith("a fluffy cat");
  });

  it("omits Apply when onApply is not provided", () => {
    render(
      <PromptEnhancer
        prompt="a cat"
        enhancedPrompt="a fluffy cat"
        onEnhance={vi.fn()}
      />,
    );
    expect(
      screen.queryByRole("button", { name: "Apply" }),
    ).not.toBeInTheDocument();
  });

  it("shows the character diff only when showDiff is set", () => {
    const { rerender } = render(
      <PromptEnhancer
        prompt="a cat"
        enhancedPrompt="a fluffy cat"
        onEnhance={vi.fn()}
      />,
    );
    expect(screen.queryByText(/chars/)).not.toBeInTheDocument();
    rerender(
      <PromptEnhancer
        prompt="a cat"
        enhancedPrompt="a fluffy cat"
        onEnhance={vi.fn()}
        showDiff
      />,
    );
    expect(screen.getByText("5 → 12 chars")).toBeInTheDocument();
  });
});
