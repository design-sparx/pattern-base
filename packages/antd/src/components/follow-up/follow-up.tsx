import { Button, Empty, Space, Tag, theme, Typography } from "antd";

import type { FollowUpProps } from "@patternbase/core";

const { Text } = Typography;

export function FollowUp({
  followUps,
  onSelect,
  variant = "chip",
  title,
  maxVisible,
}: Readonly<FollowUpProps>) {
  const visible = maxVisible ? followUps.slice(0, maxVisible) : followUps;

  const { token } = theme.useToken();
  if (variant === "list") {
    return (
      <div>
        {title ? (
          <Text strong style={{ display: "block", marginBottom: 8 }}>
            {title}
          </Text>
        ) : null}
        {visible.length === 0 ? (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {visible.map((f, index) => (
              <li
                key={f.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 16px",
                  borderBottom:
                    index < visible.length - 1
                      ? `1px solid ${token.colorSplit}`
                      : "none",
                  cursor: "pointer",
                }}
                onClick={() => {
                  onSelect(f);
                }}
              >
                {f.icon ? (
                  <span style={{ marginRight: 8 }}>{f.icon}</span>
                ) : null}
                {f.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  if (variant === "button") {
    return (
      <div>
        {title ? (
          <Text strong style={{ display: "block", marginBottom: 8 }}>
            {title}
          </Text>
        ) : null}
        <Space wrap>
          {visible.map((f) => (
            <Button
              key={f.id}
              variant="dashed"
              size="small"
              onClick={() => {
                onSelect(f);
              }}
            >
              {f.icon ? <span style={{ marginRight: 4 }}>{f.icon}</span> : null}
              {f.text}
            </Button>
          ))}
        </Space>
      </div>
    );
  }

  return (
    <div>
      {title ? (
        <Text strong style={{ display: "block", marginBottom: 8 }}>
          {title}
        </Text>
      ) : null}
      <Space wrap>
        {visible.map((f) => (
          <Tag
            key={f.id}
            color="blue"
            style={{ cursor: "pointer", padding: "4px 12px" }}
            onClick={() => {
              onSelect(f);
            }}
          >
            {f.icon ? <span style={{ marginRight: 4 }}>{f.icon}</span> : null}
            {f.text}
          </Tag>
        ))}
      </Space>
    </div>
  );
}
