import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { describeVariantParts } from "@/test/variant-parts";

import { Consent, ConsentBanner, ConsentInline, ConsentModal } from "./consent";

const items = [
  { id: "terms", label: "Terms", required: true, defaultChecked: true },
  { id: "news", label: "Newsletter", defaultChecked: true },
];

describeVariantParts(
  "Consent",
  Consent,
  {
    modal: ConsentModal,
    inline: ConsentInline,
    banner: ConsentBanner,
  },
  { items, onAccept: vi.fn(), onDecline: vi.fn(), title: "Your data" },
  { portal: true },
);

describe("Consent parts", () => {
  it("each part keeps its own state when used alone", async () => {
    const onAccept = vi.fn();
    render(<ConsentInline items={items} onAccept={onAccept} />);
    await userEvent.click(
      screen.getByRole("checkbox", { name: /newsletter/i }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Accept" }));
    expect(onAccept).toHaveBeenCalledWith(["terms"]);
  });
});
