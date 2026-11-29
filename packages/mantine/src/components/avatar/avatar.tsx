import {
  Avatar as MantineAvatar,
  Badge,
  Card,
  Group,
  Stack,
  Text,
} from "@mantine/core";

import type { AvatarProps } from "@patternbase/core";

type AvatarPartProps = Omit<AvatarProps, "variant">;

const sizeMap = { small: "sm", medium: "md", large: "lg" } as const;
const dotSize = { small: 8, medium: 10, large: 14 };
const statusColor = {
  online: "var(--mantine-color-green-6)",
  idle: "var(--mantine-color-orange-6)",
  offline: "var(--mantine-color-gray-4)",
};

/** Shared avatar image with status dot; unexported so each part works when copied alone. */
function AvatarVisual({
  name,
  imageUrl,
  status = "online",
  size = "medium",
}: Pick<AvatarPartProps, "name" | "imageUrl" | "status" | "size">) {
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <MantineAvatar
        src={imageUrl}
        name={name}
        size={sizeMap[size]}
        radius="xl"
        color="violet"
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: dotSize[size],
          height: dotSize[size],
          borderRadius: "50%",
          backgroundColor: statusColor[status],
          border: "2px solid var(--mantine-color-body)",
        }}
      />
    </div>
  );
}

export function AvatarInline({
  name,
  persona,
  imageUrl,
  badgeLabel,
  status,
  size,
  onSelect,
}: AvatarPartProps) {
  return (
    <Group
      gap="sm"
      align="center"
      style={{ cursor: onSelect ? "pointer" : "default" }}
      onClick={onSelect}
    >
      <AvatarVisual
        name={name}
        imageUrl={imageUrl}
        status={status}
        size={size}
      />
      <Stack gap={2}>
        <Text size="sm" fw={500}>
          {name}
        </Text>
        {persona ? (
          <Text size="xs" c="dimmed">
            {persona}
          </Text>
        ) : null}
        {badgeLabel ? (
          <Badge size="xs" variant="light">
            {badgeLabel}
          </Badge>
        ) : null}
      </Stack>
    </Group>
  );
}

export function AvatarCompact({
  name,
  imageUrl,
  badgeLabel,
  status,
  size,
  onSelect,
}: AvatarPartProps) {
  return (
    <Group
      gap="xs"
      style={{ cursor: onSelect ? "pointer" : "default" }}
      onClick={onSelect}
    >
      <AvatarVisual
        name={name}
        imageUrl={imageUrl}
        status={status}
        size={size}
      />
      <Text size="sm" fw={500}>
        {name}
      </Text>
      {badgeLabel ? (
        <Badge size="xs" variant="light">
          {badgeLabel}
        </Badge>
      ) : null}
    </Group>
  );
}

export function AvatarCard({
  name,
  persona,
  imageUrl,
  badgeLabel,
  status,
  size,
  onSelect,
}: AvatarPartProps) {
  return (
    <Card
      withBorder
      padding="md"
      style={{ cursor: onSelect ? "pointer" : "default" }}
      onClick={onSelect}
    >
      <Stack gap="sm" align="center" ta="center">
        <AvatarVisual
          name={name}
          imageUrl={imageUrl}
          status={status}
          size={size}
        />
        <Stack gap={4}>
          <Text fw={600}>{name}</Text>
          {persona ? (
            <Text size="sm" c="dimmed">
              {persona}
            </Text>
          ) : null}
          {badgeLabel ? (
            <Badge size="sm" variant="light">
              {badgeLabel}
            </Badge>
          ) : null}
        </Stack>
      </Stack>
    </Card>
  );
}

export function Avatar({ variant = "inline", ...props }: AvatarProps) {
  if (variant === "compact") return <AvatarCompact {...props} />;
  if (variant === "card") return <AvatarCard {...props} />;
  return <AvatarInline {...props} />;
}
