import { Flex } from "antd";

import type { AgentRunProgressProps } from "@patternbase/core";

import { Controls } from "../../controls/controls";
import { Footprints } from "../../footprints/footprints";
import { StreamOfThought } from "../../stream-of-thought/stream-of-thought";
import { Verification } from "../../verification/verification";

export function AgentRunProgress({
  steps,
  isStreaming = false,
  claims,
  onRunVerification,
  onSelectClaim,
  controls,
  onToggleControl,
  entries,
  onEntryClick,
  onClearEntries,
}: AgentRunProgressProps) {
  return (
    <Flex vertical gap="middle">
      <StreamOfThought steps={steps} isStreaming={isStreaming} />
      <Verification
        claims={claims}
        onRunVerification={onRunVerification}
        onSelectClaim={onSelectClaim}
      />
      <Controls
        title="Permissions"
        controls={controls}
        onToggleControl={onToggleControl}
      />
      <Footprints
        title="Actions taken"
        entries={entries}
        onEntryClick={onEntryClick}
        onClear={onClearEntries}
        showTimestamps={false}
      />
    </Flex>
  );
}
