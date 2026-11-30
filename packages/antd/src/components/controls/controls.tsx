import {
  Card,
  Col,
  Empty,
  Row,
  Space,
  Switch,
  Tag,
  theme,
  Typography,
} from "antd";

import type { ControlsProps } from "@patternbase/core";

const { Text } = Typography;

const statusColorMap = {
  active: "green",
  disabled: "default",
  restricted: "orange",
} as const;

export function Controls({
  controls,
  onToggleControl,
  title = "Controls",
  variant = "list",
  showStatus = true,
}: Readonly<ControlsProps>) {
  const { token } = theme.useToken();
  const renderControl = (control: ControlsProps["controls"][number]) => (
    <Space
      orientation="vertical"
      size={4}
      style={{
        width: "100%",
        border:
          variant === "cards"
            ? `1px solid ${token.colorBorderSecondary}`
            : "none",
        borderRadius: variant === "cards" ? 8 : 0,
        padding: variant === "cards" ? 12 : 0,
      }}
    >
      <Space style={{ width: "100%", justifyContent: "space-between" }}>
        <Space size={8}>
          <Text strong>{control.label}</Text>
          {showStatus && control.status ? (
            <Tag color={statusColorMap[control.status]}>{control.status}</Tag>
          ) : null}
        </Space>
        <Switch
          size="small"
          checked={control.enabled}
          disabled={control.locked}
          onChange={(checked) => {
            onToggleControl(control.id, checked);
          }}
        />
      </Space>
      {control.description ? (
        <Text type="secondary">{control.description}</Text>
      ) : null}
    </Space>
  );

  return (
    <Card title={title} size="small">
      {controls.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : variant === "cards" ? (
        <Row gutter={12} role="list">
          {controls.map((control) => (
            <Col
              key={control.id}
              xs={24}
              sm={12}
              role="listitem"
              style={{ marginBottom: 16 }}
            >
              {renderControl(control)}
            </Col>
          ))}
        </Row>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {controls.map((control, index) => (
            <li
              key={control.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom:
                  index < controls.length - 1
                    ? `1px solid ${token.colorSplit}`
                    : "none",
              }}
            >
              {renderControl(control)}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
