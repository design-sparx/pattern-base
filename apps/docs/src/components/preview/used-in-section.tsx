import { IconChevronRight } from "@tabler/icons-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUseCaseById, type UsedInEntry } from "@/data/blocks";
import { getPatternBySlug } from "@/data/patterns";

interface UsedInSectionProps {
  entries: readonly UsedInEntry[];
}

/** Cards for the blocks and screens a pattern is used in. */
export function UsedInSection({ entries }: Readonly<UsedInSectionProps>) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Used in</CardTitle>
        <CardDescription>
          Blocks and screens that bring this pattern together with others.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-3 md:grid-cols-2">
          {entries.map((entry) => {
            const useCase = getUseCaseById(entry.useCase);
            const combinedWith = entry.combinedWith
              .map((id) => getPatternBySlug(id)?.name)
              .filter((name): name is string => Boolean(name));
            return (
              <li key={`${entry.kind}:${entry.slug}`}>
                <Link
                  href={`/${entry.kind}s/${entry.slug}`}
                  className="hover:border-primary group flex h-full flex-col gap-2 rounded-lg border p-3 no-underline transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="capitalize">
                      {entry.kind}
                    </Badge>
                    {useCase ? (
                      <Badge variant="secondary">
                        <span aria-hidden>{useCase.icon}</span> {useCase.name}
                      </Badge>
                    ) : null}
                  </div>
                  <div className="text-foreground flex items-center gap-1 text-sm font-medium">
                    {entry.name}
                    <IconChevronRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                  {combinedWith.length ? (
                    <p className="text-muted-foreground text-xs">
                      Combined with {combinedWith.join(", ")}
                    </p>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
