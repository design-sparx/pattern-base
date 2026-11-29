import { Check, RefreshCw, Wand2 } from "lucide-react";

import type { SampleResponseProps } from "@patternbase/core";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

type SampleResponsePartProps = Omit<SampleResponseProps, "variant">;

function SampleResponseBody({
  sample,
  prompt,
  onGenerateSample,
  onRegenerateSample,
  onAcceptSample,
  isGenerating = false,
  title = "Sample Response",
}: SampleResponsePartProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">{title}</span>
        {isGenerating ? <Spinner className="size-3.5" /> : null}
      </div>

      {prompt ? (
        <span className="text-muted-foreground text-xs italic">
          &ldquo;{prompt}&rdquo;
        </span>
      ) : null}

      {sample ? (
        <>
          <Textarea value={sample} readOnly rows={3} className="resize-none" />
          <div className="flex items-center gap-2">
            {onRegenerateSample ? (
              <Button
                variant="outline"
                size="sm"
                onClick={onRegenerateSample}
                disabled={isGenerating}
              >
                <RefreshCw aria-hidden="true" className="size-3.5" />
                Regenerate
              </Button>
            ) : null}
            {onAcceptSample ? (
              <Button
                size="sm"
                onClick={onAcceptSample}
                disabled={isGenerating}
              >
                <Check aria-hidden="true" className="size-3.5" />
                Accept
              </Button>
            ) : null}
          </div>
        </>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={onGenerateSample}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <Spinner className="size-3.5" />
          ) : (
            <Wand2 aria-hidden="true" className="size-3.5" />
          )}
          Generate Sample
        </Button>
      )}
    </div>
  );
}

export function SampleResponseInline(props: SampleResponsePartProps) {
  return (
    <div className="flex flex-col gap-3">
      <SampleResponseBody {...props} />
    </div>
  );
}

export function SampleResponseCard(props: SampleResponsePartProps) {
  return (
    <Card className="p-3">
      <CardContent className="p-0">
        <SampleResponseBody {...props} />
      </CardContent>
    </Card>
  );
}

export function SampleResponse({
  variant = "card",
  ...props
}: SampleResponseProps) {
  if (variant === "inline") return <SampleResponseInline {...props} />;
  return <SampleResponseCard {...props} />;
}
