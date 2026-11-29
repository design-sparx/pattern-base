import { Badge, Button, Group, Stack, Text } from "@mantine/core";
import { IconDroplet, IconShieldCheck } from "@tabler/icons-react";

import type { WatermarkProps } from "@patternbase/core";

type WatermarkPartProps = Omit<WatermarkProps, "variant">;

export function WatermarkBadge({
  label = "AI Generated",
  visibility = "visible",
  confidence,
  onVerify,
}: WatermarkPartProps) {
  if (visibility === "invisible") {
    return null;
  }

  return (
    <Group gap="xs">
      <Badge
        size="sm"
        variant="light"
        color="gray"
        leftSection={<IconDroplet aria-hidden="true" size={10} />}
      >
        {label}
        {confidence !== undefined &&
          ` · ${String(Math.round(confidence * 100))}%`}
      </Badge>
      {onVerify ? (
        <Button variant="subtle" size="compact-xs" onClick={onVerify}>
          Verify
        </Button>
      ) : null}
    </Group>
  );
}

export function WatermarkInline({
  label = "AI Generated",
  visibility = "visible",
  confidence,
  onVerify,
}: WatermarkPartProps) {
  if (visibility === "invisible") {
    return null;
  }

  return (
    <Group gap="xs" align="center">
      <IconDroplet aria-hidden="true" size={12} style={{ opacity: 0.5 }} />
      <Text size="xs" c="dimmed">
        {label}
      </Text>
      {confidence !== undefined && (
        <Text size="xs" c="dimmed">
          ({Math.round(confidence * 100)}%)
        </Text>
      )}
      {onVerify ? (
        <Button variant="subtle" size="compact-xs" onClick={onVerify}>
          Verify
        </Button>
      ) : null}
    </Group>
  );
}

export function WatermarkBanner({
  label = "AI Generated",
  confidence,
  algorithm,
  onVerify,
}: WatermarkPartProps) {
  return (
    <Stack
      gap="xs"
      p="xs"
      style={{ background: "var(--mantine-color-gray-0)", borderRadius: 4 }}
    >
      <Group gap="xs">
        <IconShieldCheck aria-hidden="true" size={16} />
        <Text size="sm" fw={500}>
          {label}
        </Text>
        {confidence !== undefined && (
          <Badge size="xs" variant="light">
            {Math.round(confidence * 100)}% confident
          </Badge>
        )}
      </Group>
      {algorithm ? (
        <Text size="xs" c="dimmed">
          Algorithm: {algorithm}
        </Text>
      ) : null}
      {onVerify ? (
        <Button
          variant="light"
          size="compact-sm"
          leftSection={<IconShieldCheck aria-hidden="true" size={12} />}
          onClick={onVerify}
        >
          Verify
        </Button>
      ) : null}
    </Stack>
  );
}

export function Watermark({ variant = "badge", ...props }: WatermarkProps) {
  if (variant === "banner") return <WatermarkBanner {...props} />;
  if (variant === "inline") return <WatermarkInline {...props} />;
  return <WatermarkBadge {...props} />;
}
