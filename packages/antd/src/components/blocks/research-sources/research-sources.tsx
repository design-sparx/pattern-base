import { Flex } from "antd";

import type { ResearchSourcesProps } from "@patternbase/core";

import { Footprints } from "../../footprints/footprints";
import { References } from "../../references/references";
import { Verification } from "../../verification/verification";

export function ResearchSources({
  references,
  onSelectReference,
  onRemoveReference,
  claims,
  onRunVerification,
  onSelectClaim,
  footprints,
  onFootprintClick,
  onClearFootprints,
}: ResearchSourcesProps) {
  return (
    <Flex vertical gap="middle">
      <References
        title="References"
        references={references}
        onSelectReference={onSelectReference}
        onRemoveReference={onRemoveReference}
      />
      <Verification
        title="Verification"
        claims={claims}
        onRunVerification={onRunVerification}
        onSelectClaim={onSelectClaim}
      />
      <Footprints
        title="Search trail"
        entries={footprints}
        onEntryClick={onFootprintClick}
        onClear={onClearFootprints}
        showTimestamps={false}
        variant="compact"
      />
    </Flex>
  );
}
