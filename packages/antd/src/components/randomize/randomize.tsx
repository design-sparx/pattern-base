import { Button, Input, Space, Spin } from "antd";

import type { RandomizeProps } from "@patternbase/core";

type RandomizePartProps = Omit<RandomizeProps, "variant">;

/** Unexported: the three parts differ only in how this one control is styled. */
function RandomizeControl({
  onRandomize,
  isRandomizing = false,
  currentSeed,
  onSeedChange,
  showSeed = false,
  label = "Randomize",
  variant,
}: Readonly<
  RandomizeProps & { variant: NonNullable<RandomizeProps["variant"]> }
>) {
  const button = (
    <Button
      type={variant === "icon" ? "text" : "default"}
      size={variant === "fab" ? "large" : "small"}
      shape={variant === "fab" ? "circle" : undefined}
      onClick={onRandomize}
      disabled={isRandomizing}
      icon={isRandomizing ? <Spin size="small" /> : undefined}
    >
      {!isRandomizing ? (
        <>
          <span style={{ marginRight: variant !== "icon" ? 4 : 0 }}>
            {"🎲"}
          </span>
          {variant !== "icon" ? label : null}
        </>
      ) : null}
    </Button>
  );

  if (showSeed && onSeedChange) {
    return (
      <Space>
        {button}
        <Input
          size="small"
          addonBefore="Seed"
          value={currentSeed ?? ""}
          onChange={(e) => {
            onSeedChange(e.target.value);
          }}
          placeholder="auto"
          style={{ maxWidth: 200 }}
        />
      </Space>
    );
  }

  return button;
}

export function RandomizeButton(props: Readonly<RandomizePartProps>) {
  return <RandomizeControl {...props} variant="button" />;
}

export function RandomizeIcon(props: Readonly<RandomizePartProps>) {
  return <RandomizeControl {...props} variant="icon" />;
}

export function RandomizeFab(props: Readonly<RandomizePartProps>) {
  return <RandomizeControl {...props} variant="fab" />;
}

export function Randomize({
  variant = "button",
  ...props
}: Readonly<RandomizeProps>) {
  if (variant === "icon") return <RandomizeIcon {...props} />;
  if (variant === "fab") return <RandomizeFab {...props} />;
  return <RandomizeButton {...props} />;
}
