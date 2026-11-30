import { PlusOutlined, TeamOutlined } from "@ant-design/icons";
import { Button, Card, Input, List, Space, Tag, Typography } from "antd";
import { useState } from "react";

import type { SharedVisionProps } from "@patternbase/core";

const { Text } = Typography;

const priorityColorMap = {
  high: "red",
  medium: "gold",
  low: "blue",
} as const;

type SharedVisionPartProps = Readonly<Omit<SharedVisionProps, "variant">>;

/** Shared by both parts; the Variants differ only in the context card title. */
function SharedVisionBody({
  participants,
  goals,
  context,
  onAddGoal,
  onSelectParticipant,
  title = "Shared Vision",
  contextTitle,
}: SharedVisionPartProps & { contextTitle: string }) {
  const [goalDraft, setGoalDraft] = useState("");

  return (
    <Card size="small" title={title}>
      <Space orientation="vertical" size={12} style={{ width: "100%" }}>
        <Space wrap>
          {participants.map((participant) => (
            <Tag
              key={participant.id}
              icon={<TeamOutlined aria-hidden="true" />}
              color={participant.isActive ? "green" : "default"}
              style={{ cursor: onSelectParticipant ? "pointer" : "default" }}
              onClick={() => {
                onSelectParticipant?.(participant.id);
              }}
            >
              {participant.name}
              {participant.role ? ` (${participant.role})` : ""}
            </Tag>
          ))}
        </Space>

        <Card size="small" type="inner" title="Goals">
          <List
            dataSource={goals}
            rowKey="id"
            renderItem={(goal) => (
              <List.Item>
                <Space>
                  <Text>{goal.text}</Text>
                  {goal.priority ? (
                    <Tag color={priorityColorMap[goal.priority]}>
                      {goal.priority}
                    </Tag>
                  ) : null}
                </Space>
              </List.Item>
            )}
          />
          {onAddGoal ? (
            <Space style={{ width: "100%", marginTop: 8 }}>
              <Input
                size="small"
                placeholder="Add shared goal..."
                value={goalDraft}
                onChange={(e) => {
                  setGoalDraft(e.target.value);
                }}
                onPressEnter={() => {
                  if (!goalDraft.trim()) return;
                  onAddGoal(goalDraft.trim());
                  setGoalDraft("");
                }}
              />
              <Button
                size="small"
                icon={<PlusOutlined aria-hidden="true" />}
                onClick={() => {
                  if (!goalDraft.trim()) return;
                  onAddGoal(goalDraft.trim());
                  setGoalDraft("");
                }}
              >
                Add
              </Button>
            </Space>
          ) : null}
        </Card>

        <Card size="small" type="inner" title={contextTitle}>
          <List
            size="small"
            dataSource={context}
            rowKey="id"
            renderItem={(item) => (
              <List.Item>
                <Space orientation="vertical" size={2}>
                  <Space>
                    <Text strong>{item.label}</Text>
                    {item.type ? <Tag>{item.type}</Tag> : null}
                  </Space>
                  <Text type="secondary">{item.value}</Text>
                </Space>
              </List.Item>
            )}
          />
        </Card>
      </Space>
    </Card>
  );
}

export function SharedVisionBoard(props: SharedVisionPartProps) {
  return <SharedVisionBody {...props} contextTitle="Shared Context" />;
}

export function SharedVisionCompact(props: SharedVisionPartProps) {
  return <SharedVisionBody {...props} contextTitle="Context" />;
}

export function SharedVision({
  variant = "board",
  ...props
}: Readonly<SharedVisionProps>) {
  if (variant === "compact") return <SharedVisionCompact {...props} />;
  return <SharedVisionBoard {...props} />;
}
