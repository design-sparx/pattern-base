"use client";

import { CopyButton } from "@/components/preview/copy-button";
import { Card, CardContent } from "@/components/ui/card";

interface InstallCommandProps {
  command: string;
  /** Leading label; defaults to "Install". */
  label?: string;
}

export function InstallCommand({
  command,
  label = "Install",
}: Readonly<InstallCommandProps>) {
  return (
    <Card variant="solid" size="sm">
      <CardContent className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-3">
          <span className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
            {label}
          </span>
          <code className="overflow-x-auto whitespace-nowrap font-mono text-sm">
            {command}
          </code>
        </div>
        <CopyButton text={command} />
      </CardContent>
    </Card>
  );
}
