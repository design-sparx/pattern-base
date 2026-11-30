import { SafetyCertificateOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Empty,
  Progress,
  Space,
  Tag,
  theme,
  Typography,
} from "antd";

import type { VerificationProps } from "@patternbase/core";

const { Text } = Typography;

const statusColorMap = {
  verified: "green",
  uncertain: "gold",
  disputed: "red",
} as const;

export function Verification({
  claims,
  onRunVerification,
  onSelectClaim,
  title = "Verification",
  showSources = true,
  variant = "list",
}: Readonly<VerificationProps>) {
  const { token } = theme.useToken();
  if (variant === "inline") {
    return (
      <Space orientation="vertical" size={8} style={{ width: "100%" }}>
        <Space>
          <Text strong>{title}</Text>
          {onRunVerification ? (
            <Button
              size="small"
              icon={<SafetyCertificateOutlined aria-hidden="true" />}
              onClick={onRunVerification}
            >
              Verify
            </Button>
          ) : null}
        </Space>
        {claims.map((claim) => (
          <Text key={claim.id} type="secondary">
            {claim.text} ({Math.round(claim.confidence * 100)}%)
          </Text>
        ))}
      </Space>
    );
  }

  const renderSource = (claim: (typeof claims)[number]) => {
    if (!claim.source) return null;
    if (claim.url) {
      return (
        <a
          href={claim.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.stopPropagation();
          }}
          style={{ fontSize: 12 }}
        >
          Source: {claim.source}
        </a>
      );
    }
    return (
      <Text type="secondary" style={{ fontSize: 12 }}>
        Source: {claim.source}
      </Text>
    );
  };

  return (
    <Card
      size="small"
      title={title}
      extra={
        onRunVerification ? (
          <Button
            size="small"
            icon={<SafetyCertificateOutlined aria-hidden="true" />}
            onClick={onRunVerification}
          >
            Run Verification
          </Button>
        ) : null
      }
    >
      {claims.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {claims.map((claim, index) => (
            <li
              key={claim.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom:
                  index < claims.length - 1
                    ? `1px solid ${token.colorSplit}`
                    : "none",
                cursor: onSelectClaim ? "pointer" : "default",
              }}
              onClick={() => {
                onSelectClaim?.(claim.id);
              }}
            >
              <Space orientation="vertical" size={6} style={{ width: "100%" }}>
                <Space>
                  <Text>{claim.text}</Text>
                  {claim.status ? (
                    <Tag color={statusColorMap[claim.status]}>
                      {claim.status}
                    </Tag>
                  ) : null}
                </Space>
                <Progress
                  percent={Math.round(claim.confidence * 100)}
                  size="small"
                />
                {showSources ? renderSource(claim) : null}
              </Space>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
