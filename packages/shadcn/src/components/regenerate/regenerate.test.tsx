import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { describeVariantParts } from "@/test/variant-parts";

import {
  Regenerate,
  RegenerateButton,
  RegenerateDropdown,
  RegenerateIcon,
} from "./regenerate";

describeVariantParts(
  "Regenerate",
  Regenerate,
  {
    button: RegenerateButton,
    icon: RegenerateIcon,
    dropdown: RegenerateDropdown,
  },
  {
    onRegenerate: vi.fn(),
    options: [{ label: "Shorter", onSelect: vi.fn() }],
  },
);

describe("Regenerate", () => {
  it("renders and triggers the action", async () => {
    const onRegenerate = vi.fn();
    render(<Regenerate onRegenerate={onRegenerate} variant="button" />);
    const button = screen.getByRole("button", { name: /regenerate/i });
    expect(button).toBeInTheDocument();
    await userEvent.click(button);
    expect(onRegenerate).toHaveBeenCalled();
  });
});
