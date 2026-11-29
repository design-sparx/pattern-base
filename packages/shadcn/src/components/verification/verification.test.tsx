import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { VerificationClaim } from "@patternbase/core";

import { Verification } from "./verification";

const claims: VerificationClaim[] = [
  {
    id: "1",
    text: "Water boils at 100C",
    confidence: 0.95,
    status: "verified",
    source: "Textbook",
    url: "https://example.com/water",
  },
  { id: "2", text: "The moon is cheese", confidence: 0.1, status: "disputed" },
  {
    id: "3",
    text: "It may rain",
    confidence: 0.5,
    status: "uncertain",
    source: "Forecast",
  },
  { id: "4", text: "No status here", confidence: 0.3 },
];

describe("Verification", () => {
  it("renders the default title, claims, statuses and confidence", () => {
    render(<Verification claims={claims} />);
    expect(screen.getByText("Verification")).toBeInTheDocument();
    expect(screen.getByText("Water boils at 100C")).toBeInTheDocument();
    expect(screen.getByText("verified")).toBeInTheDocument();
    expect(screen.getByText("disputed")).toBeInTheDocument();
    expect(screen.getByText("uncertain")).toBeInTheDocument();
    expect(screen.getByText("unknown")).toBeInTheDocument();
    expect(screen.getByText("95%")).toBeInTheDocument();
    expect(screen.getByText("10%")).toBeInTheDocument();
  });

  it("renders a custom title and no claims for an empty list", () => {
    render(<Verification claims={[]} title="Fact check" />);
    expect(screen.getByText("Fact check")).toBeInTheDocument();
    expect(screen.queryByText(/Confidence/)).not.toBeInTheDocument();
  });

  it("renders a source link and plain-text sources", () => {
    render(<Verification claims={claims} />);
    expect(screen.getByRole("link", { name: "Textbook" })).toHaveAttribute(
      "href",
      "https://example.com/water",
    );
    expect(screen.getByText("Forecast")).toBeInTheDocument();
  });

  it("falls back to 'Source' as the link label", () => {
    render(
      <Verification
        claims={[{ id: "x", text: "T", confidence: 1, url: "https://e.com" }]}
      />,
    );
    expect(screen.getByRole("link", { name: "Source" })).toBeInTheDocument();
  });

  it("hides sources when showSources is false", () => {
    render(<Verification claims={claims} showSources={false} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByText("Forecast")).not.toBeInTheDocument();
  });

  it("offers Run Verification only with a handler and fires it", async () => {
    const onRunVerification = vi.fn();
    const { rerender } = render(<Verification claims={claims} />);
    expect(
      screen.queryByRole("button", { name: "Run Verification" }),
    ).not.toBeInTheDocument();
    rerender(
      <Verification claims={claims} onRunVerification={onRunVerification} />,
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Run Verification" }),
    );
    expect(onRunVerification).toHaveBeenCalledTimes(1);
  });

  it("calls onSelectClaim with the claim id", async () => {
    const onSelectClaim = vi.fn();
    render(<Verification claims={claims} onSelectClaim={onSelectClaim} />);
    await userEvent.click(screen.getByText("The moon is cheese"));
    expect(onSelectClaim).toHaveBeenCalledWith("2");
  });

  it.each(["list", "inline"] as const)(
    "renders claims in the %s variant",
    (variant) => {
      render(<Verification claims={claims} variant={variant} />);
      expect(screen.getByText("It may rain")).toBeInTheDocument();
    },
  );
});
