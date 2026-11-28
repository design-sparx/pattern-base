"use client";

import type * as React from "react";

import { antdPreviewCatalog } from "./antd";
import { mantinePreviewCatalog } from "./mantine";
import { shadcnPreviewCatalog } from "./shadcn";

export interface PreviewCatalogEntry {
  mantine: React.ComponentType;
  antd: React.ComponentType;
  shadcn: React.ComponentType;
}

const ids = [
  ...new Set([
    ...Object.keys(mantinePreviewCatalog),
    ...Object.keys(antdPreviewCatalog),
    ...Object.keys(shadcnPreviewCatalog),
  ]),
];

export const previewCatalog: Record<string, PreviewCatalogEntry> =
  Object.fromEntries(
    ids.flatMap((id) => {
      const mantine = mantinePreviewCatalog[id];
      const antd = antdPreviewCatalog[id];
      const shadcn = shadcnPreviewCatalog[id];
      return mantine && antd && shadcn ? [[id, { mantine, antd, shadcn }]] : [];
    }),
  );
