import { describeVariantParts } from "@/test/variant-parts";

import {
  Footprints,
  FootprintsCompact,
  FootprintsList,
  FootprintsTimeline,
} from "./footprints";

const entries = [
  {
    id: "1",
    action: "Generated summary",
    timestamp: new Date("2026-01-02T03:04:05Z"),
    model: "gpt-4",
    inputPreview: "Summarize this",
    outputPreview: "A summary",
    metadata: { tokens: 12 },
  },
  {
    id: "2",
    action: "Translated",
    timestamp: new Date("2026-01-02T04:04:05Z"),
  },
];

describeVariantParts(
  "Footprints",
  Footprints,
  {
    timeline: FootprintsTimeline,
    list: FootprintsList,
    compact: FootprintsCompact,
  },
  {
    entries,
    onEntryClick: () => undefined,
    onClear: () => undefined,
    maxVisible: 5,
  },
);
