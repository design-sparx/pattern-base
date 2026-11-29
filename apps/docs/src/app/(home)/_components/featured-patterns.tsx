"use client";

import Link from "next/link";

import type { FeaturedPatternsProps } from "./home-props";
import { FeaturedPatternPreview } from "./featured-pattern-preview";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  FEATURED_SLUGS,
  getCategoryById,
  getPatternBySlug,
} from "@/data/patterns";

const DEFAULT_PATTERNS = FEATURED_SLUGS.map(getPatternBySlug).filter(
  (p): p is NonNullable<typeof p> => p !== undefined,
);

export function FeaturedPatterns({
  patterns: patternsProp = DEFAULT_PATTERNS,
  getHref = (slug, category) => `/patterns/${category}/${slug}`,
}: FeaturedPatternsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {patternsProp.map((pattern) => {
        const category = getCategoryById(pattern.category);
        return (
          <Card
            key={pattern.id}
            variant="interactive"
            className="group relative h-full overflow-hidden pt-0"
          >
            <FeaturedPatternPreview patternId={pattern.id} />
            <CardHeader>
              <CardAction>
                <Badge variant="outline" className="font-mono">
                  {category?.name ?? pattern.category}
                </Badge>
              </CardAction>
              {/* Stretched link: the whole card is clickable, but the live
                  preview stays a sibling so its own links never nest in an <a>. */}
              <CardTitle className="text-primary group-hover:underline">
                <Link
                  href={getHref(pattern.slug, pattern.category)}
                  className="after:absolute after:inset-0 after:z-10"
                >
                  {pattern.name}
                </Link>
              </CardTitle>
              <CardDescription className="leading-relaxed">
                {pattern.description}
              </CardDescription>
            </CardHeader>
          </Card>
        );
      })}
    </div>
  );
}
