import { describeVariantParts } from "@/test/variant-parts";

import {
  Randomize,
  RandomizeButton,
  RandomizeFab,
  RandomizeIcon,
} from "./randomize";

describeVariantParts(
  "Randomize",
  Randomize,
  { button: RandomizeButton, icon: RandomizeIcon, fab: RandomizeFab },
  {
    onRandomize: () => undefined,
    showSeed: true,
    currentSeed: "abc",
    onSeedChange: () => undefined,
  },
);
