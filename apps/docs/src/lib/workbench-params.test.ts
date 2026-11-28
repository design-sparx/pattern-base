import { describe, expect, it } from "vitest";

import {
  buildWorkbenchQuery,
  DEFAULT_FRAMEWORK,
  DEFAULT_TAB,
  DEFAULT_VIEWPORT,
  parseWorkbenchParams,
  tabToViewer,
} from "./workbench-params";

function sp(query: string): URLSearchParams {
  return new URLSearchParams(query);
}

describe("parseWorkbenchParams", () => {
  it("returns defaults for empty params", () => {
    expect(parseWorkbenchParams(sp(""))).toEqual({
      framework: DEFAULT_FRAMEWORK,
      tab: DEFAULT_TAB,
      viewport: DEFAULT_VIEWPORT,
    });
    expect(DEFAULT_FRAMEWORK).toBe("mantine");
  });

  it("parses valid values case-sensitively", () => {
    const result = parseWorkbenchParams(sp("fw=shadcn&tab=props&vp=tablet"));
    expect(result).toEqual({
      framework: "shadcn",
      tab: "props",
      viewport: "tablet",
    });
    expect(parseWorkbenchParams(sp("fw=Mantine")).framework).toBe(
      DEFAULT_FRAMEWORK,
    );
  });

  it("falls back per-key on invalid values", () => {
    const result = parseWorkbenchParams(
      sp("fw=jquery&tab=everything&vp=hologram"),
    );
    expect(result).toEqual({
      framework: DEFAULT_FRAMEWORK,
      tab: DEFAULT_TAB,
      viewport: DEFAULT_VIEWPORT,
    });
  });

  it("maps the legacy tab=code link to the source tab", () => {
    expect(parseWorkbenchParams(sp("tab=code")).tab).toBe("source");
  });

  it("falls back per-key when a key is missing", () => {
    const result = parseWorkbenchParams(sp("fw=antd"));
    expect(result.framework).toBe("antd");
    expect(result.tab).toBe(DEFAULT_TAB);
    expect(result.viewport).toBe(DEFAULT_VIEWPORT);
  });
});

describe("buildWorkbenchQuery", () => {
  it("returns empty string when everything equals defaults", () => {
    expect(
      buildWorkbenchQuery({
        framework: "mantine",
        tab: "preview",
        viewport: "desktop",
      }),
    ).toBe("");
  });

  it("encodes only non-default values", () => {
    expect(
      buildWorkbenchQuery({
        framework: "shadcn",
        tab: "source",
        viewport: "desktop",
      }),
    ).toBe("fw=shadcn&tab=source");
    expect(
      buildWorkbenchQuery({
        framework: "mantine",
        tab: "docs",
        viewport: "mobile",
      }),
    ).toBe("tab=docs&vp=mobile");
  });

  it("joins multiple non-defaults in fw,tab,vp order", () => {
    expect(
      buildWorkbenchQuery({
        framework: "antd",
        tab: "props",
        viewport: "tablet",
      }),
    ).toBe("fw=antd&tab=props&vp=tablet");
  });
});

describe("tabToViewer", () => {
  it("maps install and source to themselves and everything else to preview", () => {
    expect(tabToViewer("install")).toBe("install");
    expect(tabToViewer("source")).toBe("source");
    expect(tabToViewer("preview")).toBe("preview");
    expect(tabToViewer("props")).toBe("preview");
    expect(tabToViewer("docs")).toBe("preview");
  });
});
