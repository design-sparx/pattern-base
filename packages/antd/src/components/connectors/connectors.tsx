import {
  Button,
  Card,
  Divider,
  Empty,
  Space,
  Tag,
  theme,
  Typography,
} from "antd";

import type { ConnectorsProps } from "@patternbase/core";

const { Text } = Typography;

const statusColorMap = {
  connected: "green",
  syncing: "blue",
  error: "red",
  disconnected: "default",
} as const;

export function Connectors({
  sources,
  onConnect,
  onDisconnect,
  onSync,
  title = "Connectors",
}: ConnectorsProps) {
  const { token } = theme.useToken();
  return (
    <Card title={title} size="small">
      {sources.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {sources.map((source, index) => {
            const isConnected = source.status === "connected";
            const isSyncing = source.status === "syncing";
            return (
              <li
                key={source.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom:
                    index < sources.length - 1
                      ? `1px solid ${token.colorSplit}`
                      : "none",
                }}
              >
                <Space orientation="vertical" size={2}>
                  <Space size={8}>
                    <Text strong>{source.name}</Text>
                    {source.type ? <Tag>{source.type}</Tag> : null}
                    <Tag color={statusColorMap[source.status]}>
                      {source.status}
                    </Tag>
                  </Space>
                  {source.description ? (
                    <Text type="secondary">{source.description}</Text>
                  ) : null}
                  {source.lastSyncedAt ? (
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Last synced: {source.lastSyncedAt.toLocaleString()}
                    </Text>
                  ) : null}
                </Space>
                <Space
                  size={0}
                  separator={<Divider orientation="vertical" />}
                  style={{
                    flex: "0 0 auto",
                    marginInlineStart: 48,
                    paddingInlineEnd: 8,
                  }}
                >
                  {isConnected ? (
                    <Button
                      size="small"
                      onClick={() => {
                        onDisconnect(source.id);
                      }}
                    >
                      Disconnect
                    </Button>
                  ) : (
                    <Button
                      variant="solid"
                      size="small"
                      onClick={() => {
                        onConnect(source.id);
                      }}
                    >
                      Connect
                    </Button>
                  )}
                  {onSync && isConnected ? (
                    <Button
                      size="small"
                      loading={isSyncing}
                      onClick={() => {
                        onSync(source.id);
                      }}
                    >
                      Sync
                    </Button>
                  ) : null}
                </Space>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
