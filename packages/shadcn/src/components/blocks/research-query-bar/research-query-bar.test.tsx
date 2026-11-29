import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";

import type { ResearchQueryBarProps } from "@patternbase/core";

import { ResearchQueryBar } from "./research-query-bar";

const baseProps: ResearchQueryBarProps = {
  onSubmit: vi.fn(),
  filterGroups: [
    {
      id: "type",
      label: "Source type",
      type: "checkbox",
      options: [{ id: "papers", label: "Papers", value: "papers" }],
    },
  ],
  filterValues: {},
  onChangeFilter: vi.fn(),
  onClearFilters: vi.fn(),
  connectors: [
    { id: "drive", name: "Team drive", status: "disconnected" },
    { id: "wiki", name: "Wiki", status: "connected" },
  ],
  onConnect: vi.fn(),
  onDisconnect: vi.fn(),
  modes: [
    { id: "quick", label: "Quick" },
    { id: "deep", label: "Deep" },
  ],
  selectedModeId: "quick",
  onModeChange: vi.fn(),
};

describe("ResearchQueryBar", () => {
  it("renders the question field, the filters, the connectors and the modes", () => {
    render(<ResearchQueryBar {...baseProps} placeholder="Ask a question" />);
    expect(screen.getByPlaceholderText("Ask a question")).toBeInTheDocument();
    expect(screen.getByText("Source type")).toBeInTheDocument();
    expect(screen.getByText("Team drive")).toBeInTheDocument();
    expect(screen.getByText("Deep")).toBeInTheDocument();
  });

  it("submits the question the user types", async () => {
    const onSubmit = vi.fn();
    render(
      <ResearchQueryBar
        {...baseProps}
        placeholder="Ask a question"
        onSubmit={onSubmit}
      />,
    );
    await userEvent.type(
      screen.getByPlaceholderText("Ask a question"),
      "Is coffee healthy?",
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).toHaveBeenCalledWith("Is coffee healthy?");
  });

  it("reports a filter change with the group id and the new value", async () => {
    const onChangeFilter = vi.fn();
    render(<ResearchQueryBar {...baseProps} onChangeFilter={onChangeFilter} />);
    await userEvent.click(screen.getByRole("checkbox", { name: "Papers" }));
    expect(onChangeFilter).toHaveBeenCalledWith("type", ["papers"]);
  });

  it("connects and disconnects a source by id", async () => {
    const onConnect = vi.fn();
    const onDisconnect = vi.fn();
    render(
      <ResearchQueryBar
        {...baseProps}
        onConnect={onConnect}
        onDisconnect={onDisconnect}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Connect" }));
    expect(onConnect).toHaveBeenCalledWith("drive");
    await userEvent.click(screen.getByRole("button", { name: "Disconnect" }));
    expect(onDisconnect).toHaveBeenCalledWith("wiki");
  });

  it("switches the mode by id", async () => {
    const onModeChange = vi.fn();
    render(<ResearchQueryBar {...baseProps} onModeChange={onModeChange} />);
    await userEvent.click(screen.getByText("Deep"));
    expect(onModeChange).toHaveBeenCalledWith("deep");
  });

  it("keeps the submitted question in the field while the answer shows", async () => {
    function Controlled() {
      const [query, setQuery] = useState("");
      return (
        <ResearchQueryBar
          {...baseProps}
          placeholder="Ask a question"
          query={query}
          onQueryChange={setQuery}
        />
      );
    }
    render(<Controlled />);
    const field = screen.getByPlaceholderText("Ask a question");
    await userEvent.type(field, "Is coffee healthy?");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(field).toHaveValue("Is coffee healthy?");
  });
});
