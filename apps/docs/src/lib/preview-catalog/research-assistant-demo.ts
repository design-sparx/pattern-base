import type { ResearchAssistantProps } from "@patternbase/core";

import { useResearchAnswerDemo } from "./research-answer-demo";
import { useResearchQueryBarDemo } from "./research-query-bar-demo";
import { useResearchSourcesDemo } from "./research-sources-demo";

/**
 * Local state behind the research assistant preview in every UI library: the
 * three blocks' demo props side by side.
 */
export function useResearchAssistantDemo(): ResearchAssistantProps {
  return {
    queryBar: useResearchQueryBarDemo(),
    answer: useResearchAnswerDemo(),
    sources: useResearchSourcesDemo(),
  };
}
