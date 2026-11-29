import { Flex } from "antd";

import type { ResearchAnswerProps } from "@patternbase/core";

import { Caveat } from "../../caveat/caveat";
import { CitationsList } from "../../citation/citation";
import { FollowUp } from "../../follow-up/follow-up";
import { Synthesis } from "../../synthesis/synthesis";

export function ResearchAnswer({
  sources,
  insights,
  onSourceClick,
  onRegenerate,
  isProcessing = false,
  citations,
  caveat,
  followUps,
  onSelectFollowUp,
}: ResearchAnswerProps) {
  return (
    <Flex vertical gap="middle">
      <Synthesis
        title="Answer"
        sources={sources}
        insights={insights}
        onSourceClick={onSourceClick}
        onRegenerate={onRegenerate}
        isProcessing={isProcessing}
      />
      <CitationsList title="Citations" citations={citations} />
      <Caveat message={caveat} severity="warning" title="Keep in mind" />
      <FollowUp
        title="Go further"
        followUps={followUps}
        onSelect={onSelectFollowUp}
      />
    </Flex>
  );
}
