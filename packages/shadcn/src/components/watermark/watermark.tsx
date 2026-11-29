import { Droplet, ShieldCheck } from "lucide-react";

import type { WatermarkProps } from "@patternbase/core";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type WatermarkPartProps = Omit<WatermarkProps, "variant">;

export function WatermarkBadge({
  label = "AI Generated",
  visibility = "visible",
  confidence,
  onVerify,
}: WatermarkPartProps) {
  if (visibility === "invisible") {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      <Badge variant="secondary">
        <Droplet aria-hidden="true" className="size-2.5" />
        {label}
        {confidence !== undefined
          ? ` · ${String(Math.round(confidence * 100))}%`
          : null}
      </Badge>
      {onVerify ? (
        <Button variant="ghost" size="sm" className="h-7" onClick={onVerify}>
          Verify
        </Button>
      ) : null}
    </div>
  );
}

export function WatermarkInline({
  label = "AI Generated",
  visibility = "visible",
  confidence,
  onVerify,
}: WatermarkPartProps) {
  if (visibility === "invisible") {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      <Droplet aria-hidden="true" className="size-3 opacity-50" />
      <span className="text-muted-foreground text-xs">{label}</span>
      {confidence !== undefined ? (
        <span className="text-muted-foreground text-xs">
          ({Math.round(confidence * 100)}%)
        </span>
      ) : null}
      {onVerify ? (
        <Button variant="ghost" size="sm" className="h-7" onClick={onVerify}>
          Verify
        </Button>
      ) : null}
    </div>
  );
}

export function WatermarkBanner({
  label = "AI Generated",
  confidence,
  algorithm,
  onVerify,
}: WatermarkPartProps) {
  return (
    <div className="bg-muted flex flex-col gap-2 rounded p-2">
      <div className="flex items-center gap-2">
        <ShieldCheck aria-hidden="true" className="size-4" />
        <span className="text-sm font-medium">{label}</span>
        {confidence !== undefined ? (
          <Badge variant="secondary" className="text-xs">
            {Math.round(confidence * 100)}% confident
          </Badge>
        ) : null}
      </div>
      {algorithm ? (
        <span className="text-muted-foreground text-xs">
          Algorithm: {algorithm}
        </span>
      ) : null}
      {onVerify ? (
        <Button variant="secondary" size="sm" onClick={onVerify}>
          <ShieldCheck aria-hidden="true" className="size-3" />
          Verify
        </Button>
      ) : null}
    </div>
  );
}

export function Watermark({ variant = "badge", ...props }: WatermarkProps) {
  if (variant === "banner") return <WatermarkBanner {...props} />;
  if (variant === "inline") return <WatermarkInline {...props} />;
  return <WatermarkBadge {...props} />;
}
