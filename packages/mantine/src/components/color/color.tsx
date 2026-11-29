import {
  Badge,
  Card,
  ColorSwatch,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Tooltip,
} from "@mantine/core";

import type { ColorProps } from "@patternbase/core";

type ColorPartProps = Omit<ColorProps, "variant">;

export function ColorChips({
  options,
  selectedColorId,
  onSelectColor,
  title,
}: ColorPartProps) {
  return (
    <Stack gap="xs">
      {title ? (
        <Text size="sm" fw={500}>
          {title}
        </Text>
      ) : null}
      <Group gap="xs" wrap="wrap">
        {options.map((option) => (
          <Badge
            key={option.id}
            variant={selectedColorId === option.id ? "filled" : "outline"}
            style={{
              cursor: onSelectColor ? "pointer" : "default",
              borderColor: option.value,
              color: selectedColorId === option.id ? "white" : option.value,
              backgroundColor:
                selectedColorId === option.id ? option.value : undefined,
            }}
            leftSection={<ColorSwatch color={option.value} size={10} />}
            onClick={() => onSelectColor?.(option.id)}
          >
            {option.label}
          </Badge>
        ))}
      </Group>
    </Stack>
  );
}

export function ColorCard({
  options,
  selectedColorId,
  onSelectColor,
  title,
}: ColorPartProps) {
  return (
    <Card withBorder padding="md">
      <Stack gap="sm">
        {title ? (
          <Text fw={600} size="sm">
            {title}
          </Text>
        ) : null}
        <SimpleGrid cols={4} spacing="xs">
          {options.map((option) => (
            <Stack key={option.id} gap={4} align="center">
              <Tooltip label={option.label} withArrow>
                <ColorSwatch
                  color={option.value}
                  size={32}
                  onClick={() => onSelectColor?.(option.id)}
                  style={{
                    cursor: onSelectColor ? "pointer" : "default",
                    outline:
                      selectedColorId === option.id
                        ? "3px solid var(--mantine-color-violet-6)"
                        : undefined,
                    outlineOffset: 2,
                  }}
                />
              </Tooltip>
              <Text size="xs" c="dimmed" ta="center">
                {option.label}
              </Text>
              {option.description ? (
                <Text size="xs" c="dimmed" ta="center" lineClamp={1}>
                  {option.description}
                </Text>
              ) : null}
            </Stack>
          ))}
        </SimpleGrid>
      </Stack>
    </Card>
  );
}

export function ColorSwatches({
  options,
  selectedColorId,
  onSelectColor,
  title,
  showLabels = false,
}: ColorPartProps) {
  return (
    <Stack gap="xs">
      {title ? (
        <Text size="sm" fw={500}>
          {title}
        </Text>
      ) : null}
      <Group gap="xs" wrap="wrap">
        {options.map((option) => (
          <Tooltip key={option.id} label={option.label} withArrow>
            <Stack gap={4} align="center">
              <ColorSwatch
                color={option.value}
                size={24}
                onClick={() => onSelectColor?.(option.id)}
                style={{
                  cursor: onSelectColor ? "pointer" : "default",
                  outline:
                    selectedColorId === option.id
                      ? "2px solid var(--mantine-color-violet-6)"
                      : undefined,
                  outlineOffset: 2,
                }}
              />
              {showLabels ? (
                <Text size="xs" c="dimmed">
                  {option.label}
                </Text>
              ) : null}
            </Stack>
          </Tooltip>
        ))}
      </Group>
      {selectedColorId ? (
        <Group gap="xs">
          <ColorSwatch
            color={
              options.find((o) => o.id === selectedColorId)?.value ?? "#000"
            }
            size={16}
          />
          <Text size="xs" c="dimmed">
            {options.find((o) => o.id === selectedColorId)?.label}
          </Text>
        </Group>
      ) : null}
    </Stack>
  );
}

export function Color({ variant = "swatches", ...props }: ColorProps) {
  if (variant === "chips") return <ColorChips {...props} />;
  if (variant === "card") return <ColorCard {...props} />;
  return <ColorSwatches {...props} />;
}
