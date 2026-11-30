import {
  Button,
  Card,
  Empty,
  Input,
  Space,
  Tag,
  theme,
  Typography,
} from "antd";
import { useMemo, useState } from "react";

import type { SavedStylesProps } from "@patternbase/core";

const { Text } = Typography;

export function SavedStyles({
  styles,
  selectedStyleId,
  onSelectStyle,
  onSaveStyle,
  onDeleteStyle,
  title = "Saved Styles",
  variant = "list",
  maxVisible,
}: Readonly<SavedStylesProps>) {
  const [name, setName] = useState("");
  const visibleStyles = useMemo(
    () => (maxVisible ? styles.slice(0, maxVisible) : styles),
    [maxVisible, styles],
  );

  const saveDisabled = !name.trim();

  const { token } = theme.useToken();
  if (variant === "cards") {
    return (
      <Card size="small" title={title}>
        <Space orientation="vertical" style={{ width: "100%" }} size={10}>
          <Space.Compact style={{ width: "100%" }}>
            <Input
              placeholder="Save current style as..."
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
            <Button
              variant="solid"
              disabled={saveDisabled}
              onClick={() => {
                onSaveStyle(name.trim());
                setName("");
              }}
            >
              Save
            </Button>
          </Space.Compact>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
              gap: 8,
            }}
          >
            {visibleStyles.map((style) => (
              <Card
                key={style.id}
                size="small"
                style={{
                  cursor: "pointer",
                  borderColor:
                    selectedStyleId === style.id ? "#1677ff" : undefined,
                }}
                onClick={() => {
                  onSelectStyle(style.id);
                }}
              >
                <Space
                  orientation="vertical"
                  size={2}
                  style={{ width: "100%" }}
                >
                  <Space>
                    <Text strong>{style.name}</Text>
                    {style.isDefault ? <Tag color="blue">Default</Tag> : null}
                  </Space>
                  {style.description ? (
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {style.description}
                    </Text>
                  ) : null}
                  {onDeleteStyle && !style.isDefault ? (
                    <Button
                      size="small"
                      danger
                      variant="text"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteStyle(style.id);
                      }}
                    >
                      Delete
                    </Button>
                  ) : null}
                </Space>
              </Card>
            ))}
          </div>
        </Space>
      </Card>
    );
  }

  return (
    <Card size="small" title={title}>
      <Space orientation="vertical" style={{ width: "100%" }} size={10}>
        <Space.Compact style={{ width: "100%" }}>
          <Input
            placeholder="Save current style as..."
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
          <Button
            variant="solid"
            disabled={saveDisabled}
            onClick={() => {
              onSaveStyle(name.trim());
              setName("");
            }}
          >
            Save
          </Button>
        </Space.Compact>

        {visibleStyles.length === 0 ? (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {visibleStyles.map((style, index) => (
              <li
                key={style.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 8px",
                  borderBottom:
                    index < visibleStyles.length - 1
                      ? `1px solid ${token.colorSplit}`
                      : "none",
                  cursor: "pointer",
                  background:
                    selectedStyleId === style.id
                      ? "rgba(22,119,255,0.08)"
                      : "transparent",
                  borderRadius: 6,
                }}
                onClick={() => {
                  onSelectStyle(style.id);
                }}
              >
                <Space orientation="vertical" size={2}>
                  <Space>
                    <Text strong>{style.name}</Text>
                    {style.isDefault ? <Tag color="blue">Default</Tag> : null}
                  </Space>
                  {style.description ? (
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {style.description}
                    </Text>
                  ) : null}
                </Space>
                {onDeleteStyle && !style.isDefault ? (
                  <div
                    style={{
                      flex: "0 0 auto",
                      marginInlineStart: 48,
                      paddingInlineEnd: 8,
                    }}
                  >
                    <Button
                      size="small"
                      danger
                      variant="text"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteStyle(style.id);
                      }}
                    >
                      Delete
                    </Button>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </Space>
    </Card>
  );
}
