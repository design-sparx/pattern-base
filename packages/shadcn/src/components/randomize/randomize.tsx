import { Dice5, Shuffle } from "lucide-react";

import type { RandomizeProps } from "@patternbase/core";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type RandomizePartProps = Omit<RandomizeProps, "variant">;

export function RandomizeIcon({
  onRandomize,
  isRandomizing = false,
  label = "Randomize",
}: RandomizePartProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="icon"
            variant="outline"
            onClick={onRandomize}
            disabled={isRandomizing}
            aria-label={label}
          >
            <Dice5 aria-hidden="true" className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function RandomizeFab({
  onRandomize,
  isRandomizing = false,
  label = "Randomize",
}: RandomizePartProps) {
  return (
    <Button
      size="icon-lg"
      className="rounded-full"
      onClick={onRandomize}
      disabled={isRandomizing}
      aria-label={label}
    >
      <Shuffle aria-hidden="true" className="size-5" />
    </Button>
  );
}

export function RandomizeButton({
  onRandomize,
  isRandomizing = false,
  currentSeed,
  onSeedChange,
  showSeed = false,
  label = "Randomize",
}: RandomizePartProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onRandomize}
          disabled={isRandomizing}
        >
          <Dice5 aria-hidden="true" className="size-3.5" />
          {label}
        </Button>
      </div>
      {showSeed ? (
        <div className="flex items-center gap-2">
          <Input
            placeholder="Random seed..."
            value={currentSeed ?? ""}
            onChange={(e) => {
              onSeedChange?.(e.currentTarget.value);
            }}
            className="h-7 text-xs"
          />
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={onRandomize}
                  aria-label="Randomize seed"
                >
                  <Dice5 aria-hidden="true" className="size-3" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Randomize seed</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      ) : null}
      {currentSeed && !showSeed ? (
        <span className="text-muted-foreground text-xs">
          Seed: {currentSeed}
        </span>
      ) : null}
    </div>
  );
}

export function Randomize({ variant = "button", ...props }: RandomizeProps) {
  if (variant === "icon") return <RandomizeIcon {...props} />;
  if (variant === "fab") return <RandomizeFab {...props} />;
  return <RandomizeButton {...props} />;
}
