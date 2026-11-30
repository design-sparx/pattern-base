import { EyeInvisibleOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Space, Switch, Tag, Typography } from "antd";

import type { IncognitoModeProps } from "@patternbase/core";

const { Text } = Typography;

const DEFAULT_DESCRIPTION_ON =
  "This private session is excluded from history and account memory.";
const DEFAULT_DESCRIPTION_OFF =
  "Session activity may be stored in history and used for future context.";
const DEFAULT_NOTICE =
  "Prompts, uploads, and outputs are discarded when the incognito session ends.";

type IncognitoModePartProps = Readonly<Omit<IncognitoModeProps, "variant">>;

/** Shared derived copy; unexported so each part works when copied alone. */
function incognitoCopy({
  enabled,
  description,
  retentionNotice,
}: Pick<
  IncognitoModePartProps,
  "enabled" | "description" | "retentionNotice"
>) {
  return {
    statusLabel: enabled ? "Incognito On" : "Incognito Off",
    summaryText:
      description ??
      (enabled ? DEFAULT_DESCRIPTION_ON : DEFAULT_DESCRIPTION_OFF),
    noticeText: retentionNotice ?? DEFAULT_NOTICE,
  };
}

export function IncognitoModeCard({
  enabled,
  onToggle,
  onEndSession,
  title = "Incognito Mode",
  description,
  retentionNotice,
}: IncognitoModePartProps) {
  const { statusLabel, summaryText, noticeText } = incognitoCopy({
    enabled,
    description,
    retentionNotice,
  });

  return (
    <Card
      size="small"
      title={title}
      extra={
        onToggle ? (
          <Switch
            checked={enabled}
            onChange={(checked) => {
              onToggle(checked);
            }}
          />
        ) : null
      }
    >
      <Space orientation="vertical" size={8} style={{ width: "100%" }}>
        <Tag
          color={enabled ? "green" : "default"}
          icon={<EyeInvisibleOutlined aria-hidden="true" />}
        >
          {statusLabel}
        </Tag>
        <Text>{summaryText}</Text>
        <Text type="secondary" style={{ fontSize: 12 }}>
          {noticeText}
        </Text>
        {enabled && onEndSession ? (
          <Button size="small" onClick={onEndSession}>
            End Incognito Session
          </Button>
        ) : null}
      </Space>
    </Card>
  );
}

export function IncognitoModeBanner({
  enabled,
  onToggle,
  title = "Incognito Mode",
  description,
  retentionNotice,
}: IncognitoModePartProps) {
  const { summaryText, noticeText } = incognitoCopy({
    enabled,
    description,
    retentionNotice,
  });

  return (
    <Alert
      type={enabled ? "success" : "info"}
      showIcon
      icon={<EyeInvisibleOutlined aria-hidden="true" />}
      message={title}
      description={
        <Space orientation="vertical" size={2}>
          <Text>{summaryText}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {noticeText}
          </Text>
        </Space>
      }
      action={
        onToggle ? (
          <Switch
            checked={enabled}
            onChange={(checked) => {
              onToggle(checked);
            }}
          />
        ) : undefined
      }
    />
  );
}

export function IncognitoModeInline({
  enabled,
  onToggle,
  description,
}: IncognitoModePartProps) {
  const { statusLabel, summaryText } = incognitoCopy({
    enabled,
    description,
  });

  return (
    <Space size={8}>
      <Tag
        color={enabled ? "green" : "default"}
        icon={<EyeInvisibleOutlined aria-hidden="true" />}
      >
        {statusLabel}
      </Tag>
      {onToggle ? (
        <Switch
          size="small"
          checked={enabled}
          onChange={(checked) => {
            onToggle(checked);
          }}
        />
      ) : null}
      <Text type="secondary" style={{ fontSize: 12 }}>
        {summaryText}
      </Text>
    </Space>
  );
}

export function IncognitoMode({
  variant = "card",
  ...props
}: Readonly<IncognitoModeProps>) {
  if (variant === "inline") return <IncognitoModeInline {...props} />;
  if (variant === "banner") return <IncognitoModeBanner {...props} />;
  return <IncognitoModeCard {...props} />;
}
