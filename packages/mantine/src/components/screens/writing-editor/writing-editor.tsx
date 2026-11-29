import { Box, ScrollArea, Stack, Textarea, Title } from "@mantine/core";
import { useElementSize } from "@mantine/hooks";

import type { WritingEditorProps } from "@patternbase/core";

import { WritingDraftCompare } from "../../blocks/writing-draft-compare/writing-draft-compare";
import { WritingInlineToolbar } from "../../blocks/writing-inline-toolbar/writing-inline-toolbar";
import { WritingStylePanel } from "../../blocks/writing-style-panel/writing-style-panel";

/** Container width from which the style panel sits beside the document. */
const WIDE_FROM = 768;

export function WritingEditor({
  documentTitle,
  content,
  onContentChange,
  inlineToolbar,
  stylePanel,
  draftCompare,
}: WritingEditorProps) {
  const { ref, width } = useElementSize<HTMLDivElement>();
  const wide = width >= WIDE_FROM;

  return (
    <Box ref={ref} h="100%" w="100%" style={{ minHeight: 0 }}>
      <ScrollArea h="100%">
        <Stack maw={1152} mx="auto" p="md" gap="md">
          <Title order={2} size="h4">
            {documentTitle}
          </Title>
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
            <Stack gap="md" style={{ minWidth: 0 }}>
              <Textarea
                aria-label="Document"
                autosize
                minRows={8}
                value={content}
                onChange={(event) => {
                  onContentChange(event.currentTarget.value);
                }}
              />
              <WritingInlineToolbar {...inlineToolbar} />
              <WritingDraftCompare {...draftCompare} />
            </Stack>
            <WritingStylePanel {...stylePanel} />
          </Box>
        </Stack>
      </ScrollArea>
    </Box>
  );
}
