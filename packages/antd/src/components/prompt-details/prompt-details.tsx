import { Card, Space, Tag, Typography } from "antd";

import type { PromptDetailsProps } from "@patternbase/core";

const { Text, Link } = Typography;

type PromptDetailsPartProps = Omit<PromptDetailsProps, "variant">;

/** Unexported: the content both parts wrap in their own container. */
function PromptDetailsBody({
  prompt,
  details,
  timestamp,
  model,
  tokenCount,
}: Readonly<PromptDetailsPartProps>) {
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

  return (
    <>
      <Text style={{ fontSize: 13 }}>{prompt}</Text>
      {detailList}
      {metaItems}
    </>
  );
}

export function PromptDetailsInline(props: Readonly<PromptDetailsPartProps>) {
  return (
    <div>
      <PromptDetailsBody {...props} />
    </div>
  );
}

export function PromptDetailsCard(props: Readonly<PromptDetailsPartProps>) {
  return (
    <Card size="small">
      <PromptDetailsBody {...props} />
    </Card>
  );
}

export function PromptDetails({
  variant = "card",
  ...props
}: Readonly<PromptDetailsProps>) {
  if (variant === "inline") return <PromptDetailsInline {...props} />;
  return <PromptDetailsCard {...props} />;
}
