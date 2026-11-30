import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ResearchAssistantProps } from "@patternbase/core";

import { ResearchAssistant } from "./research-assistant";

const baseProps: ResearchAssistantProps = {
  queryBar: {
    placeholder: "Ask a question",
    onSubmit: vi.fn(),
    filterGroups: [],
    filterValues: {},
    onChangeFilter: vi.fn(),
    connectors: [{ id: "wiki", name: "Wiki", status: "connected" }],
    onConnect: vi.fn(),
    onDisconnect: vi.fn(),
    modes: [
      { id: "quick", label: "Quick" },
      { id: "deep", label: "Deep" },
    ],
    selectedModeId: "quick",
    onModeChange: vi.fn(),
  },
  answer: {
    sources: [{ id: "s1", title: "Coffee study", content: "Safe." }],
    insights: [{ id: "i1", text: "Coffee is mostly safe.", sourceIds: ["s1"] }],
    citations: [{ id: "c1", source: "Journal", snippet: "No harm found." }],
    caveat: "Observational data.",
    followUps: [{ id: "f1", text: "What about decaf?" }],
    onSelectFollowUp: vi.fn(),
  },
  sources: {
    references: [{ id: "r1", title: "Coffee review" }],
    claims: [{ id: "k1", text: "Three cups is safe.", confidence: 0.8 }],
    footprints: [
      { id: "e1", action: "Searched journals", timestamp: new Date(0) },
    ],
  },
};

describe("ResearchAssistant", () => {
  it("renders the query bar, the answer and the sources", () => {
    render(<ResearchAssistant {...baseProps} />);
    expect(screen.getByPlaceholderText("Ask a question")).toBeInTheDocument();
    expect(screen.getByText("Coffee is mostly safe.")).toBeInTheDocument();
    expect(screen.getByText("Coffee review")).toBeInTheDocument();
  });

  it("routes each block's callbacks to the props of that block", async () => {
    const onModeChange = vi.fn();
    const onSelectFollowUp = vi.fn();
    const onSelectReference = vi.fn();
    render(
      <ResearchAssistant
        queryBar={{ ...baseProps.queryBar, onModeChange }}
        answer={{ ...baseProps.answer, onSelectFollowUp }}
        sources={{ ...baseProps.sources, onSelectReference }}
      />,
    );
    await userEvent.click(screen.getByText("Deep"));
    expect(onModeChange).toHaveBeenCalledWith("deep");
    await userEvent.click(screen.getByText("What about decaf?"));
    expect(onSelectFollowUp).toHaveBeenCalledWith(
      baseProps.answer.followUps[0],
    );
    await userEvent.click(screen.getByText("Coffee review"));
    expect(onSelectReference).toHaveBeenCalledWith("r1");
  });
});
