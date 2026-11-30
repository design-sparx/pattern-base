import {
  Avatar as AntAvatar,
  Badge,
  Button,
  Card,
  Space,
  Tag,
  Typography,
} from "antd";

import type { AvatarProps } from "@patternbase/core";

const { Text } = Typography;

type AvatarPartProps = Readonly<Omit<AvatarProps, "variant">>;

const statusColorMap = {
  online: "green",
  idle: "gold",
  offline: "default",
} as const;

const sizeMap = {
  small: 28,
  medium: 36,
  large: 48,
} as const;

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part.trim().charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Shared avatar image with status dot; unexported so each part works when copied alone. */
function AvatarVisual({
  name,
  imageUrl,
  status = "online",
  size = "medium",
}: Pick<AvatarPartProps, "name" | "imageUrl" | "status" | "size">) {
  return (
    <Badge dot color={statusColorMap[status]}>
      <AntAvatar src={imageUrl} size={sizeMap[size]}>
        {getInitials(name)}
      </AntAvatar>
    </Badge>
  );
}

export function AvatarInline({
  name,
  persona,
  imageUrl,
  badgeLabel,
  status,
  size,
}: AvatarPartProps) {
  return (
    <Space size={8}>
      <AvatarVisual
        name={name}
        imageUrl={imageUrl}
        status={status}
        size={size}
      />
      <Space orientation="vertical" size={0}>
        <Text>{name}</Text>
        {persona ? (
          <Text type="secondary" style={{ fontSize: 12 }}>
            {persona}
          </Text>
        ) : null}
      </Space>
      {badgeLabel ? <Tag>{badgeLabel}</Tag> : null}
    </Space>
  );
}

export function AvatarCompact({
  name,
  persona,
  imageUrl,
  badgeLabel,
  status,
  size,
}: AvatarPartProps) {
  return (
    <Space size={8}>
      <AvatarVisual
        name={name}
        imageUrl={imageUrl}
        status={status}
        size={size}
      />
      <Space orientation="vertical" size={0}>
        <Text strong style={{ lineHeight: 1.1 }}>
          {name}
        </Text>
        {persona ? (
          <Text type="secondary" style={{ fontSize: 12 }}>
            {persona}
          </Text>
        ) : null}
      </Space>
      {badgeLabel ? <Tag>{badgeLabel}</Tag> : null}
    </Space>
  );
}

export function AvatarCard({
  name,
  persona,
  imageUrl,
  badgeLabel,
  status = "online",
  size,
  onSelect,
}: AvatarPartProps) {
  return (
    <Card size="small">
      <Space orientation="vertical" size={10} style={{ width: "100%" }}>
        <Space size={10}>
          <AvatarVisual
            name={name}
            imageUrl={imageUrl}
            status={status}
            size={size}
          />
          <Space orientation="vertical" size={0}>
            <Text strong>{name}</Text>
            {persona ? <Text type="secondary">{persona}</Text> : null}
          </Space>
        </Space>
        <Space>
          {badgeLabel ? <Tag>{badgeLabel}</Tag> : null}
          <Tag color={statusColorMap[status]}>{status}</Tag>
          {onSelect ? (
            <Button size="small" variant="link" onClick={onSelect}>
              View profile
            </Button>
          ) : null}
        </Space>
      </Space>
    </Card>
  );
}

export function Avatar({
  variant = "inline",
  ...props
}: Readonly<AvatarProps>) {
  if (variant === "compact") return <AvatarCompact {...props} />;
  if (variant === "card") return <AvatarCard {...props} />;
  return <AvatarInline {...props} />;
}
