import { CheckOutlined, EyeOutlined, ReloadOutlined } from "@ant-design/icons";
import { Button, Card, Space, Spin, Typography } from "antd";
import type { ReactNode } from "react";

import type { SampleResponseProps } from "@patternbase/core";

const { Text, Paragraph } = Typography;

type SampleResponsePartProps = Readonly<Omit<SampleResponseProps, "variant">>;

export function SampleResponseInline({
  sample,
  onGenerateSample,
  isGenerating = false,
  title = "Sample Response",
}: SampleResponsePartProps) {
  return (
    <Space orientation="vertical" size={6} style={{ width: "100%" }}>
      <Space>
        <Text strong>{title}</Text>
        <Button
          size="small"
          icon={<EyeOutlined aria-hidden="true" />}
          loading={isGenerating}
          onClick={onGenerateSample}
        >
          Sample
        </Button>
      </Space>
      {sample ? <Text type="secondary">{sample}</Text> : null}
    </Space>
  );
}

export function SampleResponseCard({
  sample,
  prompt,
  onGenerateSample,
  onRegenerateSample,
  onAcceptSample,
  isGenerating = false,
  title = "Sample Response",
}: SampleResponsePartProps) {
  let body: ReactNode;
  if (isGenerating) {
    body = (
      <Space>
        <Spin size="small" />
        <Text type="secondary">Generating sample...</Text>
      </Space>
    );
  } else if (sample) {
    body = <Paragraph style={{ marginBottom: 0 }}>{sample}</Paragraph>;
  } else {
    body = (
      <Text type="secondary">
        Generate a short preview response before running the full output.
      </Text>
    );
  }

  return (
    <Card
      size="small"
      title={title}
      extra={
        <Space>
          <Button
            size="small"
            icon={<EyeOutlined aria-hidden="true" />}
            loading={isGenerating}
            onClick={onGenerateSample}
          >
            Sample
          </Button>
          {onRegenerateSample ? (
            <Button
              size="small"
              icon={<ReloadOutlined aria-hidden="true" />}
              disabled={isGenerating}
              onClick={onRegenerateSample}
            >
              Regenerate
            </Button>
          ) : null}
          {onAcceptSample ? (
            <Button
              variant="solid"
              size="small"
              icon={<CheckOutlined aria-hidden="true" />}
              disabled={!sample || isGenerating}
              onClick={onAcceptSample}
            >
              Generate Full
            </Button>
          ) : null}
        </Space>
      }
    >
      {prompt ? (
        <Paragraph type="secondary" style={{ marginBottom: 8 }}>
          Prompt: {prompt}
        </Paragraph>
      ) : null}
      {body}
    </Card>
  );
}

export function SampleResponse({
  variant = "card",
  ...props
}: Readonly<SampleResponseProps>) {
  if (variant === "inline") return <SampleResponseInline {...props} />;
  return <SampleResponseCard {...props} />;
}
