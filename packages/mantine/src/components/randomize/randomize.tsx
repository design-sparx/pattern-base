import {
  ActionIcon,
  Button,
  Group,
  Stack,
  Text,
  TextInput,
  Tooltip,
} from "@mantine/core";
import { IconArrowsShuffle, IconDice } from "@tabler/icons-react";

import type { RandomizeProps } from "@patternbase/core";

type RandomizePartProps = Omit<RandomizeProps, "variant">;

export function RandomizeIcon({
  onRandomize,
  isRandomizing = false,
  label = "Randomize",
}: RandomizePartProps) {
  return (
    <Tooltip label={label}>
      <ActionIcon
        variant="default"
        size="lg"
        aria-label={label}
        onClick={onRandomize}
        loading={isRandomizing}
      >
        <IconDice aria-hidden="true" size={18} />
      </ActionIcon>
    </Tooltip>
  );
}

export function RandomizeFab({
  onRandomize,
  isRandomizing = false,
  label = "Randomize",
}: RandomizePartProps) {
  return (
    <ActionIcon
      variant="filled"
      size="xl"
      aria-label={label}
      radius="xl"
      onClick={onRandomize}
      loading={isRandomizing}
    >
      <IconArrowsShuffle aria-hidden="true" size={22} />
    </ActionIcon>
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
    <Stack gap="xs">
      <Group gap="xs">
        <Button
          leftSection={<IconDice aria-hidden="true" size={14} />}
          variant="default"
          size="sm"
          onClick={onRandomize}
          loading={isRandomizing}
        >
          {label}
        </Button>
      </Group>
      {showSeed ? (
        <TextInput
          label="Seed"
          placeholder="Random seed..."
          value={currentSeed ?? ""}
          onChange={(e) => onSeedChange?.(e.currentTarget.value)}
          size="xs"
          rightSection={
            <Tooltip label="Randomize seed">
              <ActionIcon
                variant="subtle"
                size="sm"
                onClick={onRandomize}
                aria-label="Randomize seed"
              >
                <IconDice aria-hidden="true" size={12} />
              </ActionIcon>
            </Tooltip>
          }
        />
      ) : null}
      {currentSeed && !showSeed ? (
        <Text size="xs" c="dimmed">
          Seed: {currentSeed}
        </Text>
      ) : null}
    </Stack>
  );
}

export function Randomize({ variant = "button", ...props }: RandomizeProps) {
  if (variant === "icon") return <RandomizeIcon {...props} />;
  if (variant === "fab") return <RandomizeFab {...props} />;
  return <RandomizeButton {...props} />;
}
