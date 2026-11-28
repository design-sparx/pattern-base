import { InstallCommand } from "@/components/preview/install-command";
import { installCommand, installNotes } from "@/lib/install-commands";
import type { Framework } from "@/lib/workbench-params";

interface InstallPanelProps {
  patternId: string;
  framework: Framework;
}

export function InstallPanel({
  patternId,
  framework,
}: Readonly<InstallPanelProps>) {
  return (
    <div className="flex flex-col gap-3 p-4">
      <InstallCommand command={installCommand(patternId, framework)} />
      <ul className="text-muted-foreground list-disc space-y-1 pl-5 text-sm">
        {installNotes(patternId, framework).map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}
