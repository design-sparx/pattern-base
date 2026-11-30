import type {
  BranchItem,
  DraftItem,
  WritingDraftCompareProps,
} from "@patternbase/core";
import { useState } from "react";

import { demoVariations } from "@/data/demo-data";

// No dates: Draft Mode and Branches print them in the local time zone, so
// they would differ between the server and the browser and fail hydration.
const demoDraftItems: DraftItem[] = [
  {
    id: "draft-1",
    number: 1,
    label: "First pass",
    preview: "Rough outline with the main points.",
  },
  {
    id: "draft-2",
    number: 2,
    label: "Tighter intro",
    preview: "Shorter opening and a clearer hook.",
  },
  {
    id: "draft-3",
    number: 3,
    label: "Ready to review",
    preview: "Polished wording and a firm call to action.",
  },
];

const demoBranchItems: BranchItem[] = [
  {
    id: "main",
    label: "Main draft",
    preview: "The version you are writing",
    depth: 0,
  },
  {
    id: "shorter",
    parentId: "main",
    label: "Shorter cut",
    preview: "Trimmed for a one-minute read",
    depth: 1,
  },
  {
    id: "friendly",
    parentId: "main",
    label: "Friendlier voice",
    preview: "Warmer, more conversational wording",
    depth: 1,
  },
];

// Module-level so an id is never reused.
let nextBranchNumber = 1;

/**
 * Local state behind the writing draft compare preview in every UI library:
 * the same controlled props a real app would wire to its document history.
 */
export function useWritingDraftCompareDemo(): WritingDraftCompareProps {
  const [selectedVariationId, setSelectedVariationId] = useState<string>();
  const [activeDraftId, setActiveDraftId] = useState("draft-3");
  const [branches, setBranches] = useState<BranchItem[]>(demoBranchItems);
  const [activeBranchId, setActiveBranchId] = useState("main");

  return {
    variations: demoVariations,
    selectedVariationId,
    onSelectVariation: setSelectedVariationId,
    drafts: demoDraftItems,
    activeDraftId,
    onSelectDraft: setActiveDraftId,
    onRevertToDraft: setActiveDraftId,
    onBranchFromDraft: () => undefined,
    branches,
    activeBranchId,
    onSelectBranch: setActiveBranchId,
    onCreateBranch: (fromBranchId) => {
      const number = nextBranchNumber++;
      setBranches((current) => {
        const parent = current.find((branch) => branch.id === fromBranchId);
        return [
          ...current,
          {
            id: `branch-${String(number)}`,
            parentId: fromBranchId,
            label: `Branch ${String(number)}`,
            depth: (parent?.depth ?? 0) + 1,
          },
        ];
      });
    },
  };
}
