import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ChatAssistantProps } from "@patternbase/core";

import { ChatAssistant } from "./chat-assistant";

const baseProps: ChatAssistantProps = {
  conversations: [
    { id: "c1", title: "Trip to Paris" },
    { id: "c2", title: "Resume tips" },
  ],
  activeConversationId: "c1",
  onSelectConversation: vi.fn(),
  onNewConversation: vi.fn(),
  messages: [
    { id: "m1", role: "user", content: "What is the capital of France?" },
    {
      id: "m2",
      role: "assistant",
      content: "The capital of France is Paris.",
      steps: [],
      citations: [],
      caveat: "Check important facts",
      followUps: [{ id: "f1", text: "What about Spain?" }],
    },
  ],
  welcome: {
    title: "How can I help?",
    actions: [{ id: "new", label: "Start a chat" }],
    onAction: vi.fn(),
    suggestions: [],
    onSelectSuggestion: vi.fn(),
    templates: [],
    onSelectTemplate: vi.fn(),
  },
  composer: {
    value: "hello",
    onChange: vi.fn(),
    onSend: vi.fn(),
    attachments: [],
    onAddFiles: vi.fn(),
    onRemoveFile: vi.fn(),
    modes: [{ id: "fast", label: "Fast" }],
    selectedModeId: "fast",
    onModeChange: vi.fn(),
    models: [{ id: "m1", name: "Model One", provider: "Acme" }],
    selectedModelId: "m1",
    onSelectModel: vi.fn(),
    onEnhance: vi.fn(),
  },
  onRegenerate: vi.fn(),
  onSelectFollowUp: vi.fn(),
};

describe("ChatAssistant", () => {
  it("renders the thread, the composer and the conversation list", () => {
    render(<ChatAssistant {...baseProps} />);
    expect(
      screen.getByText("What is the capital of France?"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("The capital of France is Paris."),
    ).toBeInTheDocument();
    expect(screen.getByText("Check important facts")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Ask anything...")).toHaveValue("hello");
    expect(screen.getByText("Trip to Paris")).toBeInTheDocument();
    expect(screen.queryByText("How can I help?")).not.toBeInTheDocument();
  });

  it("shows the welcome while the thread is empty", () => {
    render(<ChatAssistant {...baseProps} messages={[]} />);
    expect(screen.getByText("How can I help?")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Ask anything...")).toBeInTheDocument();
  });

  it("fires onSend with the prompt from the composer", async () => {
    const onSend = vi.fn();
    render(
      <ChatAssistant
        {...baseProps}
        composer={{ ...baseProps.composer, onSend }}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onSend).toHaveBeenCalledWith("hello");
  });

  it("reports the answer's regenerate and follow-up actions with the message id", async () => {
    const onRegenerate = vi.fn();
    const onSelectFollowUp = vi.fn();
    render(
      <ChatAssistant
        {...baseProps}
        onRegenerate={onRegenerate}
        onSelectFollowUp={onSelectFollowUp}
      />,
    );
    await userEvent.click(screen.getByText("What about Spain?"));
    expect(onSelectFollowUp).toHaveBeenCalledWith("m2", {
      id: "f1",
      text: "What about Spain?",
    });
    await userEvent.click(screen.getByRole("button", { name: /regenerate/i }));
    expect(onRegenerate).toHaveBeenCalledWith("m2");
  });

  it("selects a conversation and starts a new one", async () => {
    const onSelectConversation = vi.fn();
    const onNewConversation = vi.fn();
    render(
      <ChatAssistant
        {...baseProps}
        onSelectConversation={onSelectConversation}
        onNewConversation={onNewConversation}
      />,
    );
    await userEvent.click(screen.getByText("Resume tips"));
    expect(onSelectConversation).toHaveBeenCalledWith("c2");
    await userEvent.click(screen.getByRole("button", { name: /new chat/i }));
    expect(onNewConversation).toHaveBeenCalled();
  });
});
