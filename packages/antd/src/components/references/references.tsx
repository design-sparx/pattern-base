import { DeleteOutlined, LinkOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  Empty,
  Progress,
  Row,
  Space,
  Tag,
  theme,
  Typography,
} from "antd";

import type { ReferencesProps } from "@patternbase/core";

const { Text } = Typography;

export function References({
  references,
  onSelectReference,
  onRemoveReference,
  title = "References",
  variant = "list",
  showRelevance = true,
}: Readonly<ReferencesProps>) {
  const { token } = theme.useToken();
  const renderReference = (
    reference: ReferencesProps["references"][number],
  ) => (
    <Space
      orientation="vertical"
      size={6}
      style={{
        width: "100%",
        border:
          variant === "cards"
            ? `1px solid ${token.colorBorderSecondary}`
            : "none",
        borderRadius: variant === "cards" ? 8 : 0,
        padding: variant === "cards" ? 12 : 0,
        background: reference.selected
          ? "rgba(22,119,255,0.08)"
          : "transparent",
        cursor: onSelectReference ? "pointer" : "default",
      }}
      onClick={() => {
        onSelectReference?.(reference.id);
      }}
    >
      <Space style={{ width: "100%", justifyContent: "space-between" }}>
        <Space size={8}>
          <Text strong>{reference.title}</Text>
          {reference.type ? <Tag>{reference.type}</Tag> : null}
        </Space>
        {onRemoveReference ? (
          <Button
            variant="text"
            size="small"
            danger
            aria-label="Remove reference"
            icon={<DeleteOutlined aria-hidden="true" />}
            onClick={(e) => {
              e.stopPropagation();
              onRemoveReference(reference.id);
            }}
          />
        ) : null}
      </Space>
      {reference.location ? (
        <a
          href={reference.location}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: 12 }}
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <LinkOutlined aria-hidden="true" /> {reference.location}
        </a>
      ) : null}
      {reference.excerpt ? (
        <Text type="secondary" style={{ fontSize: 12 }}>
          {reference.excerpt}
        </Text>
      ) : null}
      {showRelevance && typeof reference.relevance === "number" ? (
        <Progress
          size="small"
          percent={Math.round(reference.relevance * 100)}
          showInfo={false}
        />
      ) : null}
    </Space>
  );

  return (
    <Card size="small" title={title}>
      {references.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : variant === "cards" ? (
        <Row gutter={12} role="list">
          {references.map((reference) => (
            <Col
              key={reference.id}
              xs={24}
              sm={12}
              role="listitem"
              style={{ marginBottom: 16 }}
            >
              {renderReference(reference)}
            </Col>
          ))}
        </Row>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {references.map((reference, index) => (
            <li
              key={reference.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom:
                  index < references.length - 1
                    ? `1px solid ${token.colorSplit}`
                    : "none",
              }}
            >
              {renderReference(reference)}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
