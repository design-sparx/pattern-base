import {
  Button,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";

import type { InitialCtaProps } from "@patternbase/core";

type InitialCtaPartProps = Omit<InitialCtaProps, "variant">;

export function InitialCtaCards({
  title,
  subtitle,
  actions,
  onAction,
}: InitialCtaPartProps) {
  return (
    <Stack gap="md" align="center" py="lg">
      <Title order={3} ta="center">
        {title}
      </Title>
      {subtitle ? (
        <Text size="sm" c="dimmed" ta="center" maw={480}>
          {subtitle}
        </Text>
      ) : null}
      <SimpleGrid cols={Math.min(actions.length, 3)} spacing="sm">
        {actions.map((action) => (
          <Card
            key={action.id}
            padding="md"
            withBorder
            style={{ cursor: "pointer", textAlign: "center" }}
            onClick={() => {
              onAction(action);
            }}
          >
            <Stack gap="xs" align="center">
              {action.icon ? (
                <span style={{ fontSize: 24 }}>{action.icon}</span>
              ) : null}
              <Text fw={600} size="sm">
                {action.label}
              </Text>
              {action.description ? (
                <Text size="xs" c="dimmed">
                  {action.description}
                </Text>
              ) : null}
            </Stack>
          </Card>
        ))}
      </SimpleGrid>
    </Stack>
  );
}

export function InitialCtaMinimal({
  title,
  actions,
  onAction,
}: InitialCtaPartProps) {
  return (
    <Group gap="sm" wrap="wrap">
      <Text size="sm" fw={500}>
        {title}
      </Text>
      {actions.map((action) => (
        <Button
          key={action.id}
          variant="subtle"
          size="compact-sm"
          leftSection={action.icon ? <span>{action.icon}</span> : undefined}
          onClick={() => {
            onAction(action);
          }}
        >
          {action.label}
        </Button>
      ))}
    </Group>
  );
}

export function InitialCtaCentered({
  title,
  subtitle,
  actions,
  onAction,
}: InitialCtaPartProps) {
  return (
    <Stack gap="md" align="center" ta="center" py="lg">
      <Title order={3}>{title}</Title>
      {subtitle ? (
        <Text size="sm" c="dimmed" maw={480}>
          {subtitle}
        </Text>
      ) : null}
      <Group gap="sm" justify="center" wrap="wrap">
        {actions.map((action, i) => (
          <Button
            key={action.id}
            variant={i === 0 ? "filled" : "default"}
            leftSection={action.icon ? <span>{action.icon}</span> : undefined}
            onClick={() => {
              onAction(action);
            }}
          >
            {action.label}
          </Button>
        ))}
      </Group>
    </Stack>
  );
}

export function InitialCta({
  variant = "centered",
  ...props
}: InitialCtaProps) {
  if (variant === "cards") return <InitialCtaCards {...props} />;
  if (variant === "minimal") return <InitialCtaMinimal {...props} />;
  return <InitialCtaCentered {...props} />;
}
