import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ChatResponseProps } from "@patternbase/core";

import { ChatResponse } from "./chat-response";

const baseProps: ChatResponseProps = {
  content: "The capital of France is Paris.",
  steps: [
    {
      id: "st1",
      type: "thinking",
      content: "Recall the capital of France",
      timestamp: new Date("2026-01-01T10:00:00Z"),
    },
  ],
  citations: [
    {
      id: "c1",
      source: "Atlas of Europe",
      snippet: "Paris is the capital",
    },
  ],
  onRegenerate: vi.fn(),
  controls: [{ id: "web", label: "Web search", enabled: true }],
  onToggleControl: vi.fn(),
  caveat: "Check important facts",
  followUps: [{ id: "f1", text: "What about Spain?" }],
  onSelectFollowUp: vi.fn(),
};

describe("ChatResponse", () => {
  it("renders its patterns", () => {
    render(<ChatResponse {...baseProps} />);
    expect(
      screen.getByText("The capital of France is Paris."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Recall the capital of France"),
    ).toBeInTheDocument();
    expect(screen.getByText("Atlas of Europe")).toBeInTheDocument();
    expect(screen.getByText("Check important facts")).toBeInTheDocument();
    expect(screen.getByText("Web search")).toBeInTheDocument();
    expect(screen.getByText("What about Spain?")).toBeInTheDocument();
  });

  it("hides the caveat when none is given", () => {
    render(<ChatResponse {...baseProps} caveat={undefined} />);
    expect(screen.queryByText("Check important facts")).not.toBeInTheDocument();
  });

  it("asks for another answer through onRegenerate", async () => {
    const onRegenerate = vi.fn();
    render(<ChatResponse {...baseProps} onRegenerate={onRegenerate} />);
    await userEvent.click(screen.getByRole("button", { name: /regenerate/i }));
    expect(onRegenerate).toHaveBeenCalledTimes(1);
  });

  it("reports a toggled control through onToggleControl", async () => {
    const onToggleControl = vi.fn();
    render(<ChatResponse {...baseProps} onToggleControl={onToggleControl} />);
    await userEvent.click(screen.getByRole("switch"));
    expect(onToggleControl).toHaveBeenCalledWith("web", false);
  });

  it("reports a picked follow-up through onSelectFollowUp", async () => {
    const onSelectFollowUp = vi.fn();
    render(<ChatResponse {...baseProps} onSelectFollowUp={onSelectFollowUp} />);
    await userEvent.click(screen.getByText("What about Spain?"));
    expect(onSelectFollowUp).toHaveBeenCalledWith(baseProps.followUps[0]);
  });
});
