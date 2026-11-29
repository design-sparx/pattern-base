import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { TemplateItem } from "@patternbase/core";

import { Templates } from "./templates";

const templates: TemplateItem[] = [
  {
    id: "1",
    name: "Blog post",
    description: "Write an article",
    category: "Writing",
    template: "a",
  },
  {
    id: "2",
    name: "Bug report",
    description: "Describe a defect",
    category: "Support",
    template: "b",
  },
  { id: "3", name: "Haiku", template: "c", icon: <b data-testid="icon" /> },
];

describe("Templates", () => {
  it("renders names, descriptions, categories and icons", () => {
    render(<Templates templates={templates} onSelect={vi.fn()} />);
    expect(screen.getByText("Blog post")).toBeInTheDocument();
    expect(screen.getByText("Write an article")).toBeInTheDocument();
    expect(screen.getByText("Writing")).toBeInTheDocument();
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("renders nothing visible for an empty list", () => {
    render(<Templates templates={[]} onSelect={vi.fn()} />);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it.each(["grid", "list"] as const)(
    "renders every template in the %s layout",
    (layout) => {
      render(
        <Templates templates={templates} onSelect={vi.fn()} layout={layout} />,
      );
      expect(screen.getByText("Blog post")).toBeInTheDocument();
      expect(screen.getByText("Haiku")).toBeInTheDocument();
    },
  );

  it("calls onSelect with the clicked template", async () => {
    const onSelect = vi.fn();
    render(<Templates templates={templates} onSelect={onSelect} />);
    await userEvent.click(screen.getByText("Bug report"));
    expect(onSelect).toHaveBeenCalledWith(templates[1]);
  });

  it("has no search box unless searchable", () => {
    render(<Templates templates={templates} onSelect={vi.fn()} />);
    expect(
      screen.queryByPlaceholderText("Search templates..."),
    ).not.toBeInTheDocument();
  });

  it("filters by name and description when searchable", async () => {
    render(<Templates templates={templates} onSelect={vi.fn()} searchable />);
    const input = screen.getByPlaceholderText("Search templates...");
    await userEvent.type(input, "BLOG");
    expect(screen.getByText("Blog post")).toBeInTheDocument();
    expect(screen.queryByText("Bug report")).not.toBeInTheDocument();

    await userEvent.clear(input);
    await userEvent.type(input, "defect");
    expect(screen.getByText("Bug report")).toBeInTheDocument();
    expect(screen.queryByText("Blog post")).not.toBeInTheDocument();
  });

  it("shows no templates when the search matches nothing", async () => {
    render(<Templates templates={templates} onSelect={vi.fn()} searchable />);
    await userEvent.type(
      screen.getByPlaceholderText("Search templates..."),
      "zzz",
    );
    expect(screen.queryByText("Blog post")).not.toBeInTheDocument();
    expect(screen.queryByText("Haiku")).not.toBeInTheDocument();
  });

  it("groups templates under category headings, with Other as fallback", () => {
    render(
      <Templates templates={templates} onSelect={vi.fn()} groupByCategory />,
    );
    // Category names appear as group headings (and as card badges for categorised items).
    expect(screen.getAllByText("Writing").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Support").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Other")).toBeInTheDocument();
  });

  it("does not render group headings when groupByCategory is off", () => {
    render(<Templates templates={templates} onSelect={vi.fn()} />);
    expect(screen.queryByText("Other")).not.toBeInTheDocument();
  });
});
