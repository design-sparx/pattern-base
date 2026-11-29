import {
  CopyOutlined,
  ExpandOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { Button, Card, Spin, Typography } from "antd";
import { useState } from "react";

import type { SummaryProps } from "@patternbase/core";

const { Text } = Typography;

type SummaryPartProps = Omit<SummaryProps, "variant">;

function SummaryCardBody({
  content,
  originalLength,
  summaryLength,
  onRegenerate,
  onCopy,
  onExpand,
  isGenerating = false,
  title,
  collapsible = false,
}: Readonly<SummaryPartProps & { collapsible?: boolean }>) {
  const [collapsed, setCollapsed] = useState(collapsible);

  const actions = [];
  if (onRegenerate) {
    actions.push(
      <Button
        key="regen"
        variant="text"
        size="small"
        icon={<ReloadOutlined aria-hidden="true" />}
        disabled={isGenerating}
        onClick={onRegenerate}
      >
        Regenerate
      </Button>,
    );
  }
  if (onCopy) {
    actions.push(
      <Button
        key="copy"
        variant="text"
        size="small"
        icon={<CopyOutlined aria-hidden="true" />}
        onClick={onCopy}
      >
        Copy
      </Button>,
    );
  }
  if (collapsible) {
    actions.push(
      <Button
        key="toggle"
        variant="link"
        size="small"
        onClick={() => {
          setCollapsed(!collapsed);
        }}
      >
        {collapsed ? "Expand" : "Collapse"}
      </Button>,
    );
  }
  if (onExpand && !collapsible) {
    actions.push(
      <Button
        key="expand"
        variant="link"
        size="small"
        icon={<ExpandOutlined aria-hidden="true" />}
        onClick={onExpand}
      >
        View full
      </Button>,
    );
  }

  return (
    <Card
      size="small"
      title={title}
      extra={
        originalLength != null && summaryLength != null ? (
          <Text type="secondary" style={{ fontSize: 12 }}>
            {summaryLength} / {originalLength} chars
          </Text>
        ) : undefined
      }
      actions={actions.length > 0 ? actions : undefined}
    >
      {isGenerating ? (
        <div style={{ textAlign: "center", padding: 16 }}>
          <Spin size="small" />
          <div>
            <Text type="secondary" style={{ fontSize: 12, marginTop: 4 }}>
              Generating summary...
            </Text>
          </div>
        </div>
      ) : (
        <Text style={{ fontSize: 13 }}>
          {collapsible && collapsed
            ? content.slice(0, 150) + (content.length > 150 ? "..." : "")
            : content}
        </Text>
      )}
    </Card>
  );
}

export function SummaryCard(props: Readonly<SummaryPartProps>) {
  return <SummaryCardBody {...props} />;
}

export function SummaryCollapsible(props: Readonly<SummaryPartProps>) {
  return <SummaryCardBody {...props} collapsible />;
}

export function SummaryInline({
  content,
  isGenerating = false,
  title,
}: Readonly<SummaryPartProps>) {
  return (
    <div>
      {title ? (
        <Text strong style={{ marginRight: 4 }}>
          {title}:
        </Text>
      ) : null}
      {isGenerating ? <Spin size="small" /> : <Text>{content}</Text>}
    </div>
  );
}

export function Summary({
  variant = "card",
  ...props
}: Readonly<SummaryProps>) {
  if (variant === "inline") return <SummaryInline {...props} />;
  if (variant === "collapsible") return <SummaryCollapsible {...props} />;
  return <SummaryCard {...props} />;
}
