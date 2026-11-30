import { DeleteOutlined, EditOutlined, SaveOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  Empty,
  Input,
  Row,
  Space,
  Tag,
  theme,
  Typography,
} from "antd";
import { useState } from "react";

import type { MemoryProps } from "@patternbase/core";

const { Text } = Typography;

export function Memory({
  memories,
  onEditMemory,
  onDeleteMemory,
  title = "Memory",
  variant = "list",
  showTimestamps = true,
}: Readonly<MemoryProps>) {
  const { token } = theme.useToken();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftValue, setDraftValue] = useState("");

  const renderMemory = (memory: MemoryProps["memories"][number]) => {
    const isEditing = editingId === memory.id;
    return (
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
        }}
      >
        <Space style={{ width: "100%", justifyContent: "space-between" }}>
          <Space size={8}>
            <Text strong>{memory.label}</Text>
            {memory.category ? <Tag>{memory.category}</Tag> : null}
            {memory.locked ? <Tag color="orange">Locked</Tag> : null}
          </Space>
          <Space size={4}>
            {isEditing ? (
              <Button
                variant="text"
                size="small"
                icon={<SaveOutlined aria-hidden="true" />}
                onClick={() => {
                  onEditMemory(memory.id, draftValue);
                  setEditingId(null);
                  setDraftValue("");
                }}
              >
                Save
              </Button>
            ) : (
              <Button
                variant="text"
                size="small"
                icon={<EditOutlined aria-hidden="true" />}
                onClick={() => {
                  setEditingId(memory.id);
                  setDraftValue(memory.value);
                }}
              >
                Edit
              </Button>
            )}
            <Button
              variant="text"
              size="small"
              danger
              icon={<DeleteOutlined aria-hidden="true" />}
              disabled={memory.locked}
              onClick={() => {
                onDeleteMemory(memory.id);
              }}
            >
              Delete
            </Button>
          </Space>
        </Space>
        {isEditing ? (
          <Input.TextArea
            autoSize={{ minRows: 2, maxRows: 4 }}
            value={draftValue}
            onChange={(e) => {
              setDraftValue(e.target.value);
            }}
          />
        ) : (
          <Text type="secondary">{memory.value}</Text>
        )}
        {showTimestamps && memory.updatedAt ? (
          <Text type="secondary" style={{ fontSize: 12 }}>
            Updated: {memory.updatedAt.toLocaleString()}
          </Text>
        ) : null}
      </Space>
    );
  };

  return (
    <Card size="small" title={title}>
      {memories.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : variant === "cards" ? (
        <Row gutter={12} role="list">
          {memories.map((memory) => (
            <Col
              key={memory.id}
              xs={24}
              sm={12}
              role="listitem"
              style={{ marginBottom: 16 }}
            >
              {renderMemory(memory)}
            </Col>
          ))}
        </Row>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {memories.map((memory, index) => (
            <li
              key={memory.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom:
                  index < memories.length - 1
                    ? `1px solid ${token.colorSplit}`
                    : "none",
              }}
            >
              {renderMemory(memory)}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
