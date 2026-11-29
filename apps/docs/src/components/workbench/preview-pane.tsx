"use client";

import {
  IconDeviceDesktop,
  IconDeviceMobile,
  IconDeviceTablet,
} from "@tabler/icons-react";
import { useEffect } from "react";

import {
  LazyAntdSlot,
  LazyMantineSlot,
  LazyShadcnSlot,
  preloadInactiveSlots,
} from "./framework-slots";
import { InstallPanel } from "./install-panel";
import { type Composition, UsedItemLinks } from "./used-items";
import { useWorkbench } from "./workbench-context";

import { CodeBlock } from "@/components/preview/code-block";
import { PreviewErrorBoundary } from "@/components/preview/error-boundary";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Card, CardContent } from "@/components/ui/card";
import type { PatternSources } from "@/data/registry-sources";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  type Framework,
  tabToViewer,
  type Viewport,
  VIEWPORTS,
} from "@/lib/workbench-params";

const viewportIcons: Record<Viewport, React.ElementType> = {
  mobile: IconDeviceMobile,
  tablet: IconDeviceTablet,
  desktop: IconDeviceDesktop,
};
const viewportWidths: Record<Viewport, number | undefined> = {
  mobile: 375,
  tablet: 768,
  desktop: 1024,
};

const FRAMEWORK_SLOTS: Record<Framework, React.ElementType> = {
  mantine: LazyMantineSlot,
  antd: LazyAntdSlot,
  shadcn: LazyShadcnSlot,
};

const pillItem =
  "text-muted-foreground data-[state=on]:text-foreground max-md:h-10 max-md:flex-1 rounded-full px-3";

const viewerItem =
  "text-muted-foreground data-[state=on]:bg-primary data-[state=on]:text-primary-foreground max-md:h-10 max-md:flex-1 rounded-full px-4";

interface PreviewPaneProps {
  patternId: string;
  /** The registry item files per UI library: exactly what the registry installs. */
  sources: PatternSources;
  /** Set for a block or screen: what it uses, linked from Install and Source. */
  composition?: Composition;
}

export function PreviewPane({
  patternId,
  sources,
  composition,
}: Readonly<PreviewPaneProps>) {
  const { framework, viewport, tab, setFramework, setViewport, setTab } =
    useWorkbench();
  const viewer = tabToViewer(tab);
  const ActiveSlot = FRAMEWORK_SLOTS[framework];

  // Warm the other framework chunks once, after first paint.
  useEffect(() => {
    preloadInactiveSlots(framework);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- warm once on mount only
  }, []);

  return (
    <Card className="overflow-hidden">
      {/* Single-row toolbar: framework pills | preview/code toggle | devices */}
      <div className="mx-4 rounded-lg border p-2">
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <ToggleGroup
            type="single"
            value={framework}
            onValueChange={(value) => {
              if (value) setFramework(value as Framework);
            }}
            variant="outline"
            className="w-full gap-1 md:w-fit"
            aria-label="Framework"
          >
            <ToggleGroupItem value="mantine" className={pillItem}>
              Mantine
            </ToggleGroupItem>
            <ToggleGroupItem value="antd" className={pillItem}>
              Ant Design
            </ToggleGroupItem>
            <ToggleGroupItem value="shadcn" className={pillItem}>
              shadcn/ui
            </ToggleGroupItem>
          </ToggleGroup>

          <ToggleGroup
            type="single"
            value={viewer}
            onValueChange={(value) => {
              if (
                value === "install" ||
                value === "source" ||
                value === "preview"
              )
                setTab(value);
            }}
            variant="outline"
            className="w-full gap-1 md:w-fit"
            aria-label="Preview, install or source view"
          >
            <ToggleGroupItem value="preview" className={viewerItem}>
              Preview
            </ToggleGroupItem>
            <ToggleGroupItem value="install" className={viewerItem}>
              Install
            </ToggleGroupItem>
            <ToggleGroupItem value="source" className={viewerItem}>
              Source
            </ToggleGroupItem>
          </ToggleGroup>

          {/* A phone is already the viewport, so the device switcher only shows from md up. */}
          <ButtonGroup orientation="horizontal" className="max-md:hidden">
            <TooltipProvider>
              {VIEWPORTS.map((vp) => {
                const Icon = viewportIcons[vp];
                const label = vp.charAt(0).toUpperCase() + vp.slice(1);
                return (
                  <Tooltip key={vp}>
                    <TooltipTrigger asChild>
                      <Button
                        variant={viewport === vp ? "secondary" : "ghost"}
                        size="icon-sm"
                        aria-label={label}
                        aria-pressed={viewport === vp}
                        onClick={() => {
                          setViewport(vp);
                        }}
                      >
                        <Icon size={14} />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{label}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </TooltipProvider>
          </ButtonGroup>
        </div>
      </div>

      {viewer === "install" ? (
        <CardContent className="p-0">
          <InstallPanel
            patternId={patternId}
            framework={framework}
            shown={sources[framework]}
            composition={composition}
          />
        </CardContent>
      ) : viewer === "source" ? (
        <CardContent className="p-0">
          <div className="flex flex-col gap-4 p-4">
            {composition ? (
              <div className="flex flex-col gap-2">
                <p className="text-muted-foreground text-sm">
                  These are the {composition.kind}&apos;s own files. The{" "}
                  {composition.kind === "block" ? "patterns" : "blocks"} it uses
                  have their own Source tabs:
                </p>
                <UsedItemLinks
                  items={
                    composition.kind === "block"
                      ? composition.patterns
                      : composition.blocks
                  }
                  framework={framework}
                  tab="source"
                />
              </div>
            ) : null}
            {sources[framework].files.map((file) => (
              <CodeBlock
                key={file.name}
                code={file.content}
                filename={file.name}
              />
            ))}
          </div>
        </CardContent>
      ) : (
        <CardContent className="p-0">
          <div className="flex min-h-[340px] items-center justify-center">
            <div
              className="relative px-2"
              style={{
                width: viewportWidths[viewport],
                maxWidth: "100%",
                transition: "width 200ms ease",
              }}
            >
              <div
                className={`preview-wrapper relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900`}
              >
                {/* A screen fills its frame edge to edge, as it would a page. */}
                <div
                  className={`bg-white dark:bg-neutral-900 ${composition?.kind === "screen" ? "" : "p-4"}`}
                >
                  <PreviewErrorBoundary
                    key={`${patternId}-${framework}`}
                    patternId={patternId}
                  >
                    <ActiveSlot patternId={patternId} />
                  </PreviewErrorBoundary>
                </div>
              </div>
            </div>
          </div>
          <p className="text-muted-foreground text-center text-xs">
            Rendered live from the same source you copy into your project
          </p>
        </CardContent>
      )}
    </Card>
  );
}
