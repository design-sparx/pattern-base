import { CopyButton } from "@/components/preview/copy-button";
import { InstallCommand } from "@/components/preview/install-command";
import {
  type Composition,
  UsedItemLinks,
} from "@/components/workbench/used-items";
import {
  copyPasteInstall,
  installCommand,
  installNotes,
  usesShadcnCli,
} from "@/lib/install-commands";
import type { Framework } from "@/lib/workbench-params";

interface InstallPanelProps {
  /** The pattern id, block slug or screen slug. */
  patternId: string;
  framework: Framework;
  /** The registry item's files and npm dependencies for this UI library. */
  shown: {
    files: readonly { name: string; content: string }[];
    dependencies: readonly string[];
  };
  /** Set for a block or screen: what it imports, which it needs installed too. */
  composition?: Composition;
}

export function InstallPanel({
  patternId,
  framework,
  shown,
  composition,
}: Readonly<InstallPanelProps>) {
  const kind = composition?.kind ?? "pattern";
  const notes = installNotes(
    patternId,
    framework,
    composition?.kind === "block"
      ? composition.patterns.map((p) => p.id)
      : composition?.patternIds,
    kind,
  );

  if (usesShadcnCli(framework)) {
    return (
      <div className="flex flex-col gap-3 p-4">
        <InstallCommand command={installCommand(patternId, framework)} />
        <NoteList notes={notes} />
      </div>
    );
  }

  const { dependencyCommand, folder, copyAll } = copyPasteInstall(
    patternId,
    shown,
    kind,
  );
  return (
    <div className="flex flex-col gap-3 p-4">
      <ol className="text-muted-foreground list-decimal space-y-3 pl-5 text-sm">
        {dependencyCommand ? (
          <li>
            <div className="flex flex-col gap-2">
              <span>Install the packages this {kind} needs.</span>
              <InstallCommand command={dependencyCommand} />
            </div>
          </li>
        ) : null}
        {composition?.kind === "block" ? (
          <li>
            <div className="flex flex-col gap-2">
              <span>
                Install each pattern it uses first: open its Source tab and copy
                the packages and files. The block imports them from{" "}
                <code className="text-foreground font-mono">
                  src/components/patternbase/&lt;pattern&gt;/
                </code>
                .
              </span>
              <UsedItemLinks
                items={composition.patterns}
                framework={framework}
                tab="source"
              />
            </div>
          </li>
        ) : null}
        {composition?.kind === "screen" ? (
          <li>
            <div className="flex flex-col gap-2">
              <span>
                Install each block it is built from first: open its Source tab
                and copy the packages and files, then do the same for the
                patterns that block lists. The screen imports the blocks from{" "}
                <code className="text-foreground font-mono">
                  src/components/patternbase/blocks/&lt;block&gt;/
                </code>
                .
              </span>
              <UsedItemLinks
                items={composition.blocks}
                framework={framework}
                tab="source"
              />
            </div>
          </li>
        ) : null}
        <li>
          <div className="flex flex-wrap items-center gap-2">
            <span>
              Copy the files from the Source tab into{" "}
              <code className="text-foreground font-mono">{folder}</code>.
              {composition
                ? ` Keep it beside the ${composition.kind === "block" ? "pattern" : "block and pattern"} folders so its imports resolve.`
                : " You can move the folder anywhere in your project."}
            </span>
            <CopyButton text={copyAll} label="Copy all files" />
          </div>
        </li>
      </ol>
      <NoteList notes={notes} />
    </div>
  );
}

function NoteList({ notes }: Readonly<{ notes: readonly string[] }>) {
  if (notes.length === 0) return null;
  return (
    <ul className="text-muted-foreground list-disc space-y-1 pl-5 text-sm">
      {notes.map((note) => (
        <li key={note}>{note}</li>
      ))}
    </ul>
  );
}
