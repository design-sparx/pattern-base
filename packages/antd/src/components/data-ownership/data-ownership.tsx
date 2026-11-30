import { DeleteOutlined, ExportOutlined } from "@ant-design/icons";
import { Button, Card, List, Space, Table, Tag, Typography } from "antd";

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
  return (
    <Card size="small">
      <DataOwnershipHeader
        title={title}
        onExport={onExport}
        onDeleteAll={onDeleteAll}
      />

      <List
        size="small"
        dataSource={items}
        renderItem={(item) => (
          <List.Item
            actions={
              item.deletable && onDelete
                ? [
                    <Button
                      key="delete"
                      variant="text"
                      danger
                      size="small"
                      aria-label="Delete"
                      icon={<DeleteOutlined aria-hidden="true" />}
                      onClick={() => {
                        onDelete(item.id);
                      }}
                    />,
                  ]
                : undefined
            }
          >
            <List.Item.Meta
              title={<Text style={{ fontSize: 13 }}>{item.dataType}</Text>}
              description={
                <div>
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
              }
            />
          </List.Item>
        )}
      />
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
