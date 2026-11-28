export const FRAMEWORKS = ["mantine", "antd", "shadcn"] as const;
export type Framework = (typeof FRAMEWORKS)[number];

export const INSPECTOR_TABS = [
  "preview",
  "install",
  "source",
  "props",
  "docs",
] as const;
export type InspectorTab = (typeof INSPECTOR_TABS)[number];

export const VIEWPORTS = ["mobile", "tablet", "desktop"] as const;
export type Viewport = (typeof VIEWPORTS)[number];

export type ViewerMode = "preview" | "install" | "source";

export const DEFAULT_FRAMEWORK: Framework = "mantine";
export const DEFAULT_TAB: InspectorTab = "preview";
export const DEFAULT_VIEWPORT: Viewport = "desktop";

export interface WorkbenchState {
  framework: Framework;
  tab: InspectorTab;
  viewport: Viewport;
}

/** The workbench viewer shows Install or Source only for those tabs. */
export function tabToViewer(tab: InspectorTab): ViewerMode {
  return tab === "install" || tab === "source" ? tab : "preview";
}

interface SearchParamsLike {
  get: (key: string) => string | null;
}

function pick<T extends string>(
  allowed: readonly T[],
  raw: string | null,
  fallback: T,
): T {
  return allowed.find((value) => value === raw) ?? fallback;
}

/** Old shared links used `?tab=code`; it is now the `source` tab. */
const LEGACY_TABS: Readonly<Record<string, InspectorTab>> = { code: "source" };

export function parseWorkbenchParams(params: SearchParamsLike): WorkbenchState {
  const rawTab = params.get("tab");
  return {
    framework: pick(FRAMEWORKS, params.get("fw"), DEFAULT_FRAMEWORK),
    tab: pick(
      INSPECTOR_TABS,
      rawTab === null ? null : (LEGACY_TABS[rawTab] ?? rawTab),
      DEFAULT_TAB,
    ),
    viewport: pick(VIEWPORTS, params.get("vp"), DEFAULT_VIEWPORT),
  };
}

/** Builds a canonical query string containing only non-default values. */
export function buildWorkbenchQuery(state: WorkbenchState): string {
  const parts: string[] = [];
  if (state.framework !== DEFAULT_FRAMEWORK)
    parts.push(`fw=${state.framework}`);
  if (state.tab !== DEFAULT_TAB) parts.push(`tab=${state.tab}`);
  if (state.viewport !== DEFAULT_VIEWPORT) parts.push(`vp=${state.viewport}`);
  return parts.join("&");
}
