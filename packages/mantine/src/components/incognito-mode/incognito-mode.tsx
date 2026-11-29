import {
  Alert,
  Badge,
  Button,
  Card,
  Group,
  Stack,
  Switch,
  Text,
} from "@mantine/core";
import { IconEyeOff } from "@tabler/icons-react";

import type { IncognitoModeProps } from "@patternbase/core";

type IncognitoModePartProps = Omit<IncognitoModeProps, "variant">;

/** Content shared by every part; unexported so each part stays a thin wrapper. */
function IncognitoModeBody({
  enabled,
  onToggle,
  onEndSession,
  title = "Incognito Mode",
  description,
  retentionNotice,
}: IncognitoModePartProps) {
  return (
    <Stack gap="sm">
      <Group justify="space-between" align="center">
        <Group gap="sm">
          <IconEyeOff aria-hidden="true" size={20} style={{ opacity: 0.7 }} />
          <Stack gap={2}>
            <Group gap="xs">
              <Text fw={600} size="sm">
                {title}
              </Text>
              {enabled ? (
                <Badge size="xs" color="green" variant="light">
                  Active
                </Badge>
              ) : null}
            </Group>
            {description ? (
              <Text size="xs" c="dimmed">
                {description}
              </Text>
            ) : null}
          </Stack>
        </Group>
        <Switch
          checked={enabled}
          onChange={(e) => onToggle?.(e.currentTarget.checked)}
          size="md"
        />
      </Group>

      {enabled && retentionNotice ? (
        <Alert
          icon={<IconEyeOff aria-hidden="true" size={14} />}
          color="gray"
          variant="light"
        >
          <Text size="xs">{retentionNotice}</Text>
        </Alert>
      ) : null}

      {enabled && onEndSession ? (
        <Button variant="subtle" color="gray" size="sm" onClick={onEndSession}>
          End Session
        </Button>
      ) : null}
    </Stack>
  );
}

export function IncognitoModeCard(props: IncognitoModePartProps) {
  return (
    <Card withBorder padding="md">
      <IncognitoModeBody {...props} />
    </Card>
  );
}

export function IncognitoModeBanner(props: IncognitoModePartProps) {
  return (
    <Alert
      icon={<IconEyeOff aria-hidden="true" size={16} />}
      color={props.enabled ? "green" : "gray"}
      variant="light"
    >
      <IncognitoModeBody {...props} />
    </Alert>
  );
}

export function IncognitoModeInline(props: IncognitoModePartProps) {
  return (
    <Stack gap="sm">
      <IncognitoModeBody {...props} />
    </Stack>
  );
}

export function IncognitoMode({
  variant = "card",
  ...props
}: IncognitoModeProps) {
  if (variant === "banner") return <IncognitoModeBanner {...props} />;
  if (variant === "inline") return <IncognitoModeInline {...props} />;
  return <IncognitoModeCard {...props} />;
}
