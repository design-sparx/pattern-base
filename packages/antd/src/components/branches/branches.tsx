import { Button, Card, List, Space, Tag, Typography } from "antd";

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
  return (
    <Card size="small" title={title}>
      <List
        dataSource={branches}
        rowKey="id"
        renderItem={(branch) => (
          <List.Item
            style={{
              cursor: "pointer",
              background:
                activeBranchId === branch.id
                  ? "rgba(22,119,255,0.08)"
                  : "transparent",
              borderRadius: 6,
              paddingInline: 8,
              marginLeft: offset(branch.depth),
            }}
            onClick={() => {
              onSelectBranch(branch.id);
            }}
            actions={[
              <Button
                key={`branch-${branch.id}`}
                size="small"
                variant="text"
                onClick={(e) => {
                  e.stopPropagation();
                  onCreateBranch(branch.id);
                }}
              >
                Branch
              </Button>,
            ]}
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
          </List.Item>
        )}
      />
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
