"use client";

import { ConfigProvider, theme as antdTheme } from "antd";

import { usePreviewColorScheme } from "./use-preview-color-scheme";

import { antdPreviewCatalog } from "@/lib/preview-catalog/antd";

interface SlotProps {
  patternId: string;
}

export function AntdSlot({ patternId }: SlotProps) {
  const colorScheme = usePreviewColorScheme();
  const Component = antdPreviewCatalog[patternId];
  if (!Component) return null;

  return (
    <div className="antd-preview">
      <ConfigProvider
        theme={{
          algorithm:
            colorScheme === "dark"
              ? antdTheme.darkAlgorithm
              : antdTheme.defaultAlgorithm,
        }}
      >
        <Component />
      </ConfigProvider>
    </div>
  );
}
