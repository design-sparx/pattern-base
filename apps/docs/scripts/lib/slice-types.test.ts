// @vitest-environment node
import { describe, expect, it } from "vitest";

import { sliceTypes } from "./slice-types";

const CORE = `import { type ReactNode } from "react";

export interface Leaf {
  id: string;
}

export interface Unrelated {
  other: number;
}

export interface WithNode {
  icon?: ReactNode;
}

/** Docs for Props. */
export interface Props {
  item: Leaf;
  list: Leaf[];
  nested?: Mid;
}

export interface Mid {
  leaf: Leaf;
}

export type Mode = "a" | "b";
export interface UsesAlias extends WithNode {
  mode: Mode;
}
`;

describe("sliceTypes", () => {
  it("copies the requested interface and the interfaces it references transitively", () => {
    const out = sliceTypes(CORE, ["Props"]);
    expect(out).toContain("export interface Props");
    expect(out).toContain("export interface Leaf");
    expect(out).toContain("export interface Mid");
    expect(out).not.toContain("Unrelated");
    expect(out).toContain("/** Docs for Props. */");
  });

  it("omits the ReactNode import when the slice does not use it", () => {
    expect(sliceTypes(CORE, ["Props"])).not.toContain("react");
  });

  it("carries the ReactNode import when a copied type uses it", () => {
    const out = sliceTypes(CORE, ["UsesAlias"]);
    expect(out).toContain('import { type ReactNode } from "react";');
    expect(out).toContain("export interface WithNode");
    expect(out).toContain('export type Mode = "a" | "b";');
  });

  it("throws on a type core does not define", () => {
    expect(() => sliceTypes(CORE, ["Nope"])).toThrow(/Nope/);
  });
});
