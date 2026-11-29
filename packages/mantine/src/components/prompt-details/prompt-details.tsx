import { Anchor, Badge, Card, Group, Stack, Text } from "@mantine/core";

import type { PromptDetailsProps } from "@patternbase/core";

type Detail = PromptDetailsProps["details"][number];

function renderDetailValue(detail: Detail) {
  if (detail.type === "badge") {
    return (
      <Badge size="xs" variant="light">
        {detail.value}
      </Badge>
    );
  }
  if (detail.type === "link" && detail.url) {
    return (
      <Anchor
        href={detail.url}
        target="_blank"
        size="xs"
        rel="noopener noreferrer"
      >
        {detail.value}
      </Anchor>
    );
  }
  return <Text size="xs">{detail.value}</Text>;
}

export function PromptDetails({
  prompt,
  details,
  timestamp,
  model,
  tokenCount,
  variant = "card",
}: PromptDetailsProps) {
  const inner = (
    <Stack gap="sm">
      <Group justify="space-between" align="center">
        <Text fw={600} size="sm">
          Prompt Details
        </Text>
        <Group gap="xs">
          {model ? (
            <Badge variant="light" size="sm">
              {model}
            </Badge>
          ) : null}
          {tokenCount !== undefined && (
            <Badge variant="light" size="sm" color="gray">
              {tokenCount} tokens
            </Badge>
          )}
        </Group>
      </Group>

      <Text size="sm" style={{ fontStyle: "italic" }} c="dimmed">
        &ldquo;{prompt}&rdquo;
      </Text>

      {timestamp ? (
        <Text size="xs" c="dimmed">
          {timestamp.toLocaleString()}
        </Text>
      ) : null}

      {details.length > 0 && (
        <Stack gap={4}>
          {details.map((detail) => (
            <Group key={detail.id} justify="space-between" align="center">
              <Text size="xs" c="dimmed">
                {detail.label}
              </Text>
              {renderDetailValue(detail)}
            </Group>
          ))}
        </Stack>
      )}
    </Stack>
  );

  if (variant === "inline") {
    return <Stack gap="sm">{inner}</Stack>;
  }

  return (
    <Card padding="sm" withBorder>
      {inner}
    </Card>
  );
}
