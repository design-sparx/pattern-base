import { DeleteOutlined, ExportOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Empty,
  Space,
  Table,
  Tag,
  theme,
  Typography,
} from "antd";

import type { DataOwnershipProps } from "@patternbase/core";

const { Text } = Typography;

type DataOwnershipPartProps = Readonly<Omit<DataOwnershipProps, "variant">>;

/** Shared header actions; unexported so each part works when copied alone. */
function DataOwnershipHeader({
  title,
  onExport,
  onDeleteAll,
}: Pick<DataOwnershipPartProps, "title" | "onExport" | "onDeleteAll">) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
      }}
    >
      {title ? <Text strong>{title}</Text> : null}
      <Space>
        {onExport ? (
          <Button
            size="small"
            icon={<ExportOutlined aria-hidden="true" />}
            onClick={onExport}
          >
            Export data
          </Button>
        ) : null}
        {onDeleteAll ? (
          <Button size="small" danger onClick={onDeleteAll}>
            Delete all
          </Button>
        ) : null}
      </Space>
    </div>
  );
}

export function DataOwnershipList({
  items,
  onDelete,
  onExport,
  onDeleteAll,
  title,
}: DataOwnershipPartProps) {
  const { token } = theme.useToken();
  return (
    <Card size="small">
      <DataOwnershipHeader
        title={title}
        onExport={onExport}
        onDeleteAll={onDeleteAll}
      />

      {items.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {items.map((item, index) => (
            <li
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 16px",
                borderBottom:
                  index < items.length - 1
                    ? `1px solid ${token.colorSplit}`
                    : "none",
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ marginBottom: 4 }}>
                  <Text style={{ fontSize: 13 }}>{item.dataType}</Text>
                </div>
                <div style={{ color: token.colorTextDescription }}>
                  {item.description ? (
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {item.description}
                    </Text>
                  ) : null}
                  {item.retention ? (
                    <div style={{ marginTop: 4 }}>
                      <Tag>Retention: {item.retention}</Tag>
                    </div>
                  ) : null}
                </div>
              </div>
              {item.deletable && onDelete ? (
                <div
                  style={{
                    flex: "0 0 auto",
                    marginInlineStart: 48,
                    paddingInlineEnd: 8,
                  }}
                >
                  <Button
                    variant="text"
                    danger
                    size="small"
                    aria-label="Delete"
                    icon={<DeleteOutlined aria-hidden="true" />}
                    onClick={() => {
                      onDelete(item.id);
                    }}
                  />
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function DataOwnershipTable({
  items,
  onDelete,
  onExport,
  onDeleteAll,
  title,
}: DataOwnershipPartProps) {
  return (
    <Card size="small">
      <DataOwnershipHeader
        title={title}
        onExport={onExport}
        onDeleteAll={onDeleteAll}
      />

      <Table
        size="small"
        pagination={false}
        rowKey="id"
        dataSource={items}
        columns={[
          {
            title: "Data Type",
            key: "dataType",
            render: (_, item) => (
              <Space orientation="vertical" size={0}>
                <Text style={{ fontSize: 13 }}>{item.dataType}</Text>
                {item.description ? (
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {item.description}
                  </Text>
                ) : null}
              </Space>
            ),
          },
          {
            title: "Retention",
            key: "retention",
            render: (_, item) =>
              item.retention ? <Tag>{item.retention}</Tag> : null,
          },
          {
            title: "",
            key: "actions",
            render: (_, item) =>
              item.deletable && onDelete ? (
                <Button
                  variant="text"
                  danger
                  size="small"
                  aria-label="Delete"
                  icon={<DeleteOutlined aria-hidden="true" />}
                  onClick={() => {
                    onDelete(item.id);
                  }}
                />
              ) : null,
          },
        ]}
      />
    </Card>
  );
}

/** The "card" variant renders the list. */
export function DataOwnership({
  variant = "list",
  ...props
}: Readonly<DataOwnershipProps>) {
  if (variant === "table") return <DataOwnershipTable {...props} />;
  return <DataOwnershipList {...props} />;
}
