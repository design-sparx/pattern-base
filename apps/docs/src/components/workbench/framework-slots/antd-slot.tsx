"use client";

import { ConfigProvider, theme as antdTheme } from "antd";
import { useTheme } from "next-themes";

import { antdPreviewCatalog } from "@/lib/preview-catalog/antd";

interface SlotProps {
  patternId: string;
}

export function AntdSlot({ patternId }: SlotProps) {
  const { resolvedTheme } = useTheme();
  const colorScheme = resolvedTheme === "dark" ? "dark" : "light";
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
