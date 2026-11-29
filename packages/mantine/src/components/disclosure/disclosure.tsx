import { Alert, Badge, Text } from "@mantine/core";
import { IconRobot } from "@tabler/icons-react";

import type { DisclosureProps } from "@patternbase/core";

type DisclosurePartProps = Omit<DisclosureProps, "variant">;

const TYPE_LABELS: Record<DisclosureProps["type"], string> = {
  "ai-generated": "AI Generated",
  "ai-assisted": "AI Assisted",
  "ai-suggested": "AI Suggested",
};

const TYPE_COLORS: Record<DisclosureProps["type"], string> = {
  "ai-generated": "violet",
  "ai-assisted": "blue",
  "ai-suggested": "gray",
};

export function DisclosureBadge({
  type,
  model,
  customLabel,
}: DisclosurePartProps) {
  const label = customLabel ?? TYPE_LABELS[type];
  const color = TYPE_COLORS[type];

  return (
    <Badge
      color={color}
      leftSection={<IconRobot aria-hidden="true" size={10} />}
      variant="light"
    >
      {label}
      {model ? ` (${model})` : ""}
    </Badge>
  );
}

export function DisclosureBanner({
  type,
  model,
  timestamp,
  customLabel,
}: DisclosurePartProps) {
  const label = customLabel ?? TYPE_LABELS[type];

  return (
    <Alert
      icon={<IconRobot aria-hidden="true" size={16} />}
      color="blue"
      mb="xs"
    >
      <Text size="sm">
        {label}
        {model ? ` — ${model}` : ""}
        {timestamp ? (
          <Text component="span" size="xs" c="dimmed" ml="xs">
            {new Date(timestamp).toLocaleDateString()}
          </Text>
        ) : null}
      </Text>
    </Alert>
  );
}

export function DisclosureInline({
  type,
  model,
  customLabel,
}: DisclosurePartProps) {
  const label = customLabel ?? TYPE_LABELS[type];

  return (
    <Text size="xs" c="dimmed">
      <IconRobot
        aria-hidden="true"
        size={12}
        style={{ marginRight: 4, verticalAlign: "middle" }}
      />
      {label}
      {model ? ` (${model})` : ""}
    </Text>
  );
}

export function Disclosure({ variant = "badge", ...props }: DisclosureProps) {
  if (variant === "badge") return <DisclosureBadge {...props} />;
  if (variant === "banner") return <DisclosureBanner {...props} />;
  return <DisclosureInline {...props} />;
}
