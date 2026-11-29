import { describeVariantParts } from "@/test/variant-parts";

import { Color, ColorCard, ColorChips, ColorSwatches } from "./color";

describeVariantParts(
  "Color",
  Color,
  {
    swatches: ColorSwatches,
    chips: ColorChips,
    card: ColorCard,
  },
  {
    options: [
      { id: "violet", label: "Violet", value: "#7c3aed", description: "Calm" },
      { id: "teal", label: "Teal", value: "#0d9488" },
    ],
    selectedColorId: "violet",
    onSelectColor: () => undefined,
    title: "Identity color",
    showLabels: true,
  },
);
