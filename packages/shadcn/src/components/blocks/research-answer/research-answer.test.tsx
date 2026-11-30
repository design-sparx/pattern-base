import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ResearchAnswerProps } from "@patternbase/core";

import { ResearchAnswer } from "./research-answer";

const baseProps: ResearchAnswerProps = {
  sources: [
    { id: "s1", title: "Coffee study", content: "Moderate intake is safe." },
  ],
  insights: [
    {
      id: "i1",
      text: "Moderate coffee intake is linked to lower risk.",
      sourceIds: ["s1"],
      type: "fact",
    },
  ],
  onSourceClick: vi.fn(),
  onRegenerate: vi.fn(),
  citations: [
    {
      id: "c1",
      source: "Journal of Nutrition",
      snippet: "Three cups a day showed no harm.",
    },
  ],
  caveat: "Most studies are observational.",
  followUps: [{ id: "f1", text: "What about decaf?" }],
  onSelectFollowUp: vi.fn(),
};

describe("ResearchAnswer", () => {
  it("renders the findings, the citations, the caveat and the follow-ups", () => {
    render(<ResearchAnswer {...baseProps} />);
    expect(
      screen.getByText("Moderate coffee intake is linked to lower risk."),
    ).toBeInTheDocument();
    expect(screen.getByText("Journal of Nutrition")).toBeInTheDocument();
    expect(
      screen.getByText("Most studies are observational."),
    ).toBeInTheDocument();
    expect(screen.getByText("What about decaf?")).toBeInTheDocument();
  });

  it("passes the chosen follow-up to onSelectFollowUp", async () => {
    const onSelectFollowUp = vi.fn();
    render(
      <ResearchAnswer {...baseProps} onSelectFollowUp={onSelectFollowUp} />,
    );
    await userEvent.click(screen.getByText("What about decaf?"));
    expect(onSelectFollowUp).toHaveBeenCalledWith(baseProps.followUps[0]);
  });

  it("regenerates the answer", async () => {
    const onRegenerate = vi.fn();
    render(<ResearchAnswer {...baseProps} onRegenerate={onRegenerate} />);
    await userEvent.click(screen.getByRole("button", { name: /regenerate/i }));
    expect(onRegenerate).toHaveBeenCalledTimes(1);
  });

  it("reports a click on a source by id", async () => {
    const onSourceClick = vi.fn();
    render(<ResearchAnswer {...baseProps} onSourceClick={onSourceClick} />);
    await userEvent.click(screen.getByText("Moderate intake is safe."));
    expect(onSourceClick).toHaveBeenCalledWith("s1");
  });
});
