import type { WritingInlineToolbarProps } from "@patternbase/core";
import { useState } from "react";

import {
  demoInlineActions,
  demoRestyleOptions,
  demoTransformContent,
  demoTransformOptions,
} from "@/data/demo-data";

const transformed: Record<string, string> = {
  formal:
    "React is a JavaScript library for constructing user interfaces, enabling the composition of complex interfaces from small, isolated units called components.",
  casual:
    "React is a JavaScript library for building UIs. You put big interfaces together from small, separate bits of code called components.",
  shorter: "React builds user interfaces from small, isolated components.",
  longer:
    "React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called components, each of which owns its markup, its logic and its state, and can be reused wherever it is needed.",
};

const restyled: Record<string, string> = {
  formal:
    "React is a JavaScript library for the construction of user interfaces from discrete components.",
  casual:
    "React is a handy JavaScript library for building UIs out of small pieces.",
  technical:
    "React is a declarative, component-based JavaScript library that renders UI as a function of state.",
  creative:
    "Think of React as a box of building blocks: snap small components together and a whole interface appears.",
};

const demoExpanded =
  "React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called components, and it keeps what you see in step with your data.";

/**
 * Local state behind the writing inline toolbar preview in every UI library:
 * the same controlled props a real app would wire to its model.
 */
export function useWritingInlineToolbarDemo(): WritingInlineToolbarProps {
  const [transformedText, setTransformedText] = useState<string>();
  const [expandedText, setExpandedText] = useState<string>();
  const [restyledText, setRestyledText] = useState<string>();

  return {
    selectedText: demoTransformContent,
    actions: demoInlineActions,
    onAction: () => undefined,
    transformOptions: demoTransformOptions,
    onTransform: (optionId) => {
      setTransformedText(transformed[optionId]);
    },
    transformedText,
    onExpand: () => {
      setExpandedText(demoExpanded);
    },
    expandedText,
    summary: "React builds interfaces out of small, reusable components.",
    onRegenerateSummary: () => undefined,
    onCopySummary: () => undefined,
    restyleOptions: demoRestyleOptions,
    onRestyle: (optionId) => {
      setRestyledText(restyled[optionId]);
    },
    restyledText,
  };
}
