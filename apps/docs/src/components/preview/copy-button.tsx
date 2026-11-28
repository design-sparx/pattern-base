"use client";

import { IconAlertTriangle, IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { copyToClipboard } from "@/lib/copy-to-clipboard";

interface CopyButtonProps {
  text: string;
  /** Visible label next to the icon; omit for an icon-only button. */
  label?: string;
  className?: string;
}

export function CopyButton({
  text,
  label,
  className,
}: Readonly<CopyButtonProps>) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    setStatus((await copyToClipboard(text)) ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setStatus("idle");
    }, 2000);
  };

  let statusLabel: string | undefined;
  if (status === "copied") statusLabel = "Copied!";
  else if (status === "failed") statusLabel = "Copy failed";

  return (
    <Button
      variant="ghost"
      size={label ? "xs" : "icon-xs"}
      onClick={() => {
        void handleCopy();
      }}
      aria-label={statusLabel ?? label ?? "Copy"}
      className={className}
    >
      {status === "copied" ? (
        <IconCheck size={14} className="text-green-500" />
      ) : status === "failed" ? (
        <IconAlertTriangle size={14} className="text-destructive" />
      ) : (
        <IconCopy size={14} />
      )}
      {label ? <span className="text-xs">{statusLabel ?? label}</span> : null}
    </Button>
  );
}
