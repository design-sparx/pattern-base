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
import { getUseCaseById, type ScreenMeta } from "@/data/blocks";

interface UsedInScreensProps {
  screens: readonly ScreenMeta[];
}

/** Cards for the screens a block is built into. */
export function UsedInScreens({ screens }: Readonly<UsedInScreensProps>) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Used in screens</CardTitle>
        <CardDescription>
          Full pages that bring this block together with others.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-3 md:grid-cols-2">
          {screens.map((screen) => {
            const useCase = getUseCaseById(screen.useCase);
            return (
              <li key={screen.slug}>
                <Link
                  href={`/screens/${screen.slug}`}
                  className="hover:border-primary group flex h-full flex-col gap-2 rounded-lg border p-3 no-underline transition-colors"
                >
                  {useCase ? (
                    <Badge variant="secondary" className="self-start">
                      <span aria-hidden>{useCase.icon}</span> {useCase.name}
                    </Badge>
                  ) : null}
                  <div className="text-foreground flex items-center gap-1 text-sm font-medium">
                    {screen.name}
                    <IconChevronRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                  <p className="text-muted-foreground text-xs">
                    {screen.description}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
