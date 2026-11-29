import type { ChatResponseProps } from "@patternbase/core";
import { useState } from "react";

import { demoCitations, demoFollowUps, demoSteps } from "@/data/demo-data";

/**
 * Local state behind the chat response preview in every UI library: the same
 * controlled props a real app would wire to its backend.
 */
export function useChatResponseDemo(): ChatResponseProps {
  const [isRegenerating, setIsRegenerating] = useState(false);

  return {
    content:
      "React components are reusable pieces of UI. Each one takes props and returns the markup to show, so you can build a page by composing small parts.",
    steps: demoSteps,
    citations: demoCitations,
    onRegenerate: () => {
      setIsRegenerating(true);
      setTimeout(() => {
        setIsRegenerating(false);
      }, 1200);
    },
    isRegenerating,
    caveat: "AI can make mistakes. Check important information.",
    followUps: demoFollowUps,
    onSelectFollowUp: () => undefined,
  };
}
