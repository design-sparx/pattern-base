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
  const { token } = theme.useToken();
  return (
    <Card title={title} size="small">
      {drafts.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {drafts.map((draft, index) => (
            <li
              key={draft.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 8px",
                borderBottom:
                  index < drafts.length - 1
                    ? `1px solid ${token.colorSplit}`
                    : "none",
                cursor: "pointer",
                background:
                  activeDraftId === draft.id
                    ? "rgba(22,119,255,0.08)"
                    : "transparent",
                borderRadius: 6,
                marginLeft: offset(draft.number),
              }}
              onClick={() => {
                onSelectDraft(draft.id);
              }}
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
              <Space
                size={0}
                separator={<Divider orientation="vertical" />}
                style={{
                  flex: "0 0 auto",
                  marginInlineStart: 48,
                  paddingInlineEnd: 8,
                }}
              >
                <Button
                  size="small"
                  variant="text"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRevertToDraft(draft.id);
                  }}
                >
                  Revert
                </Button>
                {onBranchFromDraft ? (
                  <Button
                    size="small"
                    variant="text"
                    onClick={(e) => {
                      e.stopPropagation();
                      onBranchFromDraft(draft.id);
                    }}
                  >
                    Branch
                  </Button>
                ) : null}
              </Space>
            </li>
          ))}
        </ul>
      )}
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
