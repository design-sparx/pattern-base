import { Box, ScrollArea, Stack, Title } from "@mantine/core";
import { useElementSize } from "@mantine/hooks";

import type { AgentWorkspaceProps } from "@patternbase/core";

import { AgentMemoryPanel } from "../../blocks/agent-memory-panel/agent-memory-panel";
import { AgentPlanReview } from "../../blocks/agent-plan-review/agent-plan-review";
import { AgentRunProgress } from "../../blocks/agent-run-progress/agent-run-progress";

/** Container width from which the three blocks sit side by side. */
const WIDE_FROM = 960;

export function AgentWorkspace({
  taskTitle,
  planReview,
  runProgress,
  memoryPanel,
}: AgentWorkspaceProps) {
  const { ref, width } = useElementSize<HTMLDivElement>();
  const wide = width >= WIDE_FROM;

  return (
    <Box ref={ref} h="100%" w="100%" style={{ minHeight: 0 }}>
      <ScrollArea h="100%">
        <Stack maw={1152} mx="auto" p="md" gap="md">
          <Title order={2} size="h4">
            {taskTitle}
          </Title>
          <Box
            style={{
              display: "grid",
              gap: "var(--mantine-spacing-lg)",
              alignItems: "start",
              gridTemplateColumns: wide
                ? "minmax(0, 1fr) minmax(0, 1fr) 20rem"
                : "minmax(0, 1fr)",
            }}
          >
            <AgentPlanReview {...planReview} />
            <AgentRunProgress {...runProgress} />
            <AgentMemoryPanel {...memoryPanel} />
          </Box>
        </Stack>
      </ScrollArea>
    </Box>
  );
}
