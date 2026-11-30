import type {
  FootprintEntry,
  ReferenceItem,
  ResearchSourcesProps,
} from "@patternbase/core";
import { useState } from "react";

import { demoReferences, demoVerificationClaims } from "@/data/demo-data";

// Fixed times, never shown: the block hides footprint timestamps because
// they print in the local time zone and would fail hydration.
const demoFootprints: FootprintEntry[] = [
  {
    id: "fp-1",
    action: "Searched Journal archive",
    timestamp: new Date("2026-01-01T10:00:00Z"),
  },
  {
    id: "fp-2",
    action: "Read 3 sources",
    timestamp: new Date("2026-01-01T10:01:00Z"),
  },
  {
    id: "fp-3",
    action: "Checked 3 claims",
    timestamp: new Date("2026-01-01T10:02:00Z"),
  },
];

/**
 * Local state behind the research sources preview in every UI library: the
 * same controlled props a real app would wire to its research history.
 */
export function useResearchSourcesDemo(): ResearchSourcesProps {
  const [references, setReferences] = useState<ReferenceItem[]>(demoReferences);
  const [footprints, setFootprints] =
    useState<FootprintEntry[]>(demoFootprints);

  return {
    references,
    onSelectReference: (referenceId) => {
      setReferences((current) =>
        current.map((reference) => ({
          ...reference,
          selected: reference.id === referenceId,
        })),
      );
    },
    onRemoveReference: (referenceId) => {
      setReferences((current) =>
        current.filter((reference) => reference.id !== referenceId),
      );
    },
    claims: demoVerificationClaims,
    onRunVerification: () => undefined,
    onSelectClaim: () => undefined,
    footprints,
    onFootprintClick: () => undefined,
    onClearFootprints: () => {
      setFootprints([]);
    },
  };
}
