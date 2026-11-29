import { Flex, Input, Typography } from "antd";
import { type RefObject, useEffect, useRef, useState } from "react";

import type { WritingEditorProps } from "@patternbase/core";

import { WritingDraftCompare } from "../../blocks/writing-draft-compare/writing-draft-compare";
import { WritingInlineToolbar } from "../../blocks/writing-inline-toolbar/writing-inline-toolbar";
import { WritingStylePanel } from "../../blocks/writing-style-panel/writing-style-panel";

/** Container width from which the style panel sits beside the document. */
const WIDE_FROM = 768;

/** The width of the element behind `ref`, kept current as it resizes. */
function useContainerWidth(ref: RefObject<HTMLElement | null>): number {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    setWidth(element.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref]);
  return width;
}

export function WritingEditor({
  documentTitle,
  content,
  onContentChange,
  inlineToolbar,
  stylePanel,
  draftCompare,
}: WritingEditorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useContainerWidth(ref) >= WIDE_FROM;

  return (
    <div
      ref={ref}
      style={{ height: "100%", width: "100%", minHeight: 0, overflowY: "auto" }}
    >
      <Flex
        vertical
        gap="middle"
        style={{ maxWidth: 1152, margin: "0 auto", padding: 16 }}
      >
        <Typography.Title level={4} style={{ margin: 0 }}>
          {documentTitle}
        </Typography.Title>
        <div
          style={{
            display: "grid",
            gap: 24,
            alignItems: "start",
            gridTemplateColumns: wide
              ? "minmax(0, 1fr) 20rem"
              : "minmax(0, 1fr)",
          }}
        >
          <Flex vertical gap="middle" style={{ minWidth: 0 }}>
            <Input.TextArea
              aria-label="Document"
              autoSize={{ minRows: 8 }}
              value={content}
              onChange={(event) => {
                onContentChange(event.target.value);
              }}
            />
            <WritingInlineToolbar {...inlineToolbar} />
            <WritingDraftCompare {...draftCompare} />
          </Flex>
          <WritingStylePanel {...stylePanel} />
        </div>
      </Flex>
    </div>
  );
}
