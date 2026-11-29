"use client";

import { IconLayoutDashboard, IconStack2 } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  blocks,
  getBlockSearchText,
  getScreenSearchText,
  screens,
} from "@/data/blocks";
import { categories, patterns } from "@/data/patterns";
import { getCategoryIcon } from "@/lib/category-icons";

interface SpotlightContextValue {
  open: () => void;
  close: () => void;
}

const SpotlightContext = createContext<SpotlightContextValue | null>(null);

export function useSpotlight(): SpotlightContextValue {
  const ctx = useContext(SpotlightContext);
  if (!ctx) {
    throw new Error("useSpotlight must be used within a SpotlightProvider");
  }
  return ctx;
}

export function SpotlightProvider({
  children,
}: {
  children?: React.ReactNode;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const openSpotlight = useCallback(() => {
    setOpen(true);
  }, []);

  const closeSpotlight = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const groups = useMemo(
    () =>
      categories
        .map((category) => ({
          category,
          items: patterns.filter((p) => p.category === category.id),
        }))
        .filter((group) => group.items.length > 0),
    [],
  );

  const contextValue = useMemo<SpotlightContextValue>(
    () => ({ open: openSpotlight, close: closeSpotlight }),
    [openSpotlight, closeSpotlight],
  );

  return (
    <SpotlightContext.Provider value={contextValue}>
      {children}
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search patterns, blocks and screens"
        description="Search for a pattern, block, screen, category, or tag"
      >
        <Command>
          <CommandInput
            autoFocus
            placeholder="Search patterns, blocks and screens..."
          />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            {groups.map(({ category, items }) => {
              const Icon = getCategoryIcon(category.id);
              return (
                <CommandGroup key={category.id} heading={category.name}>
                  {items.map((pattern) => (
                    <CommandItem
                      key={pattern.id}
                      value={`${pattern.name} ${pattern.description} ${pattern.tags.join(" ")} ${category.name}`}
                      onSelect={() => {
                        router.push(
                          `/patterns/${pattern.category}/${pattern.slug}`,
                        );
                        closeSpotlight();
                      }}
                      className="py-2"
                    >
                      <Icon className="text-muted-foreground shrink-0" />
                      <div className="flex flex-col">
                        <span>{pattern.name}</span>
                        <span className="text-muted-foreground text-xs">
                          {pattern.description}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              );
            })}
            <CommandGroup heading="Blocks">
              {blocks.map((block) => (
                <CommandItem
                  key={block.slug}
                  value={getBlockSearchText(block)}
                  onSelect={() => {
                    router.push(`/blocks/${block.slug}`);
                    closeSpotlight();
                  }}
                  className="py-2"
                >
                  <IconStack2 className="text-muted-foreground shrink-0" />
                  <div className="flex flex-col">
                    <span>{block.name}</span>
                    <span className="text-muted-foreground text-xs">
                      {block.job}
                    </span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Screens">
              {screens.map((screen) => (
                <CommandItem
                  key={screen.slug}
                  value={getScreenSearchText(screen)}
                  onSelect={() => {
                    router.push(`/screens/${screen.slug}`);
                    closeSpotlight();
                  }}
                  className="py-2"
                >
                  <IconLayoutDashboard className="text-muted-foreground shrink-0" />
                  <div className="flex flex-col">
                    <span>{screen.name}</span>
                    <span className="text-muted-foreground text-xs">
                      {screen.description}
                    </span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </SpotlightContext.Provider>
  );
}
