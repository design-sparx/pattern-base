import { IconChevronRight } from "@tabler/icons-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ItemUpdates } from "@/components/preview/item-updates";
import { PatternCardList } from "@/components/preview/pattern-cards";
import { PropsTable } from "@/components/preview/props-table";
import { TableOfContents } from "@/components/preview/table-of-contents";
import { UsedInScreens } from "@/components/preview/used-in-screens";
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
  blocks,
  getBlockBySlug,
  getScreensUsingBlock,
  getUseCaseById,
} from "@/data/blocks";
import { getCategoryById, getPatternBySlug } from "@/data/patterns";
import { propsData } from "@/data/props-data";
import { registrySources } from "@/data/registry-sources";

interface BlockPageParams {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlockPageParams): Promise<Metadata> {
  const { slug } = await params;
  const block = getBlockBySlug(slug);
  if (!block) return {};
  return {
    title: block.name,
    description: block.job,
    openGraph: {
      title: `${block.name} | PatternBase`,
      description: block.job,
    },
  };
}

export function generateStaticParams() {
  return blocks.map((b) => ({ slug: b.slug }));
}

export default async function BlockPage({ params }: Readonly<BlockPageParams>) {
  const { slug } = await params;
  const block = getBlockBySlug(slug);
  if (!block) notFound();

  const useCase = getUseCaseById(block.useCase);
  const sources = registrySources[block.slug];
  const propDefinitions = propsData[block.slug] ?? [];
  const usedInScreens = getScreensUsingBlock(block.slug);

  const patternsUsed = block.patterns.flatMap(({ id, role }) => {
    const pattern = getPatternBySlug(id);
    const category = pattern && getCategoryById(pattern.category);
    return pattern && category ? [{ pattern, category, role }] : [];
  });
  const usedPatterns: UsedItem[] = patternsUsed.map(
    ({ pattern, category }) => ({
      id: pattern.id,
      name: pattern.name,
      href: `/patterns/${category.id}/${pattern.slug}`,
    }),
  );

  const tocItems = [
    { id: "overview", label: "Overview" },
    { id: "demo", label: "Interactive Demo" },
    { id: "patterns-used", label: "Patterns used" },
    ...(usedInScreens.length
      ? [{ id: "used-in-screens", label: "Used in screens" }]
      : []),
    { id: "updates", label: "Updates" },
    ...(propDefinitions.length ? [{ id: "props", label: "Props" }] : []),
    ...(block.aiSdkGuide ? [{ id: "ai-sdk", label: "AI SDK guide" }] : []),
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
                      {block.name}
                    </CardTitle>
                    {useCase ? (
                      <Badge variant="secondary">
                        <span aria-hidden>{useCase.icon}</span> {useCase.name}
                      </Badge>
                    ) : null}
                  </div>
                  <CardDescription className="max-w-prose">
                    {block.job}
                  </CardDescription>
                </div>
              </CardContent>
            </Card>
          </section>

          {!sources ? (
            <p className="text-red-600 dark:text-red-400">
              Registry sources missing for {`"${block.slug}"`} — run{" "}
              <code className="bg-muted rounded px-1.5 py-0.5 text-xs">
                pnpm generate-registry
              </code>
              .
            </p>
          ) : (
            <section id="demo" className="scroll-mt-24">
              <PreviewSection
                patternId={block.slug}
                sources={sources}
                composition={{ kind: "block", patterns: usedPatterns }}
              />
            </section>
          )}

          <section id="patterns-used" className="scroll-mt-24">
            <Card>
              <CardHeader>
                <CardTitle>Patterns used</CardTitle>
                <CardDescription>
                  Installing this block installs these patterns.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PatternCardList entries={patternsUsed} />
              </CardContent>
            </Card>
          </section>

          {usedInScreens.length ? (
            <section id="used-in-screens" className="scroll-mt-24">
              <UsedInScreens screens={usedInScreens} />
            </section>
          ) : null}

          <section id="updates" className="scroll-mt-24">
            <ItemUpdates itemSlug={block.slug} kind="block" />
          </section>

          {propDefinitions.length ? (
            <section id="props" className="scroll-mt-24">
              <PropsTable props={propDefinitions} />
            </section>
          ) : null}

          {block.aiSdkGuide ? (
            <section id="ai-sdk" className="scroll-mt-24">
              <Card>
                <CardHeader>
                  <CardTitle>Connect to the AI SDK</CardTitle>
                  <CardDescription>
                    Blocks take data and callbacks, so they work with any
                    backend. See how to wire this one to the Vercel AI SDK chat
                    hook.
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
