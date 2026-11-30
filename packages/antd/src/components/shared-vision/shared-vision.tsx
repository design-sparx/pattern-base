import { PlusOutlined, TeamOutlined } from "@ant-design/icons";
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

  const { token } = theme.useToken();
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
          {goals.length === 0 ? (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
          ) : (
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {goals.map((goal, index) => (
                <li
                  key={goal.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 0",
                    borderBottom:
                      index < goals.length - 1
                        ? `1px solid ${token.colorSplit}`
                        : "none",
                  }}
                >
                  <Space>
                    <Text>{goal.text}</Text>
                    {goal.priority ? (
                      <Tag color={priorityColorMap[goal.priority]}>
                        {goal.priority}
                      </Tag>
                    ) : null}
                  </Space>
                </li>
              ))}
            </ul>
          )}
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
          {context.length === 0 ? (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
          ) : (
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {context.map((item, index) => (
                <li
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px 16px",
                    borderBottom:
                      index < context.length - 1
                        ? `1px solid ${token.colorSplit}`
                        : "none",
                  }}
                >
                  <Space orientation="vertical" size={2}>
                    <Space>
                      <Text strong>{item.label}</Text>
                      {item.type ? <Tag>{item.type}</Tag> : null}
                    </Space>
                    <Text type="secondary">{item.value}</Text>
                  </Space>
                </li>
              ))}
            </ul>
          )}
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
