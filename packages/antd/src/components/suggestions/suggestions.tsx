import { Card, Col, Row, Space, Tag, Typography } from "antd";

import type { SuggestionsProps } from "@patternbase/core";

const { Text } = Typography;

type SuggestionsPartProps = Omit<SuggestionsProps, "variant">;

export function SuggestionsChip({
  suggestions,
  onSelect,
}: SuggestionsPartProps) {
  return (
    <Space wrap>
      {suggestions.map((s) => (
        <Tag
          key={s.id}
          color="blue"
          style={{ cursor: "pointer", padding: "4px 12px", fontSize: "14px" }}
          onClick={() => {
            onSelect(s);
          }}
        >
          {s.icon ? <span style={{ marginRight: 4 }}>{s.icon}</span> : null}
          {s.title}
        </Tag>
      ))}
    </Space>
  );
}

export function SuggestionsCard({
  suggestions,
  onSelect,
  columns = 2,
}: SuggestionsPartProps) {
  return (
    <Row gutter={[16, 16]}>
      {suggestions.map((s) => (
        <Col key={s.id} xs={24} md={24 / columns}>
          <Card
            hoverable
            size="small"
            onClick={() => {
              onSelect(s);
            }}
            style={{ height: "100%" }}
          >
            <Space orientation="vertical" size={4}>
              <Text strong>
                {s.icon ? (
                  <span style={{ marginRight: 8 }}>{s.icon}</span>
                ) : null}
                {s.title}
              </Text>
              {s.description ? (
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {s.description}
                </Text>
              ) : null}
            </Space>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export function Suggestions({ variant = "card", ...props }: SuggestionsProps) {
  if (variant === "chip") return <SuggestionsChip {...props} />;
  return <SuggestionsCard {...props} />;
}
