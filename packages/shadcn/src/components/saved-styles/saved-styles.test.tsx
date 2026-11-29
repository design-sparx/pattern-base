import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { SavedStyleItem } from "@patternbase/core";

import { SavedStyles } from "./saved-styles";

const styles: SavedStyleItem[] = [
  {
    id: "1",
    name: "Warm",
    description: "Friendly look",
    values: {},
    isDefault: true,
  },
  { id: "2", name: "Bold", values: {} },
  { id: "3", name: "Calm", values: {} },
];

describe("SavedStyles", () => {
  it("renders the optional title and all styles", () => {
    render(
      <SavedStyles
        styles={styles}
        title="My styles"
        onSelectStyle={vi.fn()}
        onSaveStyle={vi.fn()}
      />,
    );
    expect(screen.getByText("My styles")).toBeInTheDocument();
    expect(screen.getByText("Warm")).toBeInTheDocument();
    expect(screen.getByText("Bold")).toBeInTheDocument();
    expect(screen.getByText("Default")).toBeInTheDocument();
  });

  it("limits visible styles to maxVisible", () => {
    render(
      <SavedStyles
        styles={styles}
        maxVisible={2}
        onSelectStyle={vi.fn()}
        onSaveStyle={vi.fn()}
      />,
    );
    expect(screen.getByText("Bold")).toBeInTheDocument();
    expect(screen.queryByText("Calm")).not.toBeInTheDocument();
  });

  it.each(["list", "cards"] as const)(
    "marks the active style in the %s variant",
    (variant) => {
      render(
        <SavedStyles
          styles={styles}
          selectedStyleId="2"
          variant={variant}
          onSelectStyle={vi.fn()}
          onSaveStyle={vi.fn()}
        />,
      );
      expect(screen.getAllByText("Active")).toHaveLength(1);
    },
  );

  it.each(["list", "cards"] as const)(
    "selects a style in the %s variant",
    async (variant) => {
      const onSelectStyle = vi.fn();
      render(
        <SavedStyles
          styles={styles}
          variant={variant}
          onSelectStyle={onSelectStyle}
          onSaveStyle={vi.fn()}
        />,
      );
      await userEvent.click(screen.getByText("Bold"));
      expect(onSelectStyle).toHaveBeenCalledWith("2");
    },
  );

  it("shows card descriptions in the cards variant", () => {
    render(
      <SavedStyles
        styles={styles}
        variant="cards"
        onSelectStyle={vi.fn()}
        onSaveStyle={vi.fn()}
      />,
    );
    expect(screen.getByText("Friendly look")).toBeInTheDocument();
  });

  it("disables Save until a name is typed", async () => {
    render(
      <SavedStyles styles={[]} onSelectStyle={vi.fn()} onSaveStyle={vi.fn()} />,
    );
    const save = screen.getByRole("button", { name: "Save" });
    expect(save).toBeDisabled();
    await userEvent.type(screen.getByPlaceholderText("Style name..."), "   ");
    expect(save).toBeDisabled();
    await userEvent.type(screen.getByPlaceholderText("Style name..."), "x");
    expect(save).toBeEnabled();
  });

  it("saves a trimmed name and clears the input", async () => {
    const onSaveStyle = vi.fn();
    render(
      <SavedStyles
        styles={[]}
        onSelectStyle={vi.fn()}
        onSaveStyle={onSaveStyle}
      />,
    );
    const input = screen.getByPlaceholderText("Style name...");
    await userEvent.type(input, "  Fresh  ");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSaveStyle).toHaveBeenCalledWith("Fresh");
    expect(input).toHaveValue("");
  });

  it("offers no delete buttons without onDeleteStyle", () => {
    render(
      <SavedStyles
        styles={styles}
        onSelectStyle={vi.fn()}
        onSaveStyle={vi.fn()}
      />,
    );
    expect(
      screen.queryByRole("button", { name: /^Delete/ }),
    ).not.toBeInTheDocument();
  });

  it.each(["list", "cards"] as const)(
    "deletes without selecting in the %s variant",
    async (variant) => {
      const onSelectStyle = vi.fn();
      const onDeleteStyle = vi.fn();
      render(
        <SavedStyles
          styles={styles}
          variant={variant}
          onSelectStyle={onSelectStyle}
          onSaveStyle={vi.fn()}
          onDeleteStyle={onDeleteStyle}
        />,
      );
      await userEvent.click(
        screen.getByRole("button", { name: "Delete Bold" }),
      );
      expect(onDeleteStyle).toHaveBeenCalledWith("2");
      expect(onSelectStyle).not.toHaveBeenCalled();
    },
  );
});
