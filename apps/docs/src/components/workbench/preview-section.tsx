"use client";

import { Suspense } from "react";

import type { PatternSources } from "@/data/registry-sources";
import { PreviewPane } from "@/components/workbench/preview-pane";
import { PreviewSkeleton } from "@/components/workbench/preview-skeleton";
import type { UsedPattern } from "@/components/workbench/used-patterns";
import { WorkbenchProvider } from "@/components/workbench/workbench-context";

interface PreviewSectionProps {
  patternId: string;
  sources: PatternSources;
  usedPatterns?: readonly UsedPattern[];
}

export function PreviewSection({
  patternId,
  sources,
  usedPatterns,
}: Readonly<PreviewSectionProps>) {
  return (
    <Suspense fallback={<PreviewSkeleton />}>
      <WorkbenchProvider>
        <PreviewPane
          patternId={patternId}
          sources={sources}
          usedPatterns={usedPatterns}
        />
      </WorkbenchProvider>
    </Suspense>
  );
}
