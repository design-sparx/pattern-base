import { describeVariantParts } from "@/test/variant-parts";

import { Expand, ExpandAccordion, ExpandButton, ExpandInline } from "./expand";

describeVariantParts(
  "Expand",
  Expand,
  {
    button: ExpandButton,
    accordion: ExpandAccordion,
    inline: ExpandInline,
  },
  {
    content: "Short",
    expandedContent: "Much longer content",
    title: "Details",
    onExpand: vi.fn(),
  },
);
