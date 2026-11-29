import {
  Badge,
  Button,
  Card,
  Group,
  Stack,
  Text,
  Timeline,
} from "@mantine/core";
import { IconArrowBack, IconGitBranch } from "@tabler/icons-react";

import type { DraftModeProps } from "@patternbase/core";

type DraftModePartProps = Omit<DraftModeProps, "variant">;

export function DraftModeTimeline({
  drafts,
  activeDraftId,
  onSelectDraft,
  onRevertToDraft,
  onBranchFromDraft,
  title = "Draft History",
}: DraftModePartProps) {
  return (
    <Stack gap="sm">
      <Text fw={600} size="sm">
        {title}
      </Text>

      <Timeline bulletSize={16} lineWidth={2}>
        {drafts.map((draft) => (
          <Timeline.Item
            key={draft.id}
            title={
              <Group gap="xs">
                <Text
                  size="sm"
                  fw={activeDraftId === draft.id ? 600 : 400}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    onSelectDraft(draft.id);
                  }}
                >
                  {draft.label ?? `Draft ${String(draft.number)}`}
                </Text>
                {activeDraftId === draft.id && (
                  <Badge size="xs" variant="filled" color="violet">
                    Active
                  </Badge>
                )}
              </Group>
            }
          >
            {draft.preview ? (
              <Text size="xs" c="dimmed" lineClamp={1}>
                {draft.preview}
              </Text>
            ) : null}
            {draft.createdAt ? (
              <Text size="xs" c="dimmed">
                {draft.createdAt.toLocaleString()}
              </Text>
            ) : null}
            <Group gap="xs" mt={4}>
              <Button
                variant="subtle"
                size="compact-xs"
                leftSection={<IconArrowBack aria-hidden="true" size={12} />}
                onClick={() => {
                  onRevertToDraft(draft.id);
                }}
              >
                Revert
              </Button>
              {onBranchFromDraft ? (
                <Button
                  variant="subtle"
                  size="compact-xs"
                  leftSection={<IconGitBranch aria-hidden="true" size={12} />}
                  onClick={() => {
                    onBranchFromDraft(draft.id);
                  }}
                >
                  Branch
                </Button>
              ) : null}
            </Group>
          </Timeline.Item>
        ))}
      </Timeline>
    </Stack>
  );
}

export function DraftModeList({
  drafts,
  activeDraftId,
  onSelectDraft,
  onRevertToDraft,
  onBranchFromDraft,
  title = "Draft History",
}: DraftModePartProps) {
  return (
    <Stack gap="sm">
      <Text fw={600} size="sm">
        {title}
      </Text>

      <Stack gap="xs">
        {drafts.map((draft) => (
          <Card
            key={draft.id}
            padding="sm"
            withBorder
            style={{
              cursor: "pointer",
              outline:
                activeDraftId === draft.id
                  ? "2px solid var(--mantine-color-violet-6)"
                  : undefined,
            }}
            onClick={() => {
              onSelectDraft(draft.id);
            }}
          >
            <Group justify="space-between" align="flex-start">
              <Stack gap={2} style={{ flex: 1 }}>
                <Group gap="xs">
                  <Text size="sm" fw={500}>
                    {draft.label ?? `Draft ${String(draft.number)}`}
                  </Text>
                  {activeDraftId === draft.id && (
                    <Badge size="xs" variant="filled" color="violet">
                      Active
                    </Badge>
                  )}
                </Group>
                {draft.preview ? (
                  <Text size="xs" c="dimmed" lineClamp={1}>
                    {draft.preview}
                  </Text>
                ) : null}
                {draft.createdAt ? (
                  <Text size="xs" c="dimmed">
                    {draft.createdAt.toLocaleString()}
                  </Text>
                ) : null}
              </Stack>
              <Group gap="xs">
                <Button
                  variant="subtle"
                  size="compact-xs"
                  leftSection={<IconArrowBack aria-hidden="true" size={12} />}
                  onClick={(e) => {
                    e.stopPropagation();
                    onRevertToDraft(draft.id);
                  }}
                >
                  Revert
                </Button>
                {onBranchFromDraft ? (
                  <Button
                    variant="subtle"
                    size="compact-xs"
                    leftSection={<IconGitBranch aria-hidden="true" size={12} />}
                    onClick={(e) => {
                      e.stopPropagation();
                      onBranchFromDraft(draft.id);
                    }}
                  >
                    Branch
                  </Button>
                ) : null}
              </Group>
            </Group>
          </Card>
        ))}
      </Stack>
    </Stack>
  );
}

export function DraftMode({ variant = "list", ...props }: DraftModeProps) {
  if (variant === "timeline") return <DraftModeTimeline {...props} />;
  return <DraftModeList {...props} />;
}
