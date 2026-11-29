import { InstallCommand } from "@/components/preview/install-command";
import { CopyButton } from "@/components/preview/copy-button";
import {
  type UsedPattern,
  UsedPatternLinks,
} from "@/components/workbench/used-patterns";
import {
  copyPasteInstall,
  installCommand,
  installNotes,
  usesShadcnCli,
} from "@/lib/install-commands";
import type { Framework } from "@/lib/workbench-params";

interface InstallPanelProps {
  /** The pattern id or block slug. */
  patternId: string;
  framework: Framework;
  /** The registry item's files and npm dependencies for this UI library. */
  shown: {
    files: readonly { name: string; content: string }[];
    dependencies: readonly string[];
  };
  /** Set for a block: the patterns it imports, which it needs installed too. */
  usedPatterns?: readonly UsedPattern[];
}

export function InstallPanel({
  patternId,
  framework,
  shown,
  usedPatterns,
}: Readonly<InstallPanelProps>) {
  const isBlock = usedPatterns !== undefined;
  const notes = installNotes(
    patternId,
    framework,
    usedPatterns?.map((p) => p.id),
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
    isBlock ? "block" : "pattern",
  );
  return (
    <div className="flex flex-col gap-3 p-4">
      <ol className="text-muted-foreground list-decimal space-y-3 pl-5 text-sm">
        {dependencyCommand ? (
          <li>
            <div className="flex flex-col gap-2">
              <span>
                Install the packages this {isBlock ? "block" : "pattern"} needs.
              </span>
              <InstallCommand command={dependencyCommand} />
            </div>
          </li>
        ) : null}
        {isBlock ? (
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
              <UsedPatternLinks
                patterns={usedPatterns}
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
              {isBlock
                ? " Keep it beside the pattern folders so its imports resolve."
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
