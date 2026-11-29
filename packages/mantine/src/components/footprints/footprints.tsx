import {
  Badge,
  Button,
  Card,
  Group,
  Stack,
  Text,
  Timeline,
} from "@mantine/core";
import { IconActivity } from "@tabler/icons-react";

import type { FootprintsProps } from "@patternbase/core";

type FootprintsPartProps = Omit<FootprintsProps, "variant">;

/** Title row shared by every part; unexported so each part stays standalone. */
function FootprintsHeader({
  title,
  onClear,
}: Pick<FootprintsPartProps, "title" | "onClear">) {
  return (
    <Group justify="space-between" align="center">
      <Text fw={600} size="sm">
        {title}
      </Text>
      {onClear ? (
        <Button
          variant="subtle"
          color="gray"
          size="compact-xs"
          onClick={onClear}
        >
          Clear
        </Button>
      ) : null}
    </Group>
  );
}

export function FootprintsTimeline({
  entries,
  onEntryClick,
  onClear,
  title = "Activity History",
  maxVisible,
  showTimestamps = true,
}: FootprintsPartProps) {
  const displayed = maxVisible ? entries.slice(0, maxVisible) : entries;

  return (
    <Stack gap="sm">
      <FootprintsHeader title={title} onClear={onClear} />

      <Timeline bulletSize={16} lineWidth={2}>
        {displayed.map((entry) => (
          <Timeline.Item
            key={entry.id}
            bullet={<IconActivity aria-hidden="true" size={10} />}
            title={
              <Group
                gap="xs"
                style={{ cursor: onEntryClick ? "pointer" : "default" }}
                onClick={() => onEntryClick?.(entry.id)}
              >
                <Text size="sm" fw={500}>
                  {entry.action}
                </Text>
                {entry.model ? (
                  <Badge size="xs" variant="light">
                    {entry.model}
                  </Badge>
                ) : null}
              </Group>
            }
          >
            {entry.inputPreview ? (
              <Text size="xs" c="dimmed" lineClamp={1}>
                {entry.inputPreview}
              </Text>
            ) : null}
            {entry.outputPreview ? (
              <Text size="xs" c="dimmed" lineClamp={1}>
                {entry.outputPreview}
              </Text>
            ) : null}
            {showTimestamps ? (
              <Text size="xs" c="dimmed">
                {entry.timestamp.toLocaleString()}
              </Text>
            ) : null}
            {entry.metadata && Object.keys(entry.metadata).length > 0 ? (
              <Badge size="xs" variant="light" mt={2}>
                {Object.keys(entry.metadata).length} details
              </Badge>
            ) : null}
          </Timeline.Item>
        ))}
      </Timeline>
    </Stack>
  );
}

export function FootprintsList({
  entries,
  onEntryClick,
  onClear,
  title = "Activity History",
  maxVisible,
  showTimestamps = true,
}: FootprintsPartProps) {
  const displayed = maxVisible ? entries.slice(0, maxVisible) : entries;

  return (
    <Stack gap="sm">
      <FootprintsHeader title={title} onClear={onClear} />

      <Stack gap="xs">
        {displayed.map((entry) => (
          <Card
            key={entry.id}
            padding="xs"
            withBorder
            style={{ cursor: onEntryClick ? "pointer" : "default" }}
            onClick={() => onEntryClick?.(entry.id)}
          >
            <Group justify="space-between" align="flex-start">
              <Stack gap={2} style={{ flex: 1 }}>
                <Group gap="xs">
                  <Text size="sm" fw={500}>
                    {entry.action}
                  </Text>
                  {entry.model ? (
                    <Badge size="xs" variant="light">
                      {entry.model}
                    </Badge>
                  ) : null}
                </Group>
                {entry.inputPreview ? (
                  <Text size="xs" c="dimmed" lineClamp={1}>
                    {entry.inputPreview}
                  </Text>
                ) : null}
              </Stack>
              {showTimestamps ? (
                <Text size="xs" c="dimmed">
                  {entry.timestamp.toLocaleString()}
                </Text>
              ) : null}
            </Group>
          </Card>
        ))}
      </Stack>
    </Stack>
  );
}

export function FootprintsCompact({
  entries,
  onEntryClick,
  onClear,
  title = "Activity History",
  maxVisible,
  showTimestamps = true,
}: FootprintsPartProps) {
  const displayed = maxVisible ? entries.slice(0, maxVisible) : entries;

  return (
    <Stack gap="sm">
      <FootprintsHeader title={title} onClear={onClear} />

      <Stack gap={4}>
        {displayed.map((entry) => (
          <Group
            key={entry.id}
            gap="xs"
            style={{ cursor: onEntryClick ? "pointer" : "default" }}
            onClick={() => onEntryClick?.(entry.id)}
          >
            <Text size="xs" c="dimmed" style={{ minWidth: 120 }}>
              {showTimestamps ? entry.timestamp.toLocaleTimeString() : ""}
            </Text>
            <Text size="xs">{entry.action}</Text>
            {entry.model ? (
              <Badge size="xs" variant="light">
                {entry.model}
              </Badge>
            ) : null}
          </Group>
        ))}
      </Stack>
    </Stack>
  );
}

export function Footprints({
  variant = "timeline",
  ...props
}: FootprintsProps) {
  if (variant === "compact") return <FootprintsCompact {...props} />;
  if (variant === "list") return <FootprintsList {...props} />;
  return <FootprintsTimeline {...props} />;
}
