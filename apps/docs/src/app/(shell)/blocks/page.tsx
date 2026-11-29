import type { Metadata } from "next";

import { BlocksIndex } from "@/components/browse/blocks-index";

export const metadata: Metadata = {
  title: "Blocks",
  description:
    "Sections of an AI interface built from patterns, grouped by use case.",
};

export default function BlocksPage() {
  return <BlocksIndex />;
}
