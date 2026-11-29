import type {
  ConnectorSource,
  FilterGroup,
  ModeOption,
  ResearchQueryBarProps,
} from "@patternbase/core";
import { useEffect, useRef, useState } from "react";

const demoFilterGroups: FilterGroup[] = [
  {
    id: "type",
    label: "Source type",
    type: "checkbox",
    options: [
      { id: "papers", label: "Papers", value: "papers", count: 18 },
      { id: "news", label: "News", value: "news", count: 9 },
      { id: "reports", label: "Reports", value: "reports", count: 6 },
    ],
  },
  {
    id: "recency",
    label: "Published",
    type: "radio",
    options: [
      { id: "year", label: "Past year", value: "year" },
      { id: "five", label: "Past five years", value: "five" },
      { id: "any", label: "Any time", value: "any" },
    ],
  },
];

// No sync times: Connectors prints them in the local time zone, so they would
// differ between the server and the browser and fail hydration.
const demoSources: ConnectorSource[] = [
  {
    id: "journals",
    name: "Journal archive",
    type: "knowledge-base",
    status: "connected",
    description: "Peer-reviewed papers",
  },
  {
    id: "drive",
    name: "Team drive",
    type: "file",
    status: "disconnected",
    description: "Internal reports and notes",
  },
  {
    id: "web",
    name: "Public web",
    type: "url",
    status: "connected",
    description: "News and open reports",
  },
];

const demoModes: ModeOption[] = [
  {
    id: "quick",
    label: "Quick answer",
    description: "A short answer from the top sources.",
  },
  {
    id: "deep",
    label: "Deep research",
    description: "Reads more sources and checks the claims.",
  },
];

/**
 * Local state behind the research query bar preview in every UI library: the
 * same controlled props a real app would wire to its search.
 */
export function useResearchQueryBarDemo(): ResearchQueryBarProps {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [filterValues, setFilterValues] = useState<Record<string, unknown>>({});
  const [sources, setSources] = useState<ConnectorSource[]>(demoSources);
  const [selectedModeId, setSelectedModeId] = useState("quick");
  const searchTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(searchTimer.current);
    },
    [],
  );

  const setStatus = (
    sourceId: string,
    status: ConnectorSource["status"],
  ): void => {
    setSources((current) =>
      current.map((source) =>
        source.id === sourceId ? { ...source, status } : source,
      ),
    );
  };

  return {
    placeholder: "Ask a research question...",
    query,
    onQueryChange: setQuery,
    onSubmit: () => {
      setIsSearching(true);
      clearTimeout(searchTimer.current);
      searchTimer.current = setTimeout(() => {
        setIsSearching(false);
      }, 1200);
    },
    isSearching,
    filterGroups: demoFilterGroups,
    filterValues,
    onChangeFilter: (groupId, value) => {
      setFilterValues((current) => ({ ...current, [groupId]: value }));
    },
    onClearFilters: () => {
      setFilterValues({});
    },
    connectors: sources,
    onConnect: (sourceId) => {
      setStatus(sourceId, "connected");
    },
    onDisconnect: (sourceId) => {
      setStatus(sourceId, "disconnected");
    },
    onSyncConnector: () => undefined,
    modes: demoModes,
    selectedModeId,
    onModeChange: setSelectedModeId,
  };
}
