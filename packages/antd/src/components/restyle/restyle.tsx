import { Button, Card, Slider, Space, Spin, Typography } from "antd";

import type { RestyleProps } from "@patternbase/core";

const { Text, Paragraph } = Typography;

type RestylePartProps = Omit<RestyleProps, "variant">;

export function RestyleGallery({
  content,
  options,
  onRestyle,
  restyledContent,
  isProcessing = false,
  title,
}: Readonly<RestylePartProps>) {
  const displayContent = restyledContent ?? content;

  return (
    <Card size="small" title={title ?? "Restyle"}>
      <Paragraph style={{ fontSize: 13 }}>{displayContent}</Paragraph>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
          gap: 8,
          marginTop: 8,
        }}
      >
        {options.map((opt) => (
          <Button
            key={opt.id}
            style={{
              height: "auto",
              padding: "8px 12px",
              textAlign: "left",
              whiteSpace: "normal",
            }}
            disabled={isProcessing}
            onClick={() => {
              onRestyle(opt.id);
            }}
          >
            {opt.icon ? (
              <span style={{ display: "block", fontSize: 18, marginBottom: 4 }}>
                {opt.icon}
              </span>
            ) : null}
            <Text strong style={{ fontSize: 12, display: "block" }}>
              {opt.label}
            </Text>
            {opt.description ? (
              <Text type="secondary" style={{ fontSize: 11 }}>
                {opt.description}
              </Text>
            ) : null}
          </Button>
        ))}
      </div>
      {isProcessing ? (
        <div style={{ marginTop: 8, textAlign: "center" }}>
          <Spin size="small" />
        </div>
      ) : null}
    </Card>
  );
}

export function RestyleSlider({
  content,
  options,
  onRestyle,
  restyledContent,
  isProcessing = false,
  intensity,
  onIntensityChange,
  title,
}: Readonly<RestylePartProps>) {
  const displayContent = restyledContent ?? content;

  return (
    <Card size="small" title={title ?? "Restyle"}>
      <Paragraph style={{ fontSize: 13 }}>{displayContent}</Paragraph>
      <Space orientation="vertical" style={{ width: "100%" }}>
        {options.length > 0 ? (
          <Space wrap>
            {options.map((opt) => (
              <Button
                key={opt.id}
                size="small"
                disabled={isProcessing}
                onClick={() => {
                  onRestyle(opt.id);
                }}
              >
                {opt.icon ? (
                  <span style={{ marginRight: 4 }}>{opt.icon}</span>
                ) : null}
                {opt.label}
              </Button>
            ))}
          </Space>
        ) : null}
        {onIntensityChange ? (
          <div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Intensity
            </Text>
            <Slider
              min={0}
              max={100}
              value={intensity ?? 50}
              onChange={onIntensityChange}
              disabled={isProcessing}
            />
          </div>
        ) : null}
      </Space>
      {isProcessing ? (
        <div style={{ marginTop: 8, textAlign: "center" }}>
          <Spin size="small" />
        </div>
      ) : null}
    </Card>
  );
}

export function RestylePresets({
  content,
  options,
  onRestyle,
  restyledContent,
  isProcessing = false,
  title,
}: Readonly<RestylePartProps>) {
  const displayContent = restyledContent ?? content;

  return (
    <Card size="small" title={title ?? "Restyle"}>
      <Paragraph style={{ fontSize: 13 }}>{displayContent}</Paragraph>
      <div style={{ marginTop: 8 }}>
        <Space wrap>
          {options.map((opt) => (
            <Button
              key={opt.id}
              size="small"
              disabled={isProcessing}
              onClick={() => {
                onRestyle(opt.id);
              }}
            >
              {opt.icon ? (
                <span style={{ marginRight: 4 }}>{opt.icon}</span>
              ) : null}
              {opt.label}
            </Button>
          ))}
          {isProcessing ? <Spin size="small" /> : null}
        </Space>
      </div>
    </Card>
  );
}

export function Restyle({
  variant = "presets",
  ...props
}: Readonly<RestyleProps>) {
  if (variant === "gallery") return <RestyleGallery {...props} />;
  if (variant === "slider") return <RestyleSlider {...props} />;
  return <RestylePresets {...props} />;
}
