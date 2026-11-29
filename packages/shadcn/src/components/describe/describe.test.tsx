import { describeVariantParts } from "@/test/variant-parts";

import { Describe, DescribeInline, DescribePanel } from "./describe";

describeVariantParts(
  "Describe",
  Describe,
  {
    panel: DescribePanel,
    inline: DescribeInline,
  },
  {
    output: "A cat on a sofa",
    inferredPrompt: "cat sofa",
    model: "model-1",
    seed: "42",
    details: [
      { id: "a", label: "Style", value: "photo", type: "badge" },
      { id: "b", label: "Size", value: "1:1", type: "code" },
    ],
    onCopy: vi.fn(),
    onReuse: vi.fn(),
  },
);
