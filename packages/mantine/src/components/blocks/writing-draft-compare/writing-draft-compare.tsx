import { Stack } from "@mantine/core";

import type { WritingDraftCompareProps } from "@patternbase/core";

import { Branches } from "../../branches/branches";
import { DraftMode } from "../../draft-mode/draft-mode";
import { Variations } from "../../variations/variations";

export function WritingDraftCompare({
  variations,
  selectedVariationId,
  onSelectVariation,
  drafts,
  activeDraftId,
  onSelectDraft,
  onRevertToDraft,
  onBranchFromDraft,
  branches,
  activeBranchId,
  onSelectBranch,
  onCreateBranch,
}: WritingDraftCompareProps) {
  return (
    <Stack gap="md">
      <Variations
        variations={variations}
        selectedId={selectedVariationId}
        onSelect={onSelectVariation}
      />
      <DraftMode
        title="Draft history"
        drafts={drafts}
        activeDraftId={activeDraftId}
        onSelectDraft={onSelectDraft}
        onRevertToDraft={onRevertToDraft}
        onBranchFromDraft={onBranchFromDraft}
      />
      <Branches
        title="Branches"
        variant="tree"
        branches={branches}
        activeBranchId={activeBranchId}
        onSelectBranch={onSelectBranch}
        onCreateBranch={onCreateBranch}
      />
    </Stack>
  );
}
