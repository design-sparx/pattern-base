import { Button, Card, List, Space, Tag, Typography } from "antd";

import type { DraftModeProps } from "@patternbase/core";

const { Text } = Typography;

type DraftModePartProps = Readonly<Omit<DraftModeProps, "variant">>;

/** Shared by both parts; the Variants differ only in each row's left offset. */
function DraftModeBody({
  drafts,
  activeDraftId,
  onSelectDraft,
  onRevertToDraft,
  onBranchFromDraft,
  title = "Draft Mode",
  offset,
}: DraftModePartProps & { offset: (draftNumber: number) => number }) {
  return (
    <Card title={title} size="small">
      <List
        dataSource={drafts}
        rowKey="id"
        renderItem={(draft) => (
          <List.Item
            style={{
              cursor: "pointer",
              background:
                activeDraftId === draft.id
                  ? "rgba(22,119,255,0.08)"
                  : "transparent",
              borderRadius: 6,
              paddingInline: 8,
              marginLeft: offset(draft.number),
            }}
            onClick={() => {
              onSelectDraft(draft.id);
            }}
            actions={[
              <Button
                key={`revert-${draft.id}`}
                size="small"
                variant="text"
                onClick={(e) => {
                  e.stopPropagation();
                  onRevertToDraft(draft.id);
                }}
              >
                Revert
              </Button>,
              onBranchFromDraft ? (
                <Button
                  key={`branch-${draft.id}`}
                  size="small"
                  variant="text"
                  onClick={(e) => {
                    e.stopPropagation();
                    onBranchFromDraft(draft.id);
                  }}
                >
                  Branch
                </Button>
              ) : null,
            ].filter(Boolean)}
          >
            <Space orientation="vertical" size={2}>
              <Space>
                <Text strong>
                  {draft.label ?? `Draft ${String(draft.number)}`}
                </Text>
                {activeDraftId === draft.id ? (
                  <Tag color="blue">Active</Tag>
                ) : null}
              </Space>
              {draft.preview ? (
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {draft.preview}
                </Text>
              ) : null}
            </Space>
          </List.Item>
        )}
      />
    </Card>
  );
}

export function DraftModeList(props: DraftModePartProps) {
  return <DraftModeBody {...props} offset={() => 0} />;
}

export function DraftModeTimeline(props: DraftModePartProps) {
  return <DraftModeBody {...props} offset={(n) => Math.max(n - 1, 0) * 8} />;
}

export function DraftMode({
  variant = "list",
  ...props
}: Readonly<DraftModeProps>) {
  if (variant === "timeline") return <DraftModeTimeline {...props} />;
  return <DraftModeList {...props} />;
}
