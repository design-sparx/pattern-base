"use client";

import { IconSearch } from "@tabler/icons-react";
import { cn } from "cn";
import { useRef } from "react";

import { useToolbarShortcuts } from "./use-toolbar-shortcuts";

import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { blocks, getBlocksByUseCase, getVisibleUseCases } from "@/data/blocks";

interface BlocksToolbarProps {
  query: string;
  activeUseCase: string;
  onQueryChange: (query: string) => void;
  onUseCaseChange: (useCase: string) => void;
  className?: string;
}

const pillClass =
  "text-muted-foreground data-[state=on]:text-foreground flex-none gap-1.5 rounded-full px-3";

export function BlocksToolbar({
  query,
  activeUseCase,
  onQueryChange,
  onUseCaseChange,
  className,
}: BlocksToolbarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  useToolbarShortcuts(inputRef, () => {
    onQueryChange("");
  });

  return (
    <div
      className={cn(
        "border-border bg-background/80 flex flex-wrap items-center gap-3 rounded-2xl border px-3 py-2.5 shadow-sm backdrop-blur-xl",
        className,
      )}
    >
      <div className="relative w-full md:w-72">
        <IconSearch
          className="text-muted-foreground absolute left-3 top-1/2 size-4 -translate-y-1/2"
          aria-hidden
        />
        <Input
          ref={inputRef}
          placeholder="Filter blocks…"
          value={query}
          onChange={(e) => {
            onQueryChange(e.target.value);
          }}
          className="pl-9"
          aria-label="Filter blocks by name, job or use case"
        />
      </div>

      <ToggleGroup
        type="single"
        variant="outline"
        value={activeUseCase}
        onValueChange={(value) => {
          if (value) onUseCaseChange(value);
        }}
        className="flex-wrap"
      >
        <ToggleGroupItem value="all" className={pillClass}>
          All blocks
          <span className="font-mono text-xs opacity-70">{blocks.length}</span>
        </ToggleGroupItem>
        {getVisibleUseCases().map((useCase) => (
          <ToggleGroupItem
            key={useCase.id}
            value={useCase.id}
            className={pillClass}
          >
            <span aria-hidden>{useCase.icon}</span>
            {useCase.name}
            <span className="font-mono text-xs opacity-70">
              {getBlocksByUseCase(useCase.id).length}
            </span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
