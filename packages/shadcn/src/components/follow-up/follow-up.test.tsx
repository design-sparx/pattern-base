import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { FollowUpItem } from "@patternbase/core";

import { FollowUp } from "./follow-up";

const items: FollowUpItem[] = [
  { id: "1", text: "Tell me more", icon: <span data-testid="icon-1" /> },
  { id: "2", text: "Give an example" },
  { id: "3", text: "Summarise" },
];

describe("FollowUp", () => {
  it("renders the title", () => {
    render(<FollowUp followUps={items} onSelect={vi.fn()} title="Next" />);
    expect(screen.getByText("Next")).toBeInTheDocument();
  });

  it.each(["chip", "list", "button"] as const)(
    "renders and selects items in %s variant",
    async (variant) => {
      const onSelect = vi.fn();
      render(
        <FollowUp followUps={items} onSelect={onSelect} variant={variant} />,
      );
      if (variant !== "chip") {
        expect(screen.getByTestId("icon-1")).toBeInTheDocument();
      }
      await userEvent.click(
        screen.getByRole("button", { name: /Give an example/ }),
      );
      expect(onSelect).toHaveBeenCalledWith(items[1]);
    },
  );

  it("defaults to the chip variant, selectable with the keyboard", async () => {
    const onSelect = vi.fn();
    render(<FollowUp followUps={items} onSelect={onSelect} />);
    screen.getByRole("button", { name: /Summarise/ }).focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onSelect).toHaveBeenCalledTimes(2);
    expect(onSelect).toHaveBeenCalledWith(items[2]);
  });

  it.each(["chip", "list", "button"] as const)(
    "limits to maxVisible in %s variant",
    (variant) => {
      render(
        <FollowUp
          followUps={items}
          onSelect={vi.fn()}
          variant={variant}
          maxVisible={2}
        />,
      );
      expect(screen.getAllByRole("button")).toHaveLength(2);
      expect(screen.queryByText("Summarise")).not.toBeInTheDocument();
    },
  );

  it("renders no items for an empty list", () => {
    render(<FollowUp followUps={[]} onSelect={vi.fn()} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
