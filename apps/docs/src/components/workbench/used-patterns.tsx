import Link from "next/link";

import type { Framework } from "@/lib/workbench-params";

/** A pattern a block imports, with the link to its page. */
export interface UsedPattern {
  id: string;
  name: string;
  /** The pattern page, e.g. `/patterns/prompt-actions/open-input`. */
  href: string;
}

interface UsedPatternLinksProps {
  patterns: readonly UsedPattern[];
  framework: Framework;
  /** Where each link opens the pattern's workbench. */
  tab: "install" | "source";
}

/** Links to each pattern's own Install or Source tab, in the current UI library. */
export function UsedPatternLinks({
  patterns,
  framework,
  tab,
}: Readonly<UsedPatternLinksProps>) {
  return (
    <ul className="flex flex-wrap gap-2">
      {patterns.map((pattern) => (
        <li key={pattern.id}>
          <Link
            href={`${pattern.href}?fw=${framework}&tab=${tab}`}
            className="text-primary hover:bg-primary/10 border-primary/20 inline-flex rounded-full border px-3 py-1 text-sm no-underline transition-colors"
          >
            {pattern.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
