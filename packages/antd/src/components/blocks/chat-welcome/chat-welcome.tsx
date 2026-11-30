import { Flex } from "antd";

import type { ChatWelcomeProps } from "@patternbase/core";

import { Disclosure } from "../../disclosure/disclosure";
import { InitialCta } from "../../initial-cta/initial-cta";
import { Suggestions } from "../../suggestions/suggestions";
import { Templates } from "../../templates/templates";

export function ChatWelcome({
  title,
  subtitle,
  actions,
  onAction,
  suggestions,
  onSelectSuggestion,
  templates,
  onSelectTemplate,
  model,
}: ChatWelcomeProps) {
  return (
    <Flex vertical gap="large">
      <InitialCta
        title={title}
        subtitle={subtitle}
        actions={actions}
        onAction={onAction}
      />
      <Suggestions
        suggestions={suggestions}
        onSelect={onSelectSuggestion}
        variant="chip"
      />
      <Templates templates={templates} onSelect={onSelectTemplate} />
      <Disclosure variant="inline" type="ai-generated" model={model} />
    </Flex>
  );
}
