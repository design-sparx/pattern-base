import type {
  AgentRunProgressProps,
  ControlCapability,
  FootprintEntry,
} from "@patternbase/core";
import { useState } from "react";

import {
  demoControls,
  demoFootprintEntries,
  demoSteps,
  demoVerificationClaims,
} from "@/data/demo-data";

/**
 * Local state behind the agent run progress preview in every UI library: the
 * same controlled props a real app would wire to its agent runtime.
 */
export function useAgentRunProgressDemo(): AgentRunProgressProps {
  const [controls, setControls] = useState<ControlCapability[]>(demoControls);
  const [entries, setEntries] =
    useState<FootprintEntry[]>(demoFootprintEntries);

  return {
    steps: demoSteps,
    claims: demoVerificationClaims,
    onRunVerification: () => undefined,
    onSelectClaim: () => undefined,
    controls,
    onToggleControl: (controlId, enabled) => {
      setControls((current) =>
        current.map((control) =>
          control.id === controlId ? { ...control, enabled } : control,
        ),
      );
    },
    entries,
    onClearEntries: () => {
      setEntries([]);
    },
  };
}
