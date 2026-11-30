import type { Metadata } from "next";

import { ScreensIndex } from "@/components/browse/screens-index";

export const metadata: Metadata = {
  title: "Screens",
  description:
    "Whole AI interfaces built from blocks, grouped by use case. Each screen fills its container and has no routing.",
};

export default function ScreensPage() {
  return <ScreensIndex />;
}
