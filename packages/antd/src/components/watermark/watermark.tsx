import { SafetyCertificateOutlined } from "@ant-design/icons";
import { Alert, Button, Space, Tag, Typography } from "antd";

import type { WatermarkProps } from "@patternbase/core";

const { Text } = Typography;

const DEFAULT_LABEL = "AI Provenance";

type WatermarkPartProps = Readonly<Omit<WatermarkProps, "variant">>;

/** Shared derived copy; unexported so each part works when copied alone. */
function watermarkCopy({
  visibility = "visible",
  confidence,
}: Pick<WatermarkPartProps, "visibility" | "confidence">) {
  const modeLabel =
    visibility === "visible" ? "Visible watermark" : "Invisible watermark";
  const confidencePercent =
    confidence !== undefined ? Math.round(confidence * 100) : undefined;
  const confidenceLabel =
    confidencePercent !== undefined
      ? `Confidence: ${String(confidencePercent)}%`
      : undefined;
  return { modeLabel, confidenceLabel };
}

export function WatermarkBadge({
  label = DEFAULT_LABEL,
  visibility = "visible",
  confidence,
  onVerify,
}: WatermarkPartProps) {
  const { modeLabel, confidenceLabel } = watermarkCopy({
    visibility,
    confidence,
  });

  return (
    <Space size={8}>
      <Tag color={visibility === "visible" ? "processing" : "default"}>
        {label}
      </Tag>
      <Text type="secondary" style={{ fontSize: 12 }}>
        {modeLabel}
      </Text>
      {confidenceLabel ? (
        <Text type="secondary" style={{ fontSize: 12 }}>
          {confidenceLabel}
        </Text>
      ) : null}
      {onVerify ? (
        <Button size="small" variant="link" onClick={onVerify}>
          Verify
        </Button>
      ) : null}
    </Space>
  );
}

export function WatermarkInline({
  label = DEFAULT_LABEL,
  visibility = "visible",
  confidence,
}: WatermarkPartProps) {
  const { modeLabel, confidenceLabel } = watermarkCopy({
    visibility,
    confidence,
  });

  return (
    <Text type="secondary" style={{ fontSize: 12 }}>
      <SafetyCertificateOutlined
        aria-hidden="true"
        style={{ marginRight: 4 }}
      />
      {label} ({modeLabel}){confidenceLabel ? ` · ${confidenceLabel}` : null}
    </Text>
  );
}

export function WatermarkBanner({
  label = DEFAULT_LABEL,
  visibility = "visible",
  confidence,
  algorithm,
  onVerify,
}: WatermarkPartProps) {
  const { modeLabel, confidenceLabel } = watermarkCopy({
    visibility,
    confidence,
  });

  return (
    <Alert
      type="info"
      showIcon
      icon={<SafetyCertificateOutlined aria-hidden="true" />}
      message={label}
      description={
        <Space orientation="vertical" size={2}>
          <Text>{modeLabel}</Text>
          {algorithm ? (
            <Text type="secondary" style={{ fontSize: 12 }}>
              Algorithm: {algorithm}
            </Text>
          ) : null}
          {confidenceLabel ? (
            <Text type="secondary" style={{ fontSize: 12 }}>
              {confidenceLabel}
            </Text>
          ) : null}
        </Space>
      }
      action={
        onVerify ? (
          <Button size="small" onClick={onVerify}>
            Verify
          </Button>
        ) : undefined
      }
    />
  );
}

export function Watermark({
  variant = "badge",
  ...props
}: Readonly<WatermarkProps>) {
  if (variant === "inline") return <WatermarkInline {...props} />;
  if (variant === "banner") return <WatermarkBanner {...props} />;
  return <WatermarkBadge {...props} />;
}
