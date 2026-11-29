import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ChatWelcomeProps } from "@patternbase/core";

import { ChatWelcome } from "./chat-welcome";

const baseProps: ChatWelcomeProps = {
  title: "How can I help?",
  subtitle: "Ask anything or start from an idea",
  actions: [{ id: "new", label: "Start a chat" }],
  onAction: vi.fn(),
  suggestions: [
    { id: "s1", title: "Summarize a report", prompt: "Summarize this report" },
  ],
  onSelectSuggestion: vi.fn(),
  templates: [
    { id: "t1", name: "Cover letter", template: "Write a cover letter" },
  ],
  onSelectTemplate: vi.fn(),
  model: "Model One",
};

describe("ChatWelcome", () => {
  it("renders its patterns", () => {
    render(<ChatWelcome {...baseProps} />);
    expect(screen.getByText("How can I help?")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Start a chat" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Summarize a report")).toBeInTheDocument();
    expect(screen.getByText("Cover letter")).toBeInTheDocument();
    expect(screen.getByText(/Model One/)).toBeInTheDocument();
  });

  it("reports the main action through onAction", async () => {
    const onAction = vi.fn();
    render(<ChatWelcome {...baseProps} onAction={onAction} />);
    await userEvent.click(screen.getByRole("button", { name: "Start a chat" }));
    expect(onAction).toHaveBeenCalledWith(baseProps.actions[0]);
  });

  it("reports a picked suggestion through onSelectSuggestion", async () => {
    const onSelectSuggestion = vi.fn();
    render(
      <ChatWelcome {...baseProps} onSelectSuggestion={onSelectSuggestion} />,
    );
    await userEvent.click(screen.getByText("Summarize a report"));
    expect(onSelectSuggestion).toHaveBeenCalledWith(baseProps.suggestions[0]);
  });

  it("reports a picked template through onSelectTemplate", async () => {
    const onSelectTemplate = vi.fn();
    render(<ChatWelcome {...baseProps} onSelectTemplate={onSelectTemplate} />);
    await userEvent.click(screen.getByText("Cover letter"));
    expect(onSelectTemplate).toHaveBeenCalledWith(baseProps.templates[0]);
  });
});
