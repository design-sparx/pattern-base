import type { ComponentType, ReactElement } from "react";
import { render } from "@testing-library/react";

/** React useId values differ per render (`:r1:`, `_r_2_`); mask them so DOM compares equal. */
const maskIds = (html: string) =>
  html.replace(/:r[0-9a-z]+:|_r_[0-9a-z]+_/g, "_r_");

/**
 * Seam 2 of ADR-0002: for a split pattern, `<Pattern variant="x" />` and the
 * matching part `<PatternX />` must render identical DOM.
 *
 * To cover a new split pattern, call this from its component test with the
 * pattern, one part per Variant, and the props every Variant is rendered with.
 * Pass `portal: true` when a part renders into a portal (a dialog), so the
 * whole document body is compared instead of the render container.
 */
export function describeVariantParts<P extends { variant?: string }>(
  name: string,
  pattern: ComponentType<P>,
  parts: Partial<
    Record<NonNullable<P["variant"]>, ComponentType<Omit<P, "variant">>>
  >,
  props: Omit<P, "variant">,
  { portal = false }: { portal?: boolean } = {},
) {
  const snapshot = (ui: ReactElement) => {
    const view = render(ui);
    const html = maskIds(
      portal ? document.body.innerHTML : view.container.innerHTML,
    );
    view.unmount();
    document.body.innerHTML = "";
    return html;
  };

  describe(`${name} variant parts`, () => {
    it.each(Object.keys(parts) as NonNullable<P["variant"]>[])(
      'renders variant="%s" identically through the switch and its part',
      (variant) => {
        const Pattern = pattern as ComponentType<Record<string, unknown>>;
        const Part = parts[variant] as ComponentType<Record<string, unknown>>;
        const viaSwitch = snapshot(<Pattern {...props} variant={variant} />);
        const viaPart = snapshot(<Part {...props} />);
        expect(viaPart).toBe(viaSwitch);
        expect(viaPart).not.toBe("");
      },
    );
  });
}
