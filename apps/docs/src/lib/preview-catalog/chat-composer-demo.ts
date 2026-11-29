import type { ChatComposerProps } from "@patternbase/core";
import { useState } from "react";

import { demoAttachments, demoModels, demoModes } from "@/data/demo-data";

/**
 * Local state behind the chat composer preview in every UI library: the same
 * controlled props a real app would wire to its backend.
 */
export function useChatComposerDemo(
  initialAttachments: ChatComposerProps["attachments"] = demoAttachments,
): ChatComposerProps {
  const [value, setValue] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState<string>();
  const [attachments, setAttachments] = useState(initialAttachments);
  const [selectedModeId, setSelectedModeId] = useState("balanced");
  const [selectedModelId, setSelectedModelId] = useState("gpt4");

  return {
    value,
    onChange: (next) => {
      setValue(next);
      setEnhancedPrompt(undefined);
    },
    onSend: () => {
      setValue("");
      setEnhancedPrompt(undefined);
    },
    attachments,
    onAddFiles: (files) => {
      setAttachments((current) => [
        ...current,
        ...files.map((file) => ({
          id: `${file.name}-${String(current.length)}`,
          name: file.name,
          type: file.type,
          size: file.size,
          status: "complete" as const,
        })),
      ]);
    },
    onRemoveFile: (id) => {
      setAttachments((current) => current.filter((a) => a.id !== id));
    },
    modes: demoModes,
    selectedModeId,
    onModeChange: setSelectedModeId,
    models: demoModels,
    selectedModelId,
    onSelectModel: setSelectedModelId,
    enhancedPrompt,
    onEnhance: (prompt) => {
      setEnhancedPrompt(
        `${prompt} Be specific, and answer in three short paragraphs.`,
      );
    },
  };
}
