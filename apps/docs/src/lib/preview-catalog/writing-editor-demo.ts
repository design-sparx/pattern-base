import type { WritingEditorProps } from "@patternbase/core";
import { useState } from "react";

import { demoTransformContent } from "@/data/demo-data";

import { useWritingDraftCompareDemo } from "./writing-draft-compare-demo";
import { useWritingInlineToolbarDemo } from "./writing-inline-toolbar-demo";
import { useWritingStylePanelDemo } from "./writing-style-panel-demo";

/**
 * Local state behind the writing editor preview in every UI library: the
 * three blocks' demo props around one document.
 */
export function useWritingEditorDemo(): WritingEditorProps {
  const [content, setContent] = useState(demoTransformContent);

  return {
    documentTitle: "Why teams choose React",
    content,
    onContentChange: setContent,
    inlineToolbar: useWritingInlineToolbarDemo(),
    stylePanel: useWritingStylePanelDemo(),
    draftCompare: useWritingDraftCompareDemo(),
  };
}
