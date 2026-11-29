import { describeVariantParts } from "@/test/variant-parts";

import { Branches, BranchesList, BranchesTree } from "./branches";

describeVariantParts(
  "Branches",
  Branches,
  { tree: BranchesTree, list: BranchesList },
  {
    branches: [
      {
        id: "b1",
        label: "main",
        preview: "Root",
        depth: 0,
        createdAt: new Date("2026-01-02T03:04:05Z"),
      },
      { id: "b2", label: "alt", parentId: "b1", depth: 1 },
    ],
    activeBranchId: "b2",
    title: "Branches",
    onSelectBranch: () => undefined,
    onCreateBranch: () => undefined,
  },
);
