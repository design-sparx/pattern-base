import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getBlockBySlug,
  getScreensByUseCase,
  type ScreenMeta,
  type UseCase,
  useCases,
} from "@/data/blocks";

function ScreenCard({ screen }: { screen: ScreenMeta }) {
  const used = screen.blocks.flatMap((slug) => {
    const block = getBlockBySlug(slug);
    return block ? [block] : [];
  });

  return (
    <Link
      href={`/screens/${screen.slug}`}
      className="border-border hover:border-primary/40 hover:bg-muted/40 group flex flex-col gap-3 rounded-xl border p-3 no-underline transition-colors"
    >
      <div className="flex flex-col gap-1">
        <span className="text-foreground group-hover:text-primary text-sm font-semibold transition-colors">
          {screen.name}
        </span>
        <span className="text-muted-foreground text-sm leading-snug">
          {screen.description}
        </span>
      </div>
      <ul className="mt-auto flex flex-wrap gap-1.5">
        {used.map((block) => (
          <li key={block.slug}>
            <Badge variant="secondary" className="font-normal">
              {block.name}
            </Badge>
          </li>
        ))}
      </ul>
    </Link>
  );
}

function UseCaseGroup({ useCase }: { useCase: UseCase }) {
  const useCaseScreens = getScreensByUseCase(useCase.id);
  if (useCaseScreens.length === 0) return null;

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
        <Badge variant="secondary" className="tabular-nums">
          {useCaseScreens.length === 1
            ? "1 screen"
            : `${String(useCaseScreens.length)} screens`}
        </Badge>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {useCaseScreens.map((screen) => (
          <ScreenCard key={screen.slug} screen={screen} />
        ))}
      </CardContent>
    </Card>
  );
}

/** `/screens`: one card per use case that has screens. */
export function ScreensIndex() {
  return (
    <div className="flex min-h-full flex-col gap-2">
      {useCases.map((useCase) => (
        <UseCaseGroup key={useCase.id} useCase={useCase} />
      ))}
    </div>
  );
}
