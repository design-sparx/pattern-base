import { Button, Card, Empty, Space, Tag, theme, Typography } from "antd";

import type { BranchesProps } from "@patternbase/core";

const { Text } = Typography;

type BranchesPartProps = Readonly<Omit<BranchesProps, "variant">>;

/** Shared by both parts; the Variants differ only in each row's left offset. */
function BranchesBody({
  branches,
  activeBranchId,
  onSelectBranch,
  onCreateBranch,
  title = "Branches",
  offset,
}: BranchesPartProps & { offset: (depth?: number) => number }) {
  const { token } = theme.useToken();
  return (
    <Card size="small" title={title}>
      {branches.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {branches.map((branch, index) => (
            <li
              key={branch.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 8px",
                borderBottom:
                  index < branches.length - 1
                    ? `1px solid ${token.colorSplit}`
                    : "none",
                cursor: "pointer",
                background:
                  activeBranchId === branch.id
                    ? "rgba(22,119,255,0.08)"
                    : "transparent",
                borderRadius: 6,
                marginLeft: offset(branch.depth),
              }}
              onClick={() => {
                onSelectBranch(branch.id);
              }}
            >
              <Space orientation="vertical" size={2}>
                <Space>
                  <Text strong>{branch.label}</Text>
                  {activeBranchId === branch.id ? (
                    <Tag color="blue">Active</Tag>
                  ) : null}
                </Space>
                {branch.preview ? (
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {branch.preview}
                  </Text>
                ) : null}
              </Space>
              <div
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
                    onCreateBranch(branch.id);
                  }}
                >
                  Branch
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function BranchesTree(props: BranchesPartProps) {
  return <BranchesBody {...props} offset={(depth) => (depth ?? 0) * 16} />;
}

export function BranchesList(props: BranchesPartProps) {
  return <BranchesBody {...props} offset={() => 0} />;
}

export function Branches({
  variant = "tree",
  ...props
}: Readonly<BranchesProps>) {
  if (variant === "list") return <BranchesList {...props} />;
  return <BranchesTree {...props} />;
}
