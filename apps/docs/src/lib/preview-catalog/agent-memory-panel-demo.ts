import type {
  AgentMemoryPanelProps,
  DataOwnershipItem,
  MemoryEntry,
} from "@patternbase/core";
import { useState } from "react";

import { demoDataOwnershipItems, demoMemories } from "@/data/demo-data";

/**
 * Local state behind the agent memory panel preview in every UI library: the
 * same controlled props a real app would wire to its agent runtime.
 */
export function useAgentMemoryPanelDemo(): AgentMemoryPanelProps {
  const [memories, setMemories] = useState<MemoryEntry[]>(demoMemories);
  const [dataItems, setDataItems] = useState<DataOwnershipItem[]>(
    demoDataOwnershipItems,
  );
  const [incognito, setIncognito] = useState(false);

  return {
    memories,
    onEditMemory: () => undefined,
    onDeleteMemory: (memoryId) => {
      setMemories((current) => current.filter((m) => m.id !== memoryId));
    },
    dataItems,
    onDeleteData: (dataId) => {
      setDataItems((current) => current.filter((d) => d.id !== dataId));
    },
    onExportData: () => undefined,
    onDeleteAllData: () => {
      setDataItems((current) => current.filter((d) => !d.deletable));
    },
    incognito,
    onToggleIncognito: setIncognito,
    onEndIncognitoSession: () => {
      setIncognito(false);
    },
    incognitoDescription:
      "Work without saving memories or history from this task.",
    retentionNotice:
      "Prompts, files and results are deleted when this session ends.",
  };
}
