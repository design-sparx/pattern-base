"use client";

import { MantineProvider } from "@mantine/core";

import { darkTokens, lightTokens } from "@patternbase/core";
import { getMantineTheme } from "@patternbase/mantine";

import { usePreviewColorScheme } from "./use-preview-color-scheme";

import { mantinePreviewCatalog } from "@/lib/preview-catalog/mantine";

interface SlotProps {
  patternId: string;
}

export function MantineSlot({ patternId }: SlotProps) {
  const colorScheme = usePreviewColorScheme();
  const Component = mantinePreviewCatalog[patternId];
  if (!Component) return null;
  const tokens = colorScheme === "dark" ? darkTokens : lightTokens;

  return (
    <MantineProvider
      defaultColorScheme={colorScheme}
      theme={
        getMantineTheme({ tokens, colorScheme }) as Parameters<
          typeof MantineProvider
        >[0]["theme"]
      }
    >
      <Component />
    </MantineProvider>
  );
}
