import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { MadlibsVariable } from "@patternbase/core";

import { Madlibs } from "./madlibs";

const variables: MadlibsVariable[] = [
  { id: "name", label: "Name", required: true },
  { id: "tone", label: "Tone", defaultValue: "kind" },
];

const template = "Write to {{name}} in a {{tone}} tone";

describe("Madlibs", () => {
  it("renders title, description and field labels", () => {
    render(
      <Madlibs
        template={template}
        variables={variables}
        onChange={vi.fn()}
        onSubmit={vi.fn()}
        title="Compose"
        description="Fill the blanks"
      />,
    );
    expect(screen.getByText("Compose")).toBeInTheDocument();
    expect(screen.getByText("Fill the blanks")).toBeInTheDocument();
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Tone")).toBeInTheDocument();
  });

  it("uses a default placeholder derived from the label", () => {
    render(
      <Madlibs
        template={template}
        variables={[
          ...variables,
          { id: "x", label: "Topic", placeholder: "Pick" },
        ]}
        onChange={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.getByPlaceholderText("Enter name...")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Pick")).toBeInTheDocument();
  });

  it("shows the [Label] placeholder in the preview for an empty field", () => {
    render(
      <Madlibs
        template={template}
        variables={variables}
        onChange={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(
      screen.getByText(/Write to \[Name\] in a kind tone/),
    ).toBeInTheDocument();
  });

  it("applies default values to the preview", () => {
    render(
      <Madlibs
        template={template}
        variables={variables}
        onChange={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.getByText(/in a kind tone/)).toBeInTheDocument();
  });

  it("updates the preview and calls onChange while typing", async () => {
    const onChange = vi.fn();
    render(
      <Madlibs
        template={template}
        variables={variables}
        onChange={onChange}
        onSubmit={vi.fn()}
      />,
    );
    await userEvent.type(screen.getByPlaceholderText("Enter name..."), "Ann");
    expect(onChange).toHaveBeenLastCalledWith("name", "Ann");
    expect(screen.getByText("Write to Ann in a kind tone")).toBeInTheDocument();
  });

  it("hides the preview when showPreview is false", () => {
    render(
      <Madlibs
        template={template}
        variables={variables}
        onChange={vi.fn()}
        onSubmit={vi.fn()}
        showPreview={false}
      />,
    );
    expect(screen.queryByText(/in a kind tone/)).not.toBeInTheDocument();
  });

  it("disables Submit until required fields are filled, then submits values", async () => {
    const onSubmit = vi.fn();
    render(
      <Madlibs
        template={template}
        variables={variables}
        onChange={vi.fn()}
        onSubmit={onSubmit}
      />,
    );
    const submit = screen.getByRole("button", { name: "Submit" });
    expect(submit).toBeDisabled();
    await userEvent.type(screen.getByPlaceholderText("Enter name..."), "Ann");
    expect(submit).toBeEnabled();
    await userEvent.click(submit);
    expect(onSubmit).toHaveBeenCalledWith({ name: "Ann", tone: "kind" });
  });

  it("treats whitespace-only required values as empty", async () => {
    render(
      <Madlibs
        template={template}
        variables={variables}
        onChange={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    await userEvent.type(screen.getByPlaceholderText("Enter name..."), "  ");
    expect(screen.getByRole("button", { name: "Submit" })).toBeDisabled();
  });

  it("disables Submit while generating", () => {
    render(
      <Madlibs
        template={template}
        variables={variables}
        values={{ name: "Ann" }}
        onChange={vi.fn()}
        onSubmit={vi.fn()}
        isGenerating
      />,
    );
    expect(screen.getByRole("button", { name: "Submit" })).toBeDisabled();
  });

  it("renders controlled values", () => {
    render(
      <Madlibs
        template={template}
        variables={variables}
        values={{ name: "Bob", tone: "dry" }}
        onChange={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.getByDisplayValue("Bob")).toBeInTheDocument();
    expect(screen.getByText("Write to Bob in a dry tone")).toBeInTheDocument();
  });

  it("renders number and textarea inputs", async () => {
    const onChange = vi.fn();
    render(
      <Madlibs
        template="{{n}} {{t}}"
        variables={[
          { id: "n", label: "Count", type: "number" },
          { id: "t", label: "Notes", type: "textarea" },
        ]}
        onChange={onChange}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.getByRole("spinbutton")).toBeInTheDocument();
    await userEvent.type(screen.getByRole("spinbutton"), "7");
    await userEvent.type(screen.getByPlaceholderText("Enter notes..."), "hi");
    expect(onChange).toHaveBeenCalledWith("n", "7");
    expect(onChange).toHaveBeenLastCalledWith("t", "hi");
  });

  it("selects an option for select variables", async () => {
    const onChange = vi.fn();
    render(
      <Madlibs
        template="{{color}}"
        variables={[
          {
            id: "color",
            label: "Color",
            type: "select",
            options: [
              { label: "Red", value: "red" },
              { label: "Blue", value: "blue" },
            ],
          },
        ]}
        onChange={onChange}
        onSubmit={vi.fn()}
      />,
    );
    await userEvent.click(screen.getByRole("combobox", { name: "Color" }));
    await userEvent.click(await screen.findByRole("option", { name: "Blue" }));
    expect(onChange).toHaveBeenCalledWith("color", "blue");
  });
});
