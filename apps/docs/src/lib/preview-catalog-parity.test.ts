import { describe, expect, it } from "vitest";

import { antdPreviewCatalog } from "./preview-catalog/antd";
import { mantinePreviewCatalog } from "./preview-catalog/mantine";
import { shadcnPreviewCatalog } from "./preview-catalog/shadcn";

describe("preview catalog framework parity", () => {
  const mantineKeys = Object.keys(mantinePreviewCatalog);
  const antdKeys = Object.keys(antdPreviewCatalog);
  const shadcnKeys = Object.keys(shadcnPreviewCatalog);

  it("registers every pattern in all three frameworks", () => {
    expect(mantineKeys).toHaveLength(54);
    expect(antdKeys).toHaveLength(54);
    expect(shadcnKeys).toHaveLength(54);
    expect(new Set(antdKeys)).toEqual(new Set(mantineKeys));
    expect(new Set(shadcnKeys)).toEqual(new Set(mantineKeys));
  });

  it("keeps consistent entry order across frameworks", () => {
    expect(antdKeys).toEqual(mantineKeys);
    expect(shadcnKeys).toEqual(mantineKeys);
  });
});
