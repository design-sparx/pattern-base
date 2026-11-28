"use client";

import { shadcnPreviewCatalog } from "@/lib/preview-catalog/shadcn";

interface SlotProps {
  patternId: string;
}

export function ShadcnSlot({ patternId }: SlotProps) {
  const Component = shadcnPreviewCatalog[patternId];
  if (!Component) return null;
  return <Component />;
}
