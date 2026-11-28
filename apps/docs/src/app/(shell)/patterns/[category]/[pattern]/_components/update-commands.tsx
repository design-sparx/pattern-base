"use client";

import { InstallCommand } from "@/components/preview/install-command";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Framework } from "@/lib/workbench-params";

export interface UpdateCommandSet {
  uiLibrary: Framework;
  label: string;
  review: string;
  apply: string;
  /** Optional line shown above the commands, e.g. the installer note. */
  note?: string;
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
      {commands.map(({ uiLibrary, review, apply, note }) => (
        <TabsContent key={uiLibrary} value={uiLibrary}>
          <div className="flex flex-col gap-3">
            {note ? (
              <p className="text-muted-foreground text-sm">{note}</p>
            ) : null}
            <InstallCommand label="Review" command={review} />
            <InstallCommand label="Apply" command={apply} />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
