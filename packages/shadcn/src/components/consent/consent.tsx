import { useState } from "react";

import type { ConsentProps } from "@patternbase/core";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

type ConsentPartProps = Omit<ConsentProps, "variant">;

/** State shared by every part; each part calls it, so a part works alone. */
function useConsent({ items, onAccept }: ConsentPartProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(
      items.map((item) => [item.id, item.defaultChecked ?? false]),
    ),
  );

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const requiredItems = items.filter((i) => i.required);
  const allRequiredChecked = requiredItems.every((i) => checked[i.id]);

  const handleAccept = () => {
    const acceptedIds = Object.entries(checked)
      .filter(([, v]) => v)
      .map(([k]) => k);
    onAccept(acceptedIds);
  };

  return { checked, toggle, allRequiredChecked, handleAccept };
}

function ConsentBody(props: ConsentPartProps) {
  const {
    items,
    onDecline,
    title,
    description,
    acceptLabel = "Accept",
    declineLabel = "Decline",
  } = props;
  const { checked, toggle, allRequiredChecked, handleAccept } =
    useConsent(props);

  return (
    <div className="flex flex-col gap-3">
      {title ? <span className="font-semibold">{title}</span> : null}
      {description ? (
        <span className="text-muted-foreground text-sm">{description}</span>
      ) : null}

      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <label key={item.id} className="flex items-start gap-2">
            <Checkbox
              checked={Boolean(checked[item.id])}
              onCheckedChange={() => {
                toggle(item.id);
              }}
              disabled={item.required ? !item.defaultChecked : undefined}
              className="mt-0.5"
            />
            <div className="flex flex-col gap-0.5">
              <span className="text-sm">
                {item.label}
                {item.required ? (
                  <span className="text-destructive ml-1">*</span>
                ) : null}
              </span>
              {item.description ? (
                <span className="text-muted-foreground text-xs">
                  {item.description}
                </span>
              ) : null}
            </div>
          </label>
        ))}
      </div>

      <Separator />

      <div className="flex flex-col gap-1.5">
        <Button onClick={handleAccept} disabled={!allRequiredChecked}>
          {acceptLabel}
        </Button>
        {onDecline ? (
          <Button
            variant="ghost"
            className="text-muted-foreground"
            onClick={onDecline}
          >
            {declineLabel}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export function ConsentModal(props: ConsentPartProps) {
  return (
    <Dialog open>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{props.title ?? "Consent"}</DialogTitle>
        </DialogHeader>
        <ConsentBody {...props} />
      </DialogContent>
    </Dialog>
  );
}

export function ConsentInline(props: ConsentPartProps) {
  return <ConsentBody {...props} />;
}

export function ConsentBanner(props: ConsentPartProps) {
  return (
    <Card className="p-4">
      <CardContent className="p-0">
        <ConsentBody {...props} />
      </CardContent>
    </Card>
  );
}

export function Consent({ variant = "inline", ...props }: ConsentProps) {
  if (variant === "modal") return <ConsentModal {...props} />;
  if (variant === "inline") return <ConsentInline {...props} />;
  return <ConsentBanner {...props} />;
}
