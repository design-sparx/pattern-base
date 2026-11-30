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

// Module-level so an id is never reused after a delete.
let nextSavedStyleId = 1;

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
      const id = `saved-${String(nextSavedStyleId++)}`;
      setSavedStyles((current) => [...current, { id, name, values: {} }]);
    },
    onDeleteStyle: (styleId) => {
      setSavedStyles((current) =>
        current.filter((style) => style.id !== styleId),
      );
    },
  };
}
