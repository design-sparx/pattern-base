import {
  Card,
  Group,
  Loader,
  SimpleGrid,
  Slider,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";
import { type ReactNode, useState } from "react";

import type { RestyleProps } from "@patternbase/core";

type RestylePartProps = Omit<RestyleProps, "variant">;

function useRestyleSelection({ options, onRestyle }: RestylePartProps) {
  const [selectedId, setSelectedId] = useState(options[0]?.id ?? "");

  const handleSelect = (id: string) => {
    setSelectedId(id);
    onRestyle(id);
  };

  return { selectedId, handleSelect };
}

function RestyleFrame({
  content,
  restyledContent,
  isProcessing = false,
  intensity,
  onIntensityChange,
  title = "Restyle",
  children,
}: RestylePartProps & { children: ReactNode }) {
  return (
    <Stack gap="sm">
      <Group justify="space-between" align="center">
        <Text fw={600} size="sm">
          {title}
        </Text>
        {isProcessing ? <Loader size="xs" /> : null}
      </Group>

      <Card padding="sm" withBorder>
        <Text size="sm">{content}</Text>
      </Card>

      {children}

      {intensity !== undefined && onIntensityChange ? (
        <Stack gap={4}>
          <Group justify="space-between">
            <Text size="xs" fw={500}>
              Intensity
            </Text>
            <Text size="xs" c="dimmed">
              {intensity}%
            </Text>
          </Group>
          <Slider
            value={intensity}
            onChange={onIntensityChange}
            min={0}
            max={100}
            step={1}
          />
        </Stack>
      ) : null}

      {restyledContent ? (
        <Stack gap="xs">
          <Text size="xs" fw={500} c="dimmed" tt="uppercase">
            Result
          </Text>
          <Card padding="sm" withBorder>
            <Text size="sm">{restyledContent}</Text>
          </Card>
        </Stack>
      ) : null}
    </Stack>
  );
}

export function RestyleGallery(props: RestylePartProps) {
  const { options } = props;
  const { selectedId, handleSelect } = useRestyleSelection(props);

  return (
    <RestyleFrame {...props}>
      <SimpleGrid cols={2} spacing="xs">
        {options.map((option) => (
          <UnstyledButton
            key={option.id}
            onClick={() => {
              handleSelect(option.id);
            }}
          >
            <Card
              padding="sm"
              withBorder
              style={{
                outline:
                  selectedId === option.id
                    ? "2px solid var(--mantine-color-violet-6)"
                    : undefined,
              }}
            >
              <Stack gap={4}>
                {option.preview ? (
                  <Text
                    size="xs"
                    c="dimmed"
                    style={{ fontStyle: "italic" }}
                    lineClamp={2}
                  >
                    {option.preview}
                  </Text>
                ) : null}
                <Text size="xs" fw={500}>
                  {option.label}
                </Text>
                {option.description ? (
                  <Text size="xs" c="dimmed">
                    {option.description}
                  </Text>
                ) : null}
              </Stack>
            </Card>
          </UnstyledButton>
        ))}
      </SimpleGrid>
    </RestyleFrame>
  );
}

export function RestyleSlider(props: RestylePartProps) {
  const { options } = props;
  const { selectedId, handleSelect } = useRestyleSelection(props);

  return (
    <RestyleFrame {...props}>
      <Stack gap="xs">
        <Text size="xs" fw={500} c="dimmed">
          Style
        </Text>
        <Group gap="xs" wrap="wrap">
          {options.map((option) => (
            <UnstyledButton
              key={option.id}
              onClick={() => {
                handleSelect(option.id);
              }}
            >
              <Text
                size="sm"
                fw={selectedId === option.id ? 600 : 400}
                c={selectedId === option.id ? "violet" : "dimmed"}
              >
                {option.label}
              </Text>
            </UnstyledButton>
          ))}
        </Group>
      </Stack>
    </RestyleFrame>
  );
}

export function RestylePresets(props: RestylePartProps) {
  const { options } = props;
  const { selectedId, handleSelect } = useRestyleSelection(props);

  return (
    <RestyleFrame {...props}>
      <Group gap="xs" wrap="wrap">
        {options.map((option) => (
          <UnstyledButton
            key={option.id}
            onClick={() => {
              handleSelect(option.id);
            }}
          >
            <Card
              padding="xs"
              withBorder
              style={{
                cursor: "pointer",
                outline:
                  selectedId === option.id
                    ? "2px solid var(--mantine-color-violet-6)"
                    : undefined,
              }}
            >
              <Group gap="xs">
                {option.icon ? <span>{option.icon}</span> : null}
                <Text size="sm">{option.label}</Text>
              </Group>
            </Card>
          </UnstyledButton>
        ))}
      </Group>
    </RestyleFrame>
  );
}

export function Restyle({ variant = "presets", ...props }: RestyleProps) {
  if (variant === "gallery") return <RestyleGallery {...props} />;
  if (variant === "slider") return <RestyleSlider {...props} />;
  return <RestylePresets {...props} />;
}
