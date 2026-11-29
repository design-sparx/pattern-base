import type {
  AgentPlanReviewProps,
  ControlCapability,
} from "@patternbase/core";
import { useState } from "react";

import {
  demoActionPlanSteps,
  demoControls,
  demoCostBreakdown,
} from "@/data/demo-data";

/**
 * Local state behind the agent plan review preview in every UI library: the
 * same controlled props a real app would wire to its agent runtime.
 */
export function useAgentPlanReviewDemo(): AgentPlanReviewProps {
  const [controls, setControls] = useState<ControlCapability[]>(demoControls);

  return {
    steps: demoActionPlanSteps.map((step) => ({
      ...step,
      status: "pending" as const,
    })),
    breakdown: demoCostBreakdown,
    consentItems: [
      {
        id: "browse",
        label: "Browse the web",
        description: "Open pages to look up facts",
        required: true,
        defaultChecked: true,
      },
      {
        id: "files",
        label: "Edit files in this workspace",
        description: "Create and change files while it works",
      },
      {
        id: "email",
        label: "Send email for me",
        description: "Share the finished report with your team",
      },
    ],
    onApprove: () => undefined,
    onReject: () => undefined,
    controls,
    onToggleControl: (controlId, enabled) => {
      setControls((current) =>
        current.map((control) =>
          control.id === controlId ? { ...control, enabled } : control,
        ),
      );
    },
  };
}
