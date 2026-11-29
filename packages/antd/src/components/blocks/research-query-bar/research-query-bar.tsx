import { Flex } from "antd";

import type { ResearchQueryBarProps } from "@patternbase/core";

import { Connectors } from "../../connectors/connectors";
import { Filters } from "../../filters/filters";
import { Modes } from "../../modes/modes";
import { OpenInput } from "../../open-input/open-input";

export function ResearchQueryBar({
  placeholder = "Ask a research question...",
  query,
  onQueryChange,
  onSubmit,
  isSearching = false,
  filterGroups,
  filterValues,
  onChangeFilter,
  onClearFilters,
  connectors,
  onConnect,
  onDisconnect,
  onSyncConnector,
  modes,
  selectedModeId,
  onModeChange,
}: ResearchQueryBarProps) {
  return (
    <Flex vertical gap="middle">
      <OpenInput
        placeholder={placeholder}
        value={query}
        onChange={onQueryChange}
        clearOnSubmit={false}
        onSubmit={onSubmit}
        isLoading={isSearching}
      />
      <Modes
        title="Depth"
        modes={modes}
        selectedModeId={selectedModeId}
        onModeChange={onModeChange}
      />
      <Flex wrap="wrap" align="flex-start" gap="middle">
        <div style={{ flex: "1 1 16rem", minWidth: 0 }}>
          <Filters
            title="Filters"
            groups={filterGroups}
            values={filterValues}
            onChange={onChangeFilter}
            onClear={onClearFilters}
          />
        </div>
        <div style={{ flex: "1 1 16rem", minWidth: 0 }}>
          <Connectors
            title="Sources to search"
            sources={connectors}
            onConnect={onConnect}
            onDisconnect={onDisconnect}
            onSync={onSyncConnector}
          />
        </div>
      </Flex>
    </Flex>
  );
}
