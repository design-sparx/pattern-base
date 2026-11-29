import { describeVariantParts } from "@/test/variant-parts";

import {
  Restyle,
  RestyleGallery,
  RestylePresets,
  RestyleSlider,
} from "./restyle";

describeVariantParts(
  "Restyle",
  Restyle,
  {
    presets: RestylePresets,
    gallery: RestyleGallery,
    slider: RestyleSlider,
  },
  {
    content: "Original text",
    restyledContent: "Restyled text",
    options: [
      { id: "formal", label: "Formal", preview: "Dear sir", description: "d" },
      { id: "casual", label: "Casual" },
    ],
    onRestyle: vi.fn(),
    intensity: 40,
    onIntensityChange: vi.fn(),
  },
);
