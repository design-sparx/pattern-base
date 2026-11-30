import { Card, Space, Tag, theme, Typography } from "antd";

import type { ColorProps } from "@patternbase/core";

const { Text } = Typography;

type ColorPartProps = Readonly<Omit<ColorProps, "variant">>;

/** Shared swatch button; unexported so each part works when copied alone. */
function ColorSwatchButton({
  option,
  selected,
  size,
  onSelect,
}: {
  option: { id: string; label: string; value: string };
  selected: boolean;
  size: number;
  onSelect?: (id: string) => void;
}) {
  const { token } = theme.useToken();
  return (
    <button
      type="button"
      onClick={() => {
        onSelect?.(option.id);
      }}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: selected
          ? `2px solid ${token.colorText}`
          : `1px solid ${token.colorBorder}`,
        backgroundColor: option.value,
        cursor: onSelect ? "pointer" : "default",
      }}
      aria-label={option.label}
    />
  );
}

export function ColorChips({
  options,
  selectedColorId,
  onSelectColor,
}: ColorPartProps) {
  return (
    <Space size={8} wrap>
      {options.map((option) => (
        <Tag
          key={option.id}
          bordered={option.id !== selectedColorId}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            cursor: onSelectColor ? "pointer" : "default",
          }}
          onClick={() => {
            onSelectColor?.(option.id);
          }}
        >
          <ColorSwatchButton
            option={option}
            selected={option.id === selectedColorId}
            size={22}
            onSelect={onSelectColor}
          />
          {option.label}
        </Tag>
      ))}
    </Space>
  );
}

export function ColorCard({
  options,
  selectedColorId,
  onSelectColor,
  title = "AI Identity Color",
  showLabels = true,
}: ColorPartProps) {
  return (
    <Card size="small" title={title}>
      <Space orientation="vertical" size={10} style={{ width: "100%" }}>
        <Space size={10} wrap>
          {options.map((option) => (
            <ColorSwatchButton
              key={option.id}
              option={option}
              selected={option.id === selectedColorId}
              size={28}
              onSelect={onSelectColor}
            />
          ))}
        </Space>
        {showLabels ? (
          <Space orientation="vertical" size={4}>
            {options.map((option) => (
              <Text key={option.id} type="secondary" style={{ fontSize: 12 }}>
                {option.label}: {option.value}
              </Text>
            ))}
          </Space>
        ) : null}
      </Space>
    </Card>
  );
}

export function ColorSwatches({
  options,
  selectedColorId,
  onSelectColor,
  title = "AI Identity Color",
  showLabels = true,
}: ColorPartProps) {
  return (
    <Space orientation="vertical" size={8}>
      {title ? <Text strong>{title}</Text> : null}
      <Space size={10} wrap>
        {options.map((option) => (
          <ColorSwatchButton
            key={option.id}
            option={option}
            selected={option.id === selectedColorId}
            size={28}
            onSelect={onSelectColor}
          />
        ))}
      </Space>
      {showLabels ? (
        <Space size={8} wrap>
          {options.map((option) => (
            <Text key={option.id} type="secondary" style={{ fontSize: 12 }}>
              {option.label}
            </Text>
          ))}
        </Space>
      ) : null}
    </Space>
  );
}

export function Color({
  variant = "swatches",
  ...props
}: Readonly<ColorProps>) {
  if (variant === "chips") return <ColorChips {...props} />;
  if (variant === "card") return <ColorCard {...props} />;
  return <ColorSwatches {...props} />;
}
