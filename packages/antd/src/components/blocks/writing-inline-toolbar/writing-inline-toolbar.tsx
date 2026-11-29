import { Flex } from "antd";

import type { WritingInlineToolbarProps } from "@patternbase/core";

import { Expand } from "../../expand/expand";
import { InlineAction } from "../../inline-action/inline-action";
import { Restyle } from "../../restyle/restyle";
import { Summary } from "../../summary/summary";
import { Transform } from "../../transform/transform";

export function WritingInlineToolbar({
  selectedText,
  actions,
  onAction,
  transformOptions,
  onTransform,
  transformedText,
  isTransforming = false,
  onExpand,
  expandedText,
  isExpanding = false,
  summary,
  onRegenerateSummary,
  onCopySummary,
  isSummarizing = false,
  restyleOptions,
  onRestyle,
  restyledText,
  isRestyling = false,
}: WritingInlineToolbarProps) {
  return (
    <Flex vertical gap="middle">
      <InlineAction actions={actions} onAction={onAction} />
      <Transform
        title="Transform"
        content={selectedText}
        options={transformOptions}
        onTransform={onTransform}
        transformedContent={transformedText}
        isTransforming={isTransforming}
      />
      <Expand
        variant="accordion"
        title="Expand selection"
        content={selectedText}
        onExpand={onExpand}
        expandedContent={expandedText}
        isExpanding={isExpanding}
      />
      <Summary
        title="Summary"
        content={summary}
        onRegenerate={onRegenerateSummary}
        onCopy={onCopySummary}
        isGenerating={isSummarizing}
      />
      <Restyle
        title="Restyle"
        content={selectedText}
        options={restyleOptions}
        onRestyle={onRestyle}
        restyledContent={restyledText}
        isProcessing={isRestyling}
      />
    </Flex>
  );
}
