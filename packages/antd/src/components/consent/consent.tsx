import { Button, Card, Checkbox, Space, Typography } from "antd";
import { useState } from "react";

import type { ConsentProps } from "@patternbase/core";

const { Text } = Typography;

type ConsentPartProps = Readonly<Omit<ConsentProps, "variant">>;

/** State shared by every part; each part calls it, so a part works alone. */
function useConsent({ items, onAccept }: ConsentPartProps) {
  const [checked, setChecked] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    for (const item of items) {
      if (item.defaultChecked) initial.add(item.id);
    }
    return initial;
  });

  const requiredMet = items
    .filter((i) => i.required)
    .every((i) => checked.has(i.id));

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return {
    checked,
    requiredMet,
    toggle,
    accept: () => {
      onAccept(Array.from(checked));
    },
  };
}

function ConsentCard(props: ConsentPartProps) {
  const {
    items,
    onDecline,
    title,
    description,
    acceptLabel = "Accept",
    declineLabel = "Decline",
  } = props;
  const { checked, requiredMet, toggle, accept } = useConsent(props);

  return (
    <Card size="small">
      {title ? (
        <Text strong style={{ display: "block", marginBottom: 4 }}>
          {title}
        </Text>
      ) : null}
      {description ? (
        <Text
          type="secondary"
          style={{ display: "block", marginBottom: 12, fontSize: 13 }}
        >
          {description}
        </Text>
      ) : null}

      <Space orientation="vertical" style={{ width: "100%" }}>
        {items.map((item) => (
          <Checkbox
            key={item.id}
            checked={checked.has(item.id)}
            onChange={() => {
              toggle(item.id);
            }}
          >
            <span>
              {item.label}
              {item.required ? (
                <Text type="danger" style={{ marginLeft: 2 }}>
                  *
                </Text>
              ) : null}
            </span>
            {item.description ? (
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {item.description}
                </Text>
              </div>
            ) : null}
          </Checkbox>
        ))}
      </Space>

      <Space style={{ marginTop: 12 }}>
        <Button
          variant="solid"
          size="small"
          disabled={!requiredMet}
          onClick={accept}
        >
          {acceptLabel}
        </Button>
        {onDecline ? (
          <Button size="small" onClick={onDecline}>
            {declineLabel}
          </Button>
        ) : null}
      </Space>
    </Card>
  );
}

// Ant Design renders every Variant as the same card; the parts exist so the
// export names match the other UI libraries.
export function ConsentModal(props: ConsentPartProps) {
  return <ConsentCard {...props} />;
}

export function ConsentInline(props: ConsentPartProps) {
  return <ConsentCard {...props} />;
}

export function ConsentBanner(props: ConsentPartProps) {
  return <ConsentCard {...props} />;
}

export function Consent({
  variant = "inline",
  ...props
}: Readonly<ConsentProps>) {
  if (variant === "modal") return <ConsentModal {...props} />;
  if (variant === "banner") return <ConsentBanner {...props} />;
  return <ConsentInline {...props} />;
}
