import { IconChevronRight } from "@tabler/icons-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ItemUpdates } from "@/components/preview/item-updates";
import { PatternCardList } from "@/components/preview/pattern-cards";
import { PropsTable } from "@/components/preview/props-table";
import { TableOfContents } from "@/components/preview/table-of-contents";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PreviewSection } from "@/components/workbench/preview-section";
import type { UsedItem } from "@/components/workbench/used-items";
import {
  getBlockBySlug,
  getScreenBySlug,
  getScreenPatterns,
  getUseCaseById,
  screens,
} from "@/data/blocks";
import { getCategoryById, getPatternBySlug } from "@/data/patterns";
import { propsData } from "@/data/props-data";
import { registrySources } from "@/data/registry-sources";

interface ScreenPageParams {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ScreenPageParams): Promise<Metadata> {
  const { slug } = await params;
  const screen = getScreenBySlug(slug);
  if (!screen) return {};
  return {
    title: screen.name,
    description: screen.description,
    openGraph: {
      title: `${screen.name} | PatternBase`,
      description: screen.description,
    },
  };
}

export function generateStaticParams() {
  return screens.map((s) => ({ slug: s.slug }));
}

export default async function ScreenPage({
  params,
}: Readonly<ScreenPageParams>) {
  const { slug } = await params;
  const screen = getScreenBySlug(slug);
  if (!screen) notFound();

  const useCase = getUseCaseById(screen.useCase);
  const sources = registrySources[screen.slug];
  const propDefinitions = propsData[screen.slug] ?? [];

  const blocksUsed = screen.blocks.flatMap((blockSlug) => {
    const block = getBlockBySlug(blockSlug);
    return block ? [block] : [];
  });
  const usedBlocks: UsedItem[] = blocksUsed.map((block) => ({
    id: block.slug,
    name: block.name,
    href: `/blocks/${block.slug}`,
  }));

  const screenPatterns = getScreenPatterns(screen);
  const patternEntries = screenPatterns.flatMap(({ id, role, blockSlug }) => {
    const pattern = getPatternBySlug(id);
    const category = pattern && getCategoryById(pattern.category);
    return pattern && category
      ? [
          {
            pattern,
            category,
            role,
            via: getBlockBySlug(blockSlug)?.name,
          },
        ]
      : [];
  });

  const tocItems = [
    { id: "overview", label: "Overview" },
    { id: "demo", label: "Interactive Demo" },
    { id: "blocks-used", label: "Blocks used" },
    { id: "patterns", label: "Patterns" },
    { id: "updates", label: "Updates" },
    ...(propDefinitions.length ? [{ id: "props", label: "Props" }] : []),
    ...(screen.aiSdkGuide ? [{ id: "ai-sdk", label: "AI SDK guide" }] : []),
  ];

  return (
    <div className="flex min-h-full flex-col gap-4">
      <div className="grid gap-4 xl:grid-cols-[1fr_16rem]">
        <div className="flex min-w-0 flex-col gap-4">
          <section id="overview" className="scroll-mt-24">
            <Card>
              <CardContent>
                <div className="flex min-w-0 flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-xl font-semibold">
                      {screen.name}
                    </CardTitle>
                    {useCase ? (
                      <Badge variant="secondary">
                        <span aria-hidden>{useCase.icon}</span> {useCase.name}
                      </Badge>
                    ) : null}
                  </div>
                  <CardDescription className="max-w-prose">
                    {screen.description}
                  </CardDescription>
                </div>
              </CardContent>
            </Card>
          </section>

          {!sources ? (
            <p className="text-red-600 dark:text-red-400">
              Registry sources missing for {`"${screen.slug}"`} — run{" "}
              <code className="bg-muted rounded px-1.5 py-0.5 text-xs">
                pnpm generate-registry
              </code>
              .
            </p>
          ) : (
            <section id="demo" className="scroll-mt-24">
              <PreviewSection
                patternId={screen.slug}
                sources={sources}
                composition={{
                  kind: "screen",
                  blocks: usedBlocks,
                  patternIds: screenPatterns.map((p) => p.id),
                }}
              />
            </section>
          )}

          <section id="blocks-used" className="scroll-mt-24">
            <Card>
              <CardHeader>
                <CardTitle>Blocks used</CardTitle>
                <CardDescription>
                  Installing this screen installs these blocks, and the patterns
                  they use.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-3 md:grid-cols-2">
                  {blocksUsed.map((block) => (
                    <li key={block.slug}>
                      <Link
                        href={`/blocks/${block.slug}`}
                        className="hover:border-primary group flex h-full flex-col gap-1 rounded-lg border p-3 no-underline transition-colors"
                      >
                        <div className="text-foreground flex items-center gap-1 text-sm font-medium">
                          {block.name}
                          <IconChevronRight
                            size={14}
                            className="transition-transform group-hover:translate-x-0.5"
                          />
                        </div>
                        <p className="text-muted-foreground text-sm">
                          {block.job}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>

          <section id="patterns" className="scroll-mt-24">
            <Card>
              <CardHeader>
                <CardTitle>Patterns</CardTitle>
                <CardDescription>
                  Every pattern in the blocks above, each shown once.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PatternCardList entries={patternEntries} />
              </CardContent>
            </Card>
          </section>

          <section id="updates" className="scroll-mt-24">
            <ItemUpdates itemSlug={screen.slug} kind="screen" />
          </section>

          {propDefinitions.length ? (
            <section id="props" className="scroll-mt-24">
              <PropsTable props={propDefinitions} />
            </section>
          ) : null}

          {screen.aiSdkGuide ? (
            <section id="ai-sdk" className="scroll-mt-24">
              <Card>
                <CardHeader>
                  <CardTitle>Connect to the AI SDK</CardTitle>
                  <CardDescription>
                    Screens take data and callbacks, so they work with any
                    backend. See how to wire the chat blocks to the Vercel AI
                    SDK chat hook.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href="/blocks/guides/ai-sdk"
                    className="text-primary inline-flex items-center gap-1 text-sm font-medium"
                  >
                    Read the AI SDK guide
                    <IconChevronRight size={14} />
                  </Link>
                </CardContent>
              </Card>
            </section>
          ) : null}
        </div>

        <TableOfContents items={tocItems} className="sticky top-4 self-start" />
      </div>
    </div>
  );
}
