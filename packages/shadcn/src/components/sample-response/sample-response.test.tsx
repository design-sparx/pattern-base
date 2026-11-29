import { describeVariantParts } from "@/test/variant-parts";

import {
  SampleResponse,
  SampleResponseCard,
  SampleResponseInline,
} from "./sample-response";

describeVariantParts(
  "SampleResponse",
  SampleResponse,
  { card: SampleResponseCard, inline: SampleResponseInline },
  {
    sample: "A short sample.",
    prompt: "Write a haiku",
    onGenerateSample: () => undefined,
    onRegenerateSample: () => undefined,
    onAcceptSample: () => undefined,
  },
);
