import { describeVariantParts } from "@/test/variant-parts";

import {
  PromptDetails,
  PromptDetailsCard,
  PromptDetailsInline,
} from "./prompt-details";

describeVariantParts(
  "PromptDetails",
  PromptDetails,
  { card: PromptDetailsCard, inline: PromptDetailsInline },
  {
    prompt: "Write a poem",
    details: [
      { id: "1", label: "Tone", value: "Warm", type: "badge" },
      {
        id: "2",
        label: "Source",
        value: "Docs",
        type: "link",
        url: "https://x.dev",
      },
      { id: "3", label: "Length", value: "Short" },
    ],
    model: "Model X",
    tokenCount: 42,
    timestamp: new Date("2026-01-02T12:00:00Z"),
  },
);
