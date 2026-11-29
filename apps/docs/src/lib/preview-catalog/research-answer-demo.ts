import type { ResearchAnswerProps } from "@patternbase/core";
import { useState } from "react";

import {
  demoCitations,
  demoFollowUps,
  demoSynthesisInsights,
  demoSynthesisSources,
} from "@/data/demo-data";

/**
 * Local state behind the research answer preview in every UI library: the
 * same controlled props a real app would wire to its research model.
 */
export function useResearchAnswerDemo(): ResearchAnswerProps {
  const [isProcessing, setIsProcessing] = useState(false);

  return {
    sources: demoSynthesisSources,
    insights: demoSynthesisInsights,
    onSourceClick: () => undefined,
    onRegenerate: () => {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
      }, 1200);
    },
    isProcessing,
    citations: demoCitations,
    caveat:
      "Adoption figures come from surveys of large companies and may not reflect smaller teams. Two of the three sources are industry analysts.",
    followUps: demoFollowUps,
    onSelectFollowUp: () => undefined,
  };
}
