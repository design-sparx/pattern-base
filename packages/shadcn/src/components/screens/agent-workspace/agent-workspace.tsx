import type { AgentWorkspaceProps } from "@patternbase/core";

import { AgentMemoryPanel } from "../../blocks/agent-memory-panel/agent-memory-panel";
import { AgentPlanReview } from "../../blocks/agent-plan-review/agent-plan-review";
import { AgentRunProgress } from "../../blocks/agent-run-progress/agent-run-progress";

import { ScrollArea } from "@/components/ui/scroll-area";

export function AgentWorkspace({
  taskTitle,
  planReview,
  runProgress,
  memoryPanel,
}: AgentWorkspaceProps) {
  // Container queries style descendants, never the container itself, so the
  // column switch lives on the inner wrapper.
  return (
    <div className="@container h-full min-h-0 w-full">
      <ScrollArea className="h-full">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 p-4">
          <h2 className="text-lg font-semibold">{taskTitle}</h2>
          <div className="@[60rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_20rem] grid grid-cols-1 items-start gap-6">
            <AgentPlanReview {...planReview} />
            <AgentRunProgress {...runProgress} />
            <AgentMemoryPanel {...memoryPanel} />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
