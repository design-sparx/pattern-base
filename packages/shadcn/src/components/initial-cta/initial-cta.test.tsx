import { describeVariantParts } from "@/test/variant-parts";

import {
  InitialCta,
  InitialCtaCards,
  InitialCtaCentered,
  InitialCtaMinimal,
} from "./initial-cta";

describeVariantParts(
  "InitialCta",
  InitialCta,
  {
    centered: InitialCtaCentered,
    cards: InitialCtaCards,
    minimal: InitialCtaMinimal,
  },
  {
    title: "Start here",
    subtitle: "Pick something",
    actions: [
      { id: "a", label: "Write", icon: "W", description: "Draft text" },
      { id: "b", label: "Code" },
    ],
    onAction: () => undefined,
  },
);
