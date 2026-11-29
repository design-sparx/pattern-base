import {
  ActionIcon,
  Card,
  Collapse,
  Group,
  Loader,
  Stack,
  Text,
  Tooltip,
} from "@mantine/core";
import {
  IconChevronDown,
  IconChevronUp,
  IconCopy,
  IconRefresh,
  IconZoomIn,
} from "@tabler/icons-react";
import { useState } from "react";

import type { SummaryProps } from "@patternbase/core";

export function Summary({
  content,
  originalLength,
  summaryLength,
  onRegenerate,
  onCopy,
  onExpand,
  isGenerating = false,
  title = "Summary",
  variant = "card",
}: SummaryProps) {
  const [collapsed, setCollapsed] = useState(true);

  const inner = (
    <Stack gap="xs">
      <Group justify="space-between" align="center">
        <Group gap="xs">
          <Text fw={600}>{title}</Text>
          {isGenerating ? <Loader size="xs" /> : null}
        </Group>
        <Group gap={4}>
          {originalLength !== undefined && summaryLength !== undefined && (
            <Text size="xs" c="dimmed">
              {summaryLength}/{originalLength} chars
            </Text>
          )}
          {onCopy ? (
            <Tooltip label="Copy">
              <ActionIcon
                variant="subtle"
                size="sm"
                onClick={onCopy}
                aria-label="Copy"
              >
                <IconCopy aria-hidden="true" size={14} />
              </ActionIcon>
            </Tooltip>
          ) : null}
          {onRegenerate ? (
            <Tooltip label="Regenerate">
              <ActionIcon
                variant="subtle"
                size="sm"
                aria-label="Regenerate"
                onClick={onRegenerate}
                disabled={isGenerating}
              >
                <IconRefresh aria-hidden="true" size={14} />
              </ActionIcon>
            </Tooltip>
          ) : null}
          {onExpand ? (
            <Tooltip label="Expand">
              <ActionIcon
                variant="subtle"
                size="sm"
                onClick={onExpand}
                aria-label="Expand"
              >
                <IconZoomIn aria-hidden="true" size={14} />
              </ActionIcon>
            </Tooltip>
          ) : null}
          {variant === "collapsible" && (
            <ActionIcon
              variant="subtle"
              size="sm"
              aria-label={collapsed ? "Expand summary" : "Collapse summary"}
              onClick={() => {
                setCollapsed((c) => !c);
              }}
            >
              {collapsed ? (
                <IconChevronDown aria-hidden="true" size={14} />
              ) : (
                <IconChevronUp aria-hidden="true" size={14} />
              )}
            </ActionIcon>
          )}
        </Group>
      </Group>
      {variant === "collapsible" ? (
        <Collapse expanded={!collapsed}>
          <Text size="sm">{content}</Text>
        </Collapse>
      ) : (
        <Text size="sm">{content}</Text>
      )}
    </Stack>
  );

  if (variant === "inline") {
    return <Stack gap="xs">{inner}</Stack>;
  }

  return (
    <Card withBorder padding="md">
      {inner}
    </Card>
  );
}
