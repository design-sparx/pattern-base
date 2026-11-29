import { Flex } from "antd";

import type { ChatComposerProps } from "@patternbase/core";

import { Attachments } from "../../attachments/attachments";
import { Modes } from "../../modes/modes";
import { ModelManagement } from "../../model-management/model-management";
import { OpenInput } from "../../open-input/open-input";
import { PromptEnhancer } from "../../prompt-enhancer/prompt-enhancer";

export function ChatComposer({
  value,
  onChange,
  onSend,
  isLoading = false,
  placeholder,
  attachments,
  onAddFiles,
  onRemoveFile,
  modes,
  selectedModeId,
  onModeChange,
  models,
  selectedModelId,
  onSelectModel,
  enhancedPrompt,
  isEnhancing = false,
  onEnhance,
}: ChatComposerProps) {
  return (
    <Flex vertical gap="middle">
      <Modes
        modes={modes}
        selectedModeId={selectedModeId}
        onModeChange={onModeChange}
      />
      <OpenInput
        value={value}
        onChange={onChange}
        onSubmit={onSend}
        isLoading={isLoading}
        placeholder={placeholder}
      />
      <Attachments
        attachments={attachments}
        onAdd={onAddFiles}
        onRemove={onRemoveFile}
        variant="compact"
      />
      <ModelManagement
        models={models}
        selectedModelId={selectedModelId}
        onSelectModel={onSelectModel}
        showDetails={false}
      />
      {value.trim() || enhancedPrompt ? (
        <PromptEnhancer
          prompt={value}
          enhancedPrompt={enhancedPrompt}
          onEnhance={onEnhance}
          onApply={onChange}
          isEnhancing={isEnhancing}
          variant="inline"
        />
      ) : null}
    </Flex>
  );
}
