import type { WritingEditorProps } from "@patternbase/core";

import { WritingDraftCompare } from "../../blocks/writing-draft-compare/writing-draft-compare";
import { WritingInlineToolbar } from "../../blocks/writing-inline-toolbar/writing-inline-toolbar";
import { WritingStylePanel } from "../../blocks/writing-style-panel/writing-style-panel";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";

export function WritingEditor({
  documentTitle,
  content,
  onContentChange,
  inlineToolbar,
  stylePanel,
  draftCompare,
}: WritingEditorProps) {
  // Container queries style descendants, never the container itself, so the
  // column switch lives on the inner wrapper.
  return (
    <div className="@container h-full min-h-0 w-full">
      <ScrollArea className="h-full">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 p-4">
          <h2 className="text-lg font-semibold">{documentTitle}</h2>
          <div className="@3xl:grid-cols-[minmax(0,1fr)_20rem] grid grid-cols-1 items-start gap-6">
            <div className="flex min-w-0 flex-col gap-4">
              <Textarea
                aria-label="Document"
                className="min-h-48"
                value={content}
                onChange={(event) => {
                  onContentChange(event.currentTarget.value);
                }}
              />
              <WritingInlineToolbar {...inlineToolbar} />
              <WritingDraftCompare {...draftCompare} />
            </div>
            <WritingStylePanel {...stylePanel} />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
