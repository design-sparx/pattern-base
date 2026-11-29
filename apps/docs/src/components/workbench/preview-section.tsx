"use client";

import { Suspense } from "react";

import type { PatternSources } from "@/data/registry-sources";
import { PreviewPane } from "@/components/workbench/preview-pane";
import { PreviewSkeleton } from "@/components/workbench/preview-skeleton";
import type { Composition } from "@/components/workbench/used-items";
import { WorkbenchProvider } from "@/components/workbench/workbench-context";

interface PreviewSectionProps {
  patternId: string;
  sources: PatternSources;
  composition?: Composition;
}

export function PreviewSection({
  patternId,
  sources,
  composition,
}: Readonly<PreviewSectionProps>) {
  return (
    <Suspense fallback={<PreviewSkeleton />}>
      <WorkbenchProvider>
        <PreviewPane
          patternId={patternId}
          sources={sources}
          composition={composition}
        />
      </WorkbenchProvider>
    </Suspense>
  );
}
