"use client";

import { InstallCommand } from "@/components/preview/install-command";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Framework } from "@/lib/workbench-params";

export interface UpdateCommandSet {
  uiLibrary: Framework;
  label: string;
  /** shadcn only: the CLI commands to review and apply an update. */
  commands?: { review: string; apply: string };
  /** Plain-language steps for UI libraries with no CLI (copy-paste). */
  guidance?: string;
}

interface UpdateCommandsProps {
  commands: readonly UpdateCommandSet[];
  defaultUiLibrary: Framework;
}

export function UpdateCommands({
  commands,
  defaultUiLibrary,
}: Readonly<UpdateCommandsProps>) {
  return (
    <Tabs defaultValue={defaultUiLibrary} className="gap-3">
      <TabsList aria-label="UI library">
        {commands.map(({ uiLibrary, label }) => (
          <TabsTrigger key={uiLibrary} value={uiLibrary}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {commands.map(({ uiLibrary, commands: cli, guidance }) => (
        <TabsContent key={uiLibrary} value={uiLibrary}>
          <div className="flex flex-col gap-3">
            {guidance ? (
              <p className="text-muted-foreground text-sm">{guidance}</p>
            ) : null}
            {cli ? (
              <>
                <p className="text-muted-foreground text-sm">
                  Run <code className="font-mono">--diff</code> to review the
                  differences from your copy, then{" "}
                  <code className="font-mono">--overwrite</code> to apply them.
                  Overwriting replaces the files in the installed folder, so
                  commit your own edits first.
                </p>
                <InstallCommand label="Review" command={cli.review} />
                <InstallCommand label="Apply" command={cli.apply} />
              </>
            ) : null}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
