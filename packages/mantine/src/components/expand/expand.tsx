import { Accordion, Button, Stack, Text } from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";

import type { ExpandProps } from "@patternbase/core";

type ExpandPartProps = Omit<ExpandProps, "variant">;

export function ExpandAccordion({
  content,
  onExpand,
  expandedContent,
  title,
}: ExpandPartProps) {
  return (
    <Accordion variant="separated" radius="sm">
      <Accordion.Item value="expand">
        <Accordion.Control onClick={onExpand}>
          <Text size="sm" fw={500}>
            {title ?? "Show full content"}
          </Text>
        </Accordion.Control>
        <Accordion.Panel>
          <Text size="sm">{expandedContent ?? content}</Text>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
}

export function ExpandInline({
  content,
  onExpand,
  expandedContent,
  isExpanding = false,
}: ExpandPartProps) {
  return (
    <Stack gap="xs">
      <Text size="sm">{content}</Text>
      {expandedContent ? (
        <Text size="sm" c="dimmed">
          {expandedContent}
        </Text>
      ) : null}
      <Button
        variant="subtle"
        size="compact-sm"
        rightSection={<IconChevronDown aria-hidden="true" size={14} />}
        onClick={onExpand}
        loading={isExpanding}
        w="fit-content"
      >
        Expand
      </Button>
    </Stack>
  );
}

export function ExpandButton({
  content,
  onExpand,
  expandedContent,
  isExpanding = false,
  title,
}: ExpandPartProps) {
  return (
    <Stack gap="xs">
      {title ? (
        <Text fw={600} size="sm">
          {title}
        </Text>
      ) : null}
      <Text size="sm">{content}</Text>
      {expandedContent ? (
        <Text size="sm" c="dimmed">
          {expandedContent}
        </Text>
      ) : null}
      <Button
        variant="default"
        size="sm"
        onClick={onExpand}
        loading={isExpanding}
        w="fit-content"
      >
        Expand
      </Button>
    </Stack>
  );
}

export function Expand({ variant = "button", ...props }: ExpandProps) {
  if (variant === "accordion") return <ExpandAccordion {...props} />;
  if (variant === "inline") return <ExpandInline {...props} />;
  return <ExpandButton {...props} />;
}
