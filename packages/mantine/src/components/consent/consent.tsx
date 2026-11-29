import { Button, Card, Checkbox, Divider, Stack, Text } from "@mantine/core";
import { useState } from "react";

import type { ConsentProps } from "@patternbase/core";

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
    <Stack gap="sm">
      {title ? <Text fw={600}>{title}</Text> : null}
      {description ? (
        <Text size="sm" c="dimmed">
          {description}
        </Text>
      ) : null}

      <Stack gap="xs">
        {items.map((item) => (
          <Checkbox
            key={item.id}
            label={
              <Stack gap={2}>
                <Text size="sm">
                  {item.label}
                  {item.required ? (
                    <Text component="span" c="red" ml={4}>
                      *
                    </Text>
                  ) : null}
                </Text>
                {item.description ? (
                  <Text size="xs" c="dimmed">
                    {item.description}
                  </Text>
                ) : null}
              </Stack>
            }
            checked={Boolean(checked[item.id])}
            onChange={() => {
              toggle(item.id);
            }}
            disabled={item.required ? !item.defaultChecked : undefined}
          />
        ))}
      </Stack>

      <Divider />

      <Stack gap="xs">
        <Button onClick={handleAccept} disabled={!allRequiredChecked}>
          {acceptLabel}
        </Button>
        {onDecline ? (
          <Button variant="subtle" color="gray" onClick={onDecline}>
            {declineLabel}
          </Button>
        ) : null}
      </Stack>
    </Stack>
  );
}

export function ConsentInline(props: ConsentPartProps) {
  return <ConsentBody {...props} />;
}

export function ConsentModal(props: ConsentPartProps) {
  return (
    <Card withBorder padding="md">
      <ConsentBody {...props} />
    </Card>
  );
}

export function ConsentBanner(props: ConsentPartProps) {
  return (
    <Card withBorder padding="md">
      <ConsentBody {...props} />
    </Card>
  );
}

export function Consent({ variant = "inline", ...props }: ConsentProps) {
  if (variant === "inline") return <ConsentInline {...props} />;
  if (variant === "modal") return <ConsentModal {...props} />;
  return <ConsentBanner {...props} />;
}
