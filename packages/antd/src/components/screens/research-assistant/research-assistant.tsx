import { Flex } from "antd";
import { type RefObject, useEffect, useRef, useState } from "react";

import type { ResearchAssistantProps } from "@patternbase/core";

import { ResearchAnswer } from "../../blocks/research-answer/research-answer";
import { ResearchQueryBar } from "../../blocks/research-query-bar/research-query-bar";
import { ResearchSources } from "../../blocks/research-sources/research-sources";

/** Container width from which the sources sit beside the answer. */
const WIDE_FROM = 768;

/** The width of the element behind `ref`, kept current as it resizes. */
function useContainerWidth(ref: RefObject<HTMLElement | null>): number {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    setWidth(element.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref]);
  return width;
}

export function ResearchAssistant({
  queryBar,
  answer,
  sources,
}: ResearchAssistantProps) {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useContainerWidth(ref) >= WIDE_FROM;

  return (
    <div
      ref={ref}
      style={{ height: "100%", width: "100%", minHeight: 0, overflowY: "auto" }}
    >
      <Flex
        vertical
        gap="large"
        style={{ maxWidth: 1152, margin: "0 auto", padding: 16 }}
      >
        <ResearchQueryBar {...queryBar} />
        <div
          style={{
            display: "grid",
            gap: 24,
            alignItems: "start",
            gridTemplateColumns: wide
              ? "minmax(0, 1fr) 20rem"
              : "minmax(0, 1fr)",
          }}
        >
          <ResearchAnswer {...answer} />
          <ResearchSources {...sources} />
        </div>
      </Flex>
    </div>
  );
}
