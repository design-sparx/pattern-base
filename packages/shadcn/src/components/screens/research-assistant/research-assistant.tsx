import type { ResearchAssistantProps } from "@patternbase/core";

import { ResearchAnswer } from "../../blocks/research-answer/research-answer";
import { ResearchQueryBar } from "../../blocks/research-query-bar/research-query-bar";
import { ResearchSources } from "../../blocks/research-sources/research-sources";

import { ScrollArea } from "@/components/ui/scroll-area";

export function ResearchAssistant({
  queryBar,
  answer,
  sources,
}: ResearchAssistantProps) {
  // Container queries style descendants, never the container itself, so the
  // column switch lives on the inner wrapper.
  return (
    <div className="@container h-full min-h-0 w-full">
      <ScrollArea className="h-full">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4">
          <ResearchQueryBar {...queryBar} />
          <div className="@3xl:grid-cols-[minmax(0,1fr)_20rem] grid grid-cols-1 items-start gap-6">
            <ResearchAnswer {...answer} />
            <ResearchSources {...sources} />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
