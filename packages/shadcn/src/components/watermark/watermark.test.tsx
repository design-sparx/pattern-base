import { render } from "@testing-library/react";

import { describeVariantParts } from "@/test/variant-parts";

import {
  Watermark,
  WatermarkBadge,
  WatermarkBanner,
  WatermarkInline,
} from "./watermark";

describe("Watermark parts", () => {
  it("hides the badge and inline parts when the watermark is invisible", () => {
    const badge = render(<WatermarkBadge visibility="invisible" />);
    expect(badge.container).toBeEmptyDOMElement();
    const inline = render(<WatermarkInline visibility="invisible" />);
    expect(inline.container).toBeEmptyDOMElement();
  });

  it("separates the badge label and confidence with a middle dot", () => {
    const { container } = render(<WatermarkBadge confidence={0.92} />);
    expect(container.textContent).toContain("AI Generated · 92%");
  });

  it("still shows the banner part when the watermark is invisible", () => {
    const { container } = render(<WatermarkBanner visibility="invisible" />);
    expect(container).not.toBeEmptyDOMElement();
  });
});

describeVariantParts(
  "Watermark",
  Watermark,
  { badge: WatermarkBadge, inline: WatermarkInline, banner: WatermarkBanner },
  {
    label: "AI Generated",
    confidence: 0.92,
    algorithm: "SynthID",
    onVerify: () => undefined,
  },
);
