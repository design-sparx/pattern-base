import { Flex } from "antd";

import type { WritingStylePanelProps } from "@patternbase/core";

import { PresetStyles } from "../../preset-styles/preset-styles";
import { SavedStyles } from "../../saved-styles/saved-styles";
import { VoiceAndTone } from "../../voice-and-tone/voice-and-tone";

export function WritingStylePanel({
  axes,
  onChangeAxis,
  presets,
  selectedPresetId,
  onApplyPreset,
  savedStyles,
  selectedStyleId,
  onSelectStyle,
  onSaveStyle,
  onDeleteStyle,
}: WritingStylePanelProps) {
  return (
    <Flex vertical gap="middle">
      <VoiceAndTone axes={axes} onChange={onChangeAxis} variant="compact" />
      <PresetStyles
        title="Preset styles"
        presets={presets}
        selectedPresetId={selectedPresetId}
        onApplyPreset={onApplyPreset}
      />
      <SavedStyles
        title="Saved styles"
        styles={savedStyles}
        selectedStyleId={selectedStyleId}
        onSelectStyle={onSelectStyle}
        onSaveStyle={onSaveStyle}
        onDeleteStyle={onDeleteStyle}
      />
    </Flex>
  );
}
