import { Bot } from "lucide-react";

import type { DisclosureProps } from "@patternbase/core";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

type DisclosurePartProps = Omit<DisclosureProps, "variant">;

const TYPE_LABELS: Record<DisclosureProps["type"], string> = {
  "ai-generated": "AI Generated",
  "ai-assisted": "AI Assisted",
  "ai-suggested": "AI Suggested",
};

export function DisclosureBadge({
  type,
  model,
  customLabel,
}: DisclosurePartProps) {
  const label = customLabel ?? TYPE_LABELS[type];

  return (
    <Badge variant="secondary">
      <Bot aria-hidden="true" className="size-3" />
      {label}
      {model ? ` (${model})` : ""}
    </Badge>
  );
}

export function DisclosureBanner({
  type,
  model,
  timestamp,
  customLabel,
}: DisclosurePartProps) {
  const label = customLabel ?? TYPE_LABELS[type];

  return (
    <Alert className="mb-2">
      <Bot aria-hidden="true" className="size-4" />
      <AlertDescription>
        <span className="text-sm">
          {label}
          {model ? ` — ${model}` : ""}
          {timestamp ? (
            <span className="text-muted-foreground ml-2 text-xs">
              {new Date(timestamp).toLocaleDateString()}
            </span>
          ) : null}
        </span>
      </AlertDescription>
    </Alert>
  );
}

export function DisclosureInline({
  type,
  model,
  customLabel,
}: DisclosurePartProps) {
  const label = customLabel ?? TYPE_LABELS[type];

  return (
    <span className="text-muted-foreground flex items-center gap-1 text-xs">
      <Bot aria-hidden="true" className="size-3" />
      {label}
      {model ? ` (${model})` : ""}
    </span>
  );
}

export function Disclosure({ variant = "badge", ...props }: DisclosureProps) {
  if (variant === "badge") return <DisclosureBadge {...props} />;
  if (variant === "banner") return <DisclosureBanner {...props} />;
  return <DisclosureInline {...props} />;
}
