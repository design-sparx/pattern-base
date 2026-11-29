import type { AgentWorkspaceProps } from "@patternbase/core";

import { useAgentMemoryPanelDemo } from "./agent-memory-panel-demo";
import { useAgentPlanReviewDemo } from "./agent-plan-review-demo";
import { useAgentRunProgressDemo } from "./agent-run-progress-demo";

/**
 * Local state behind the agent workspace preview in every UI library: the
 * three blocks' demo props under one task.
 */
export function useAgentWorkspaceDemo(): AgentWorkspaceProps {
  return {
    taskTitle: "Summarise Q3 results for the board",
    planReview: useAgentPlanReviewDemo(),
    runProgress: useAgentRunProgressDemo(),
    memoryPanel: useAgentMemoryPanelDemo(),
  };
}
