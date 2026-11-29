import { Card, Space, Tag, Typography } from "antd";

import type { PromptDetailsProps } from "@patternbase/core";

const { Text, Link } = Typography;

export function PromptDetails({
  prompt,
  details,
  timestamp,
  model,
  tokenCount,
  variant = "card",
}: Readonly<PromptDetailsProps>) {
  const metaItems = (
    <Space wrap style={{ marginTop: 8 }}>
      {model ? <Tag>{model}</Tag> : null}
      {tokenCount != null ? <Tag>{tokenCount} tokens</Tag> : null}
      {timestamp ? (
        <Text type="secondary" style={{ fontSize: 12 }}>
          {timestamp.toLocaleString()}
        </Text>
      ) : null}
    </Space>
  );

  const renderValue = (d: (typeof details)[number]) => {
    if (d.type === "badge") return <Tag color="blue">{d.value}</Tag>;
    if (d.type === "link" && d.url) {
      return (
        <Link href={d.url} target="_blank" style={{ fontSize: 13 }}>
          {d.value}
        </Link>
      );
    }
    return <Text style={{ fontSize: 13 }}>{d.value}</Text>;
  };

  const detailList = (
    <div style={{ marginTop: 8 }}>
      {details.map((d) => (
        <div key={d.id} style={{ display: "flex", gap: 8, marginBottom: 4 }}>
          <Text type="secondary" strong style={{ fontSize: 13 }}>
            {d.label}:
          </Text>
          {renderValue(d)}
        </div>
      ))}
    </div>
  );

  if (variant === "inline") {
    return (
      <div>
        <Text style={{ fontSize: 13 }}>{prompt}</Text>
        {detailList}
        {metaItems}
      </div>
    );
  }

  return (
    <Card size="small">
      <Text style={{ fontSize: 13 }}>{prompt}</Text>
      {detailList}
      {metaItems}
    </Card>
  );
}
