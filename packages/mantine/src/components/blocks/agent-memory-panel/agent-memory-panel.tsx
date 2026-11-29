import { Stack } from "@mantine/core";

import type { AgentMemoryPanelProps } from "@patternbase/core";

import { DataOwnership } from "../../data-ownership/data-ownership";
import { IncognitoMode } from "../../incognito-mode/incognito-mode";
import { Memory } from "../../memory/memory";

export function AgentMemoryPanel({
  memories,
  onEditMemory,
  onDeleteMemory,
  dataItems,
  onDeleteData,
  onExportData,
  onDeleteAllData,
  incognito,
  onToggleIncognito,
  onEndIncognitoSession,
  incognitoDescription,
  retentionNotice,
}: AgentMemoryPanelProps) {
  return (
    <Stack gap="md">
      <IncognitoMode
        enabled={incognito}
        onToggle={onToggleIncognito}
        onEndSession={onEndIncognitoSession}
        description={incognitoDescription}
        retentionNotice={retentionNotice}
      />
      <Memory
        memories={memories}
        onEditMemory={onEditMemory}
        onDeleteMemory={onDeleteMemory}
      />
      <DataOwnership
        title="Stored data"
        items={dataItems}
        onDelete={onDeleteData}
        onExport={onExportData}
        onDeleteAll={onDeleteAllData}
      />
    </Stack>
  );
}
