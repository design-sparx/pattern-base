import { UpdateCommands } from "./update-commands";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPatternChangelog } from "@/data/pattern-changelog";
import { installerNote, updateCommands } from "@/lib/install-commands";
import {
  DEFAULT_FRAMEWORK,
  type Framework,
  FRAMEWORKS,
} from "@/lib/workbench-params";

const UI_LIBRARY_LABELS: Record<Framework, string> = {
  mantine: "Mantine",
  antd: "Ant Design",
  shadcn: "shadcn/ui",
};

interface PatternUpdatesProps {
  patternId: string;
}

export function PatternUpdates({ patternId }: Readonly<PatternUpdatesProps>) {
  const changes = getPatternChangelog(patternId);
  const commands = FRAMEWORKS.map((uiLibrary) => ({
    uiLibrary,
    label: UI_LIBRARY_LABELS[uiLibrary],
    note: installerNote(uiLibrary),
    ...updateCommands(patternId, uiLibrary),
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Updates</CardTitle>
        <CardDescription>
          Installed code is yours and never updates itself. Check the changes
          below, review them against your copy, then apply what you want.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Recent changes</h3>
          {changes.length ? (
            <ul className="flex flex-col gap-3">
              {changes.map((change) => (
                <li
                  key={`${change.version}-${change.date}-${change.summary}`}
                  className="flex flex-col gap-1.5 text-sm"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">
                      {change.version === "unreleased"
                        ? "Unreleased"
                        : `v${change.version}`}
                    </Badge>
                    <time
                      dateTime={change.date}
                      className="text-muted-foreground text-xs"
                    >
                      {change.date}
                    </time>
                    {change.uiLibraries.map((uiLibrary) => (
                      <Badge key={uiLibrary} variant="outline">
                        {UI_LIBRARY_LABELS[uiLibrary]}
                      </Badge>
                    ))}
                  </div>
                  <p>{change.summary}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm">
              No changes since release.
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Update an installed copy</h3>
          <p className="text-muted-foreground text-sm">
            Run <code className="font-mono">--diff</code> to review the
            differences from your copy, then{" "}
            <code className="font-mono">--overwrite</code> to apply them.
            Overwriting replaces the files in the installed folder, so commit
            your own edits first.
          </p>
          <UpdateCommands
            commands={commands}
            defaultUiLibrary={DEFAULT_FRAMEWORK}
          />
        </div>
      </CardContent>
    </Card>
  );
}
