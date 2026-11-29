import { ActionIcon, Group, Tooltip } from "@mantine/core";

import type { ReactNode } from "react";

import type { InlineActionProps } from "@patternbase/core";

function getActionColor(type: string | undefined): string {
  if (type === "danger") return "red";
  if (type === "primary") return "violet";
  return "gray";
}

function renderIcon(icon: ReactNode, iconSize: number): ReactNode {
  if (typeof icon === "string") {
    return <span style={{ fontSize: iconSize }}>{icon}</span>;
  }
  if (icon) return icon;
  return <span style={{ fontSize: iconSize }}>·</span>;
}

export function InlineAction({
  actions,
  onAction,
  size = "medium",
}: InlineActionProps) {
  const iconSize = size === "small" ? 12 : 14;
  const actionIconSize = size === "small" ? "sm" : "md";

  return (
    <Group gap={4}>
      {actions.map((action) => (
        <Tooltip key={action.id} label={action.label} withArrow>
          <ActionIcon
            variant={action.type === "primary" ? "light" : "subtle"}
            color={getActionColor(action.type)}
            size={actionIconSize}
            onClick={() => {
              onAction(action.id);
            }}
          >
            {renderIcon(action.icon, iconSize)}
          </ActionIcon>
        </Tooltip>
      ))}
    </Group>
  );
}
