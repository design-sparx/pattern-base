// @vitest-environment node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import {
  implementationFile,
  PACKAGES_DIR,
  readImplementationSource,
  UI_LIBRARIES,
  type UiLibrary,
} from "../../scripts/lib/sources";

/**
 * Seam 1 of ADR-0002: every split pattern exports the same parts, named
 * `<Pattern><Variant>`, from the implementation file, the pattern's
 * `index.ts` and the package barrel, in every UI library.
 *
 * To register a split pattern, append one row. `component` is the PascalCase
 * export of the pattern, `parts` the Variant suffixes (PascalCase) that become
 * `<component><suffix>` exports.
 */
const SPLIT_PATTERNS: readonly {
  id: string;
  component: string;
  parts: readonly string[];
}[] = [
  {
    id: "disclosure",
    component: "Disclosure",
    parts: ["Badge", "Banner", "Inline"],
  },
  {
    id: "regenerate",
    component: "Regenerate",
    parts: ["Button", "Icon", "Dropdown"],
  },
  {
    id: "consent",
    component: "Consent",
    parts: ["Modal", "Inline", "Banner"],
  },
  {
    id: "restyle",
    component: "Restyle",
    parts: ["Presets", "Gallery", "Slider"],
  },
  {
    id: "expand",
    component: "Expand",
    parts: ["Button", "Accordion", "Inline"],
  },
  {
    id: "summary",
    component: "Summary",
    parts: ["Card", "Inline", "Collapsible"],
  },
  {
    id: "describe",
    component: "Describe",
    parts: ["Panel", "Inline"],
  },
  {
    id: "randomize",
    component: "Randomize",
    parts: ["Button", "Icon", "Fab"],
  },
  {
    id: "initial-cta",
    component: "InitialCta",
    parts: ["Centered", "Cards", "Minimal"],
  },
  {
    id: "suggestions",
    component: "Suggestions",
    parts: ["Card", "Chip"],
  },
  {
    id: "prompt-details",
    component: "PromptDetails",
    parts: ["Card", "Inline"],
  },
  {
    id: "shared-vision",
    component: "SharedVision",
    parts: ["Board", "Compact"],
  },
  {
    id: "sample-response",
    component: "SampleResponse",
    parts: ["Card", "Inline"],
  },
  {
    id: "draft-mode",
    component: "DraftMode",
    parts: ["List", "Timeline"],
  },
  {
    id: "branches",
    component: "Branches",
    parts: ["Tree", "List"],
  },
  {
    id: "watermark",
    component: "Watermark",
    parts: ["Badge", "Inline", "Banner"],
  },
  {
    id: "incognito-mode",
    component: "IncognitoMode",
    parts: ["Card", "Banner", "Inline"],
  },
  {
    id: "footprints",
    component: "Footprints",
    parts: ["Timeline", "List", "Compact"],
  },
  {
    id: "color",
    component: "Color",
    parts: ["Swatches", "Chips", "Card"],
  },
  {
    id: "avatar",
    component: "Avatar",
    parts: ["Inline", "Compact", "Card"],
  },
  {
    id: "data-ownership",
    component: "DataOwnership",
    parts: ["List", "Table"],
  },
];

/**
 * Patterns that accept `variant` but are intentionally NOT split: the Variants
 * only swap a class, a prop or one small branch, so parts would be one-liners.
 * Do not "fix" these. If one grows a separate tree, move it to SPLIT_PATTERNS.
 */
const UNSPLIT_STYLE_ONLY_PATTERNS: readonly string[] = [
  "caveat",
  "connectors",
  "controls",
  "follow-up",
  "inpainting",
  "modes",
  "preset-styles",
  "references",
  "restructure",
  "saved-styles",
  "voice-and-tone",
];

/**
 * Patterns that export extra components sharing the pattern's name prefix
 * (citation: `CitationsList`) which are not Variant parts.
 */
const NOT_SPLIT_COMPONENTS: readonly string[] = ["citation"];

/** Names exported as values (functions, consts, classes) by a source file. */
function exportedNames(source: string): string[] {
  const names = new Set<string>();
  for (const m of source.matchAll(
    /export\s+(?:async\s+)?(?:function|const|class)\s+(\w+)/g,
  )) {
    names.add(m[1]!);
  }
  for (const m of source.matchAll(/export\s*\{([^}]*)\}/g)) {
    for (const part of m[1]!.split(",")) {
      const name = part
        .trim()
        .split(/\s+as\s+/)
        .pop();
      if (name && !name.startsWith("type ")) names.add(name);
    }
  }
  return [...names];
}

/** The parts of `component` found in `names`: `<component><Suffix>` exports. */
function partsOf(component: string, names: string[]): string[] {
  return names.filter((n) => n.startsWith(component) && n !== component).sort();
}

/** One readable line per missing or extra part; empty when they match. */
function partGap(where: string, expected: string[], actual: string[]): string {
  const missing = expected.filter((n) => !actual.includes(n));
  const extra = actual.filter((n) => !expected.includes(n));
  return [
    missing.length ? `${where} missing: ${missing.join(", ")}` : "",
    extra.length ? `${where} extra: ${extra.join(", ")}` : "",
  ]
    .filter(Boolean)
    .join("; ");
}

function readIfExists(file: string): string {
  return existsSync(file) ? readFileSync(file, "utf8") : "";
}

describe("part export parity across UI libraries", () => {
  it("lists at least one split pattern", () => {
    expect(SPLIT_PATTERNS.length).toBeGreaterThan(0);
  });

  describe.each(SPLIT_PATTERNS)("$id", ({ id, component, parts }) => {
    const expected = parts.map((p) => `${component}${p}`).sort();

    describe.each(UI_LIBRARIES)("%s", (uiLibrary: UiLibrary) => {
      const where = (file: string) => `${uiLibrary} ${id} ${file}`;

      it("exports exactly the expected parts from the implementation file", () => {
        const names = exportedNames(readImplementationSource(uiLibrary, id));
        expect(names).toContain(component);
        expect(
          partGap(where("implementation"), expected, partsOf(component, names)),
        ).toBe("");
      });

      it("re-exports the pattern and its parts from index.ts", () => {
        const index = readIfExists(
          join(
            implementationFile(uiLibrary, id, PACKAGES_DIR),
            "..",
            "index.ts",
          ),
        );
        const names = exportedNames(index);
        expect(names).toContain(component);
        expect(
          partGap(where("index.ts"), expected, partsOf(component, names)),
        ).toBe("");
      });

      it("re-exports the pattern and its parts from the package barrel", () => {
        const barrel = readIfExists(
          join(PACKAGES_DIR, uiLibrary, "src", "index.ts"),
        );
        const names = exportedNames(barrel);
        expect(names).toContain(component);
        expect(
          partGap(where("package barrel"), expected, partsOf(component, names)),
        ).toBe("");
      });
    });
  });

  describe("completeness", () => {
    const splitIds = SPLIT_PATTERNS.map((p) => p.id);
    const patternDirs = readdirSync(
      join(PACKAGES_DIR, "shadcn", "src", "components"),
    ).filter((d) => d !== "ui");

    it("registers every shadcn pattern that exports parts", () => {
      const unregistered = patternDirs.filter((id) => {
        if (splitIds.includes(id) || NOT_SPLIT_COMPONENTS.includes(id))
          return false;
        const names = exportedNames(readImplementationSource("shadcn", id));
        return names.some((n) =>
          names.some(
            (other) => other !== n && n.startsWith(other) && /^[A-Z]/.test(n),
          ),
        );
      });
      expect(unregistered.join(", ")).toBe("");
    });

    it("keeps unsplit patterns out of the split list", () => {
      const both = UNSPLIT_STYLE_ONLY_PATTERNS.filter((id) =>
        splitIds.includes(id),
      );
      expect(both.join(", ")).toBe("");
      for (const id of UNSPLIT_STYLE_ONLY_PATTERNS) {
        expect(patternDirs).toContain(id);
      }
    });
  });

  describe("negative control", () => {
    const expected = [
      "DisclosureBadge",
      "DisclosureBanner",
      "DisclosureInline",
    ];

    it("reports a missing part", () => {
      const source = `export function Disclosure() {}
export function DisclosureBadge() {}
export function DisclosureBanner() {}`;
      expect(
        partGap("lib", expected, partsOf("Disclosure", exportedNames(source))),
      ).toBe("lib missing: DisclosureInline");
    });

    it("reports an extra part", () => {
      const source = `export function Disclosure() {}
export function DisclosureBadge() {}
export function DisclosureBanner() {}
export function DisclosureInline() {}
export const DisclosureToast = () => null;`;
      expect(
        partGap("lib", expected, partsOf("Disclosure", exportedNames(source))),
      ).toBe("lib extra: DisclosureToast");
    });

    it("reads parts from a re-export list", () => {
      const source = `export { Disclosure, DisclosureBadge as DisclosureBadge } from "./x";`;
      expect(partsOf("Disclosure", exportedNames(source))).toEqual([
        "DisclosureBadge",
      ]);
    });
  });
});
