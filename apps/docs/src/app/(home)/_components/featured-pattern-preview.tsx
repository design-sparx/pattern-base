"use client";

import { useEffect, useRef, useState } from "react";

import { PreviewErrorBoundary } from "@/components/preview/error-boundary";
import { LazyShadcnSlot } from "@/components/workbench/framework-slots";

/**
 * A scaled-down, non-interactive live render of a pattern for the featured
 * cards. The shadcn slot chunk is large (it holds the whole catalog), so it is
 * only requested once the card is near the viewport.
 */
export function FeaturedPatternPreview({
  patternId,
}: Readonly<{ patternId: string }>) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      inert
      className="border-border relative h-40 overflow-hidden border-b bg-white dark:bg-neutral-900"
    >
      {near ? (
        <div className="pointer-events-none w-[200%] origin-top-left scale-50 p-4">
          <PreviewErrorBoundary patternId={patternId}>
            <LazyShadcnSlot patternId={patternId} />
          </PreviewErrorBoundary>
        </div>
      ) : null}
    </div>
  );
}
