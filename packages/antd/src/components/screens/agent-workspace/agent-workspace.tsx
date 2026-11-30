import { Flex, Typography } from "antd";
import { type RefObject, useEffect, useRef, useState } from "react";

import type { AgentWorkspaceProps } from "@patternbase/core";

import { AgentMemoryPanel } from "../../blocks/agent-memory-panel/agent-memory-panel";
import { AgentPlanReview } from "../../blocks/agent-plan-review/agent-plan-review";
import { AgentRunProgress } from "../../blocks/agent-run-progress/agent-run-progress";

/** Container width from which the three blocks sit side by side. */
const WIDE_FROM = 960;

/** The width of the element behind `ref`, kept current as it resizes. */
function useContainerWidth(ref: RefObject<HTMLElement | null>): number {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    setWidth(element.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref]);
  return width;
}

export function AgentWorkspace({
  taskTitle,
  planReview,
  runProgress,
  memoryPanel,
}: AgentWorkspaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useContainerWidth(ref) >= WIDE_FROM;

  return (
    <div
      ref={ref}
      style={{ height: "100%", width: "100%", minHeight: 0, overflowY: "auto" }}
    >
      <Flex
        vertical
        gap="middle"
        style={{ maxWidth: 1152, margin: "0 auto", padding: 16 }}
      >
        <Typography.Title level={4} style={{ margin: 0 }}>
          {taskTitle}
        </Typography.Title>
        <div
          style={{
            display: "grid",
            gap: 24,
            alignItems: "start",
            gridTemplateColumns: wide
              ? "minmax(0, 1fr) minmax(0, 1fr) 20rem"
              : "minmax(0, 1fr)",
          }}
        >
          <AgentPlanReview {...planReview} />
          <AgentRunProgress {...runProgress} />
          <AgentMemoryPanel {...memoryPanel} />
        </div>
      </Flex>
    </div>
  );
}
