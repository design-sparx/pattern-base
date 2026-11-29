"use client";

import { IconSearch } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";

import { BlocksToolbar } from "@/components/browse/blocks-toolbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  blocks,
  filterBlocks,
  getBlocksByUseCase,
  getScreensByUseCase,
  getVisibleUseCases,
  type BlockMeta,
  type UseCase,
} from "@/data/blocks";
import { getPatternBySlug } from "@/data/patterns";
import { getCategoryIcon } from "@/lib/category-icons";

function BlockCard({ block }: { block: BlockMeta }) {
  const used = block.patterns.flatMap(({ id }) => {
    const pattern = getPatternBySlug(id);
    return pattern ? [pattern] : [];
  });

  return (
    <Link
      href={`/blocks/${block.slug}`}
      className="border-border hover:border-primary/40 hover:bg-muted/40 group flex flex-col gap-3 rounded-xl border p-3 no-underline transition-colors"
    >
      <div
        aria-hidden
        className="bg-muted/60 flex h-20 items-center justify-center gap-2 rounded-lg"
      >
        {used.map((pattern) => {
          const Icon = getCategoryIcon(pattern.category);
          return (
            <span
              key={pattern.id}
              className="bg-background text-muted-foreground flex size-9 items-center justify-center rounded-lg border shadow-sm"
            >
              <Icon className="size-4" />
            </span>
          );
        })}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-foreground group-hover:text-primary text-sm font-semibold transition-colors">
          {block.name}
        </span>
        <span className="text-muted-foreground text-sm leading-snug">
          {block.job}
        </span>
      </div>
      <ul className="mt-auto flex flex-wrap gap-1.5">
        {used.map((pattern) => (
          <li key={pattern.id}>
            <Badge variant="secondary" className="font-normal">
              {pattern.name}
            </Badge>
          </li>
        ))}
      </ul>
    </Link>
  );
}

function UseCaseGroup({
  useCase,
  matches,
}: {
  useCase: UseCase;
  matches: BlockMeta[];
}) {
  if (matches.length === 0) return null;
  const total = getBlocksByUseCase(useCase.id).length;
  const composedInto = getScreensByUseCase(useCase.id);

  return (
    <Card size="sm" className="rounded-2xl">
      <CardHeader className="flex flex-row items-center gap-3">
        <span
          aria-hidden
          className="bg-primary/10 flex size-11 shrink-0 items-center justify-center rounded-xl text-xl"
        >
          {useCase.icon}
        </span>
        <div className="min-w-0 flex-1">
          <CardTitle>{useCase.name}</CardTitle>
          <CardDescription className="truncate">
            {useCase.description}
          </CardDescription>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <Badge variant="secondary" className="tabular-nums">
            {matches.length === total
              ? `${String(total)} blocks`
              : `${String(matches.length)} of ${String(total)}`}
          </Badge>
          <Link
            href={`/blocks/use-case/${useCase.id}`}
            className="text-primary hover:text-primary/85 flex items-center gap-1 text-sm font-semibold no-underline transition-colors"
          >
            View all
            <span aria-hidden>→</span>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map((block) => (
          <BlockCard key={block.slug} block={block} />
        ))}
      </CardContent>
      {composedInto.length > 0 ? (
        <CardFooter className="flex flex-wrap gap-x-4 gap-y-1">
          {composedInto.map((screen) => (
            <Link
              key={screen.slug}
              href={`/screens/${screen.slug}`}
              className="text-primary hover:text-primary/85 flex items-center gap-1 text-sm font-semibold no-underline transition-colors"
            >
              Composed into the {screen.name} screen
              <span aria-hidden>→</span>
            </Link>
          ))}
        </CardFooter>
      ) : null}
    </Card>
  );
}

interface BlocksIndexProps {
  /** A use case id to start filtered on, or `all`. */
  initialUseCase?: string;
}

export function BlocksIndex({ initialUseCase = "all" }: BlocksIndexProps) {
  const [query, setQuery] = useState("");
  const [useCase, setUseCase] = useState(initialUseCase);

  const scope = useCase === "all" ? blocks : getBlocksByUseCase(useCase);
  const matches = filterBlocks(scope, query);

  const clearFilters = () => {
    setQuery("");
    setUseCase("all");
  };

  return (
    <div className="flex min-h-full flex-col">
      <BlocksToolbar
        query={query}
        activeUseCase={useCase}
        onQueryChange={setQuery}
        onUseCaseChange={setUseCase}
        className="sticky top-2 z-10"
      />

      {matches.length === 0 ? (
        <Empty className="mt-4 min-h-64 border">
          <EmptyMedia variant="icon">
            <IconSearch />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>No blocks found</EmptyTitle>
            <EmptyDescription>Try a different keyword.</EmptyDescription>
          </EmptyHeader>
          <Button size="sm" className="rounded-full" onClick={clearFilters}>
            Clear filters
          </Button>
        </Empty>
      ) : (
        <div className="mt-4 flex flex-col gap-2">
          {getVisibleUseCases().map((group) => (
            <UseCaseGroup
              key={group.id}
              useCase={group}
              matches={matches.filter((b) => b.useCase === group.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
