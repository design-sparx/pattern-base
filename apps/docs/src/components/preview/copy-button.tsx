"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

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
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <Button
      variant="ghost"
      size={label ? "xs" : "icon-xs"}
      onClick={() => {
        void handleCopy();
      }}
      aria-label={copied ? "Copied!" : (label ?? "Copy")}
      className={className}
    >
      {copied ? (
        <IconCheck size={14} className="text-green-500" />
      ) : (
        <IconCopy size={14} />
      )}
      {label ? (
        <span className="text-xs">{copied ? "Copied!" : label}</span>
      ) : null}
    </Button>
  );
}
