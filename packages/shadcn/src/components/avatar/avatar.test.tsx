import { render, screen } from "@testing-library/react";

import { describeVariantParts } from "@/test/variant-parts";

import { Avatar, AvatarCard, AvatarCompact, AvatarInline } from "./avatar";

describe("Avatar", () => {
  it("renders name and persona", () => {
    render(<Avatar name="Ada Lovelace" persona="Analyst" />);
    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
    expect(screen.getByText("Analyst")).toBeInTheDocument();
  });
});

describeVariantParts(
  "Avatar",
  Avatar,
  {
    inline: AvatarInline,
    compact: AvatarCompact,
    card: AvatarCard,
  },
  {
    name: "Ada Lovelace",
    persona: "Analyst",
    imageUrl: "https://example.com/ada.png",
    badgeLabel: "Pro",
    status: "idle",
    size: "large",
    onSelect: () => undefined,
  },
);
