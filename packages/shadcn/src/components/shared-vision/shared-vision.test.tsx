import { describeVariantParts } from "@/test/variant-parts";

import {
  SharedVision,
  SharedVisionBoard,
  SharedVisionCompact,
} from "./shared-vision";

describeVariantParts(
  "SharedVision",
  SharedVision,
  { board: SharedVisionBoard, compact: SharedVisionCompact },
  {
    participants: [
      { id: "p1", name: "Ada Lovelace", role: "Lead", isActive: true },
      { id: "p2", name: "Alan Turing" },
    ],
    goals: [
      { id: "g1", text: "Ship it", priority: "high" },
      { id: "g2", text: "Document it" },
    ],
    context: [
      { id: "c1", label: "Budget", value: "Fixed", type: "constraint" },
      { id: "c2", label: "Notes", value: "None" },
    ],
    onAddGoal: () => undefined,
    onSelectParticipant: () => undefined,
  },
);
