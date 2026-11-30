import { Flex, Typography } from "antd";

import type { ChatResponseProps } from "@patternbase/core";

import { Caveat } from "../../caveat/caveat";
import { CitationsList } from "../../citation/citation";
import { FollowUp } from "../../follow-up/follow-up";
import { Regenerate } from "../../regenerate/regenerate";
import { StreamOfThought } from "../../stream-of-thought/stream-of-thought";

export function ChatResponse({
  content,
  steps,
  isStreaming = false,
  citations,
  onRegenerate,
  isRegenerating = false,
  caveat,
  followUps,
  onSelectFollowUp,
}: ChatResponseProps) {
  return (
    <Flex vertical gap="middle">
      <StreamOfThought steps={steps} isStreaming={isStreaming} />
      <Typography.Paragraph style={{ whiteSpace: "pre-wrap", marginBottom: 0 }}>
        {content}
      </Typography.Paragraph>
      <CitationsList citations={citations} />
      {caveat ? <Caveat message={caveat} variant="inline" /> : null}
      <div>
        <Regenerate
          onRegenerate={onRegenerate}
          isRegenerating={isRegenerating}
        />
      </div>
      <FollowUp followUps={followUps} onSelect={onSelectFollowUp} />
    </Flex>
  );
}
