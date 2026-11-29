import { describeVariantParts } from "@/test/variant-parts";

import {
  Disclosure,
  DisclosureBadge,
  DisclosureBanner,
  DisclosureInline,
} from "./disclosure";

describeVariantParts(
  "Disclosure",
  Disclosure,
  {
    badge: DisclosureBadge,
    banner: DisclosureBanner,
    inline: DisclosureInline,
  },
  {
    type: "ai-generated",
    model: "Model X",
    timestamp: new Date("2026-01-02T12:00:00Z"),
  },
);
