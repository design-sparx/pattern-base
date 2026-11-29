import type {
  SavedStyleItem,
  VoiceToneAxis,
  WritingStylePanelProps,
} from "@patternbase/core";
import { useState } from "react";

import {
  demoPresetStyles,
  demoSavedStyles,
  demoVoiceToneAxes,
} from "@/data/demo-data";

/**
 * Local state behind the writing style panel preview in every UI library: the
 * same controlled props a real app would wire to its settings.
 */
export function useWritingStylePanelDemo(): WritingStylePanelProps {
  const [axes, setAxes] = useState<VoiceToneAxis[]>(demoVoiceToneAxes);
  const [selectedPresetId, setSelectedPresetId] = useState<string>();
  const [savedStyles, setSavedStyles] =
    useState<SavedStyleItem[]>(demoSavedStyles);
  const [selectedStyleId, setSelectedStyleId] = useState<string>();

  return {
    axes,
    onChangeAxis: (axisId, value) => {
      setAxes((current) =>
        current.map((axis) => (axis.id === axisId ? { ...axis, value } : axis)),
      );
    },
    presets: demoPresetStyles,
    selectedPresetId,
    onApplyPreset: (presetId) => {
      setSelectedPresetId(presetId);
    },
    savedStyles,
    selectedStyleId,
    onSelectStyle: setSelectedStyleId,
    onSaveStyle: (name) => {
      setSavedStyles((current) => [
        ...current,
        { id: `saved-${String(current.length + 1)}`, name, values: {} },
      ]);
    },
    onDeleteStyle: (styleId) => {
      setSavedStyles((current) =>
        current.filter((style) => style.id !== styleId),
      );
    },
  };
}
