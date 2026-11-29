"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * The preview color scheme, safe to use in a server-rendered client component.
 *
 * The server never knows the resolved theme, so it renders "light". Returning
 * the real theme on the first client render would then fail hydration (Mantine
 * injects scheme-specific CSS variables). `useSyncExternalStore` uses the
 * server snapshot while hydrating and switches to the real value right after.
 */
export function usePreviewColorScheme(): "light" | "dark" {
  const { resolvedTheme } = useTheme();
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return hydrated && resolvedTheme === "dark" ? "dark" : "light";
}
