import { IconChevronRight } from "@tabler/icons-react";
import Link from "next/link";

import type { CategoryInfo, PatternMeta } from "@patternbase/core";

import { getCategoryIcon } from "@/lib/category-icons";

export interface PatternCardEntry {
  pattern: PatternMeta;
  category: CategoryInfo;
  /** What the pattern does in the block or screen. */
  role: string;
  /** Names where it comes from, such as the block of a screen's pattern. */
  via?: string;
}

interface PatternCardListProps {
  entries: readonly PatternCardEntry[];
}

/** Cards linking to the pattern pages a block or screen is built from. */
export function PatternCardList({ entries }: Readonly<PatternCardListProps>) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {entries.map(({ pattern, category, role, via }) => {
        const Icon = getCategoryIcon(category.id);
        return (
          <li key={pattern.id}>
            <Link
              href={`/patterns/${category.id}/${pattern.slug}`}
              className="hover:border-primary group flex h-full items-start gap-3 rounded-lg border p-3 no-underline transition-colors"
            >
              <div className="border-border flex size-9 shrink-0 items-center justify-center rounded-lg border">
                <Icon size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-foreground flex items-center gap-1 text-sm font-medium">
                  {pattern.name}
                  <IconChevronRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </div>
                <div className="text-muted-foreground text-xs">
                  {category.name}
                  {via ? ` · ${via}` : null}
                </div>
                <p className="text-muted-foreground mt-1 text-sm">{role}</p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
