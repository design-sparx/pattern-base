import type { ChatWelcomeProps } from "@patternbase/core";

import {
  demoInitialCtaActions,
  demoSuggestions,
  demoTemplates,
} from "@/data/demo-data";

/**
 * Props behind the chat welcome preview in every UI library: the same
 * controlled props a real app would wire to its backend.
 */
export function useChatWelcomeDemo(): ChatWelcomeProps {
  return {
    title: "How can I help you today?",
    subtitle: "Pick a way to start, or ask anything below",
    actions: demoInitialCtaActions.slice(0, 2),
    onAction: () => undefined,
    suggestions: demoSuggestions.slice(0, 4),
    onSelectSuggestion: () => undefined,
    templates: demoTemplates.slice(0, 2),
    onSelectTemplate: () => undefined,
    model: "GPT-4",
  };
}
