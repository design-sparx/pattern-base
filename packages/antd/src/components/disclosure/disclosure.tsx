import { RobotOutlined } from "@ant-design/icons";
import { Alert, Space, Tag, Typography } from "antd";

import type { DisclosureProps } from "@patternbase/core";

const { Text } = Typography;

type DisclosurePartProps = Omit<DisclosureProps, "variant">;

const TYPE_LABELS: Record<DisclosureProps["type"], string> = {
  "ai-generated": "AI Generated",
  "ai-assisted": "AI Assisted",
  "ai-suggested": "AI Suggested",
};

const TYPE_COLORS: Record<DisclosureProps["type"], string> = {
  "ai-generated": "processing",
  "ai-assisted": "blue",
  "ai-suggested": "default",
};

export function DisclosureBadge({
  type,
  model,
  customLabel,
}: DisclosurePartProps) {
  const label = customLabel ?? TYPE_LABELS[type];
  const color = TYPE_COLORS[type];

  return (
    <Tag color={color} icon={<RobotOutlined aria-hidden="true" />}>
      {label}
      {model ? (
        <Text type="secondary" style={{ marginLeft: 4 }}>
          ({model})
        </Text>
      ) : null}
    </Tag>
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
      type="info"
      showIcon
      icon={<RobotOutlined aria-hidden="true" />}
      message={
        <Space>
          <span>{label}</span>
          {model ? <Text type="secondary">- {model}</Text> : null}
          {timestamp ? (
            <Text type="secondary" style={{ marginLeft: "auto" }}>
              {new Date(timestamp).toLocaleDateString()}
            </Text>
          ) : null}
        </Space>
      }
      style={{ marginBottom: 8 }}
    />
  );
}

export function DisclosureInline({
  type,
  model,
  customLabel,
}: DisclosurePartProps) {
  const label = customLabel ?? TYPE_LABELS[type];

  return (
    <Text type="secondary" style={{ fontSize: 12 }}>
      <RobotOutlined aria-hidden="true" style={{ marginRight: 4 }} />
      {label}
      {model ? ` (${model})` : null}
    </Text>
  );
}

export function Disclosure({ variant = "badge", ...props }: DisclosureProps) {
  if (variant === "badge") return <DisclosureBadge {...props} />;
  if (variant === "banner") return <DisclosureBanner {...props} />;
  return <DisclosureInline {...props} />;
}
