import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ChatComposerProps } from "@patternbase/core";

import { ChatComposer } from "./chat-composer";

const baseProps: ChatComposerProps = {
  value: "",
  onChange: vi.fn(),
  onSend: vi.fn(),
  attachments: [
    { id: "a1", name: "notes.pdf", type: "application/pdf", size: 2048 },
  ],
  onAddFiles: vi.fn(),
  onRemoveFile: vi.fn(),
  modes: [
    { id: "fast", label: "Fast" },
    { id: "deep", label: "Deep" },
  ],
  selectedModeId: "fast",
  onModeChange: vi.fn(),
  models: [{ id: "m1", name: "Model One", provider: "Acme" }],
  selectedModelId: "m1",
  onSelectModel: vi.fn(),
  onEnhance: vi.fn(),
};

describe("ChatComposer", () => {
  it("renders its patterns", () => {
    render(<ChatComposer {...baseProps} value="Draft" />);
    expect(screen.getByPlaceholderText("Ask anything...")).toHaveValue("Draft");
    expect(screen.getByText("Deep")).toBeInTheDocument();
    expect(screen.getByText("notes.pdf")).toBeInTheDocument();
    expect(screen.getByText("Model One")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /enhance prompt/i }),
    ).toBeInTheDocument();
  });

  it("reports edits through onChange", async () => {
    const onChange = vi.fn();
    render(<ChatComposer {...baseProps} onChange={onChange} />);
    await userEvent.type(screen.getByPlaceholderText("Ask anything..."), "h");
    expect(onChange).toHaveBeenLastCalledWith("h");
  });

  it("sends the prompt through onSend", async () => {
    const onSend = vi.fn();
    render(<ChatComposer {...baseProps} value="hello" onSend={onSend} />);
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onSend).toHaveBeenCalledWith("hello");
  });

  it("reports mode changes and prompt enhancement requests", async () => {
    const onModeChange = vi.fn();
    const onEnhance = vi.fn();
    render(
      <ChatComposer
        {...baseProps}
        value="hello"
        onModeChange={onModeChange}
        onEnhance={onEnhance}
      />,
    );
    await userEvent.click(screen.getByText("Deep"));
    expect(onModeChange).toHaveBeenCalledWith("deep");
    await userEvent.click(
      screen.getByRole("button", { name: /enhance prompt/i }),
    );
    expect(onEnhance).toHaveBeenCalledWith("hello");
  });

  it("puts an applied enhancement into the prompt", async () => {
    const onChange = vi.fn();
    render(
      <ChatComposer
        {...baseProps}
        value="hello"
        enhancedPrompt="Hello, please greet me warmly"
        onChange={onChange}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(onChange).toHaveBeenCalledWith("Hello, please greet me warmly");
  });
});
