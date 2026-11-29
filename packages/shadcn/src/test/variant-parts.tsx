import type { ComponentType } from "react";
import { render } from "@testing-library/react";

/**
 * Seam 2 of ADR-0002: for a split pattern, `<Pattern variant="x" />` and the
 * matching part `<PatternX />` must render identical DOM.
 *
 * To cover a new split pattern, call this from its component test with the
 * pattern, one part per Variant, and the props every Variant is rendered with.
 */
export function describeVariantParts<P extends { variant: string }>(
  name: string,
  pattern: ComponentType<P>,
  parts: Record<P["variant"], ComponentType<Omit<P, "variant">>>,
  props: Omit<P, "variant">,
) {
  describe(`${name} variant parts`, () => {
    it.each(Object.keys(parts) as P["variant"][])(
      'renders variant="%s" identically through the switch and its part',
      (variant) => {
        const Pattern = pattern as ComponentType<Record<string, unknown>>;
        const Part = parts[variant] as ComponentType<Record<string, unknown>>;
        const viaSwitch = render(<Pattern {...props} variant={variant} />);
        const viaPart = render(<Part {...props} />);
        expect(viaPart.container.innerHTML).toBe(viaSwitch.container.innerHTML);
        expect(viaPart.container.innerHTML).not.toBe("");
      },
    );
  });
}
