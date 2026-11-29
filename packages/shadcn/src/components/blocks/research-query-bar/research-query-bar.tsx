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
    <div className="flex flex-col gap-4">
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
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-64 flex-1">
          <Filters
            title="Filters"
            groups={filterGroups}
            values={filterValues}
            onChange={onChangeFilter}
            onClear={onClearFilters}
          />
        </div>
        <div className="min-w-64 flex-1">
          <Connectors
            title="Sources to search"
            sources={connectors}
            onConnect={onConnect}
            onDisconnect={onDisconnect}
            onSync={onSyncConnector}
          />
        </div>
      </div>
    </div>
  );
}
