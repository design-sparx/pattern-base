import { describeVariantParts } from "@/test/variant-parts";

import { DraftMode, DraftModeList, DraftModeTimeline } from "./draft-mode";

describeVariantParts(
  "DraftMode",
  DraftMode,
  { list: DraftModeList, timeline: DraftModeTimeline },
  {
    drafts: [
      {
        id: "d1",
        number: 1,
        label: "First",
        preview: "Hello",
        createdAt: new Date("2026-01-02T03:04:05Z"),
      },
      { id: "d2", number: 2 },
    ],
    activeDraftId: "d2",
    onSelectDraft: () => undefined,
    onRevertToDraft: () => undefined,
    onBranchFromDraft: () => undefined,
  },
);
