import { IconChevronRight } from "@tabler/icons-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ItemUpdates } from "@/components/preview/item-updates";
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
import type { UsedPattern } from "@/components/workbench/used-patterns";
import { blocks, getBlockBySlug, getUseCaseById } from "@/data/blocks";
import { getCategoryById, getPatternBySlug } from "@/data/patterns";
import { propsData } from "@/data/props-data";
import { registrySources } from "@/data/registry-sources";
import { getCategoryIcon } from "@/lib/category-icons";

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
  const propDefinitions = propsData[block.slug];

  const patternsUsed = block.patterns.flatMap(({ id, role }) => {
    const pattern = getPatternBySlug(id);
    const category = pattern && getCategoryById(pattern.category);
    return pattern && category ? [{ pattern, category, role }] : [];
  });
  const usedPatterns: UsedPattern[] = patternsUsed.map(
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
    { id: "updates", label: "Updates" },
    ...(propDefinitions.length ? [{ id: "props", label: "Props" }] : []),
    { id: "ai-sdk", label: "AI SDK guide" },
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
                usedPatterns={usedPatterns}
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
                <ul className="grid gap-3 md:grid-cols-2">
                  {patternsUsed.map(({ pattern, category, role }) => {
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
                            </div>
                            <p className="text-muted-foreground mt-1 text-sm">
                              {role}
                            </p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          </section>

          <section id="updates" className="scroll-mt-24">
            <ItemUpdates itemSlug={block.slug} />
          </section>

          {propDefinitions.length ? (
            <section id="props" className="scroll-mt-24">
              <PropsTable props={propDefinitions} />
            </section>
          ) : null}

          <section id="ai-sdk" className="scroll-mt-24">
            <Card>
              <CardHeader>
                <CardTitle>Connect to the AI SDK</CardTitle>
                <CardDescription>
                  Blocks take data and callbacks, so they work with any backend.
                  See how to wire this one to the Vercel AI SDK chat hook.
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
        </div>

        <TableOfContents items={tocItems} className="sticky top-4 self-start" />
      </div>
    </div>
  );
}
