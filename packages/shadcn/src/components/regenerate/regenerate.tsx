import { Loader2, RefreshCw } from "lucide-react";

import type { RegenerateProps } from "@patternbase/core";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type RegeneratePartProps = Omit<RegenerateProps, "variant">;

export function RegenerateButton({
  onRegenerate,
  isRegenerating = false,
}: RegeneratePartProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onRegenerate}
      disabled={isRegenerating}
    >
      {isRegenerating ? (
        <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
      ) : (
        <RefreshCw
          aria-hidden="true"
          data-icon="inline-start"
          className="size-3.5"
        />
      )}
      Regenerate
    </Button>
  );
}

export function RegenerateIcon({
  onRegenerate,
  isRegenerating = false,
}: RegeneratePartProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Regenerate"
            onClick={onRegenerate}
            disabled={isRegenerating}
          >
            {isRegenerating ? (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            ) : (
              <RefreshCw
                aria-hidden="true"
                data-icon="inline-start"
                className="size-4"
              />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>Regenerate</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function RegenerateDropdown({
  onRegenerate,
  isRegenerating = false,
  options,
}: RegeneratePartProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" disabled={isRegenerating}>
          {isRegenerating ? (
            <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
          ) : (
            <RefreshCw
              aria-hidden="true"
              data-icon="inline-start"
              className="size-3.5"
            />
          )}
          Regenerate
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={onRegenerate}>Regenerate</DropdownMenuItem>
        <DropdownMenuSeparator />
        {options?.map((opt) => (
          <DropdownMenuItem key={opt.label} onClick={opt.onSelect}>
            {opt.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Regenerate({ variant = "button", ...props }: RegenerateProps) {
  if (variant === "icon") return <RegenerateIcon {...props} />;
  if (variant === "dropdown" && props.options && props.options.length > 0) {
    return <RegenerateDropdown {...props} />;
  }
  return <RegenerateButton {...props} />;
}
