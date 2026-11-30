import Link from "next/link";

import type { Framework } from "@/lib/workbench-params";

/** A pattern or block a block or screen imports, with the link to its page. */
export interface UsedItem {
  id: string;
  name: string;
  /** The item's page, e.g. `/patterns/prompt-actions/open-input` or `/blocks/chat-composer`. */
  href: string;
}

/**
 * What a block or screen is built from: a block's patterns, a screen's blocks
 * (with every pattern id of those blocks, which setup notes depend on).
 */
export type Composition =
  | { kind: "block"; patterns: readonly UsedItem[] }
  | {
      kind: "screen";
      blocks: readonly UsedItem[];
      patternIds: readonly string[];
    };

interface UsedItemLinksProps {
  items: readonly UsedItem[];
  framework: Framework;
  /** Where each link opens the item's workbench. */
  tab: "install" | "source";
}

/** Links to each item's own Install or Source tab, in the current UI library. */
export function UsedItemLinks({
  items,
  framework,
  tab,
}: Readonly<UsedItemLinksProps>) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={`${item.href}?fw=${framework}&tab=${tab}`}
            className="text-primary hover:bg-primary/10 border-primary/20 inline-flex rounded-full border px-3 py-1 text-sm no-underline transition-colors"
          >
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
