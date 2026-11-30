import { Box, ScrollArea, Stack } from "@mantine/core";
import { useElementSize } from "@mantine/hooks";

import type { ResearchAssistantProps } from "@patternbase/core";

import { ResearchAnswer } from "../../blocks/research-answer/research-answer";
import { ResearchQueryBar } from "../../blocks/research-query-bar/research-query-bar";
import { ResearchSources } from "../../blocks/research-sources/research-sources";

/** Container width from which the sources sit beside the answer. */
const WIDE_FROM = 768;

export function ResearchAssistant({
  queryBar,
  answer,
  sources,
}: ResearchAssistantProps) {
  const { ref, width } = useElementSize<HTMLDivElement>();
  const wide = width >= WIDE_FROM;

  return (
    <Box ref={ref} h="100%" w="100%" style={{ minHeight: 0 }}>
      <ScrollArea h="100%">
        <Stack maw={1152} mx="auto" p="md" gap="lg">
          <ResearchQueryBar {...queryBar} />
          <Box
            style={{
              display: "grid",
              gap: "var(--mantine-spacing-lg)",
              alignItems: "start",
              gridTemplateColumns: wide
                ? "minmax(0, 1fr) 20rem"
                : "minmax(0, 1fr)",
            }}
          >
            <ResearchAnswer {...answer} />
            <ResearchSources {...sources} />
          </Box>
        </Stack>
      </ScrollArea>
    </Box>
  );
}
