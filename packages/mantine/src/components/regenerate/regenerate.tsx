import { ActionIcon, Button, Menu, Tooltip } from "@mantine/core";
import { IconRefresh } from "@tabler/icons-react";

import type { RegenerateProps } from "@patternbase/core";

type RegeneratePartProps = Omit<RegenerateProps, "variant">;

export function RegenerateButton({
  onRegenerate,
  isRegenerating = false,
}: RegeneratePartProps) {
  return (
    <Button
      variant="default"
      leftSection={<IconRefresh aria-hidden="true" size={14} />}
      onClick={onRegenerate}
      loading={isRegenerating}
      size="sm"
    >
      Regenerate
    </Button>
  );
}

export function RegenerateIcon({
  onRegenerate,
  isRegenerating = false,
}: RegeneratePartProps) {
  return (
    <Tooltip label="Regenerate">
      <ActionIcon
        variant="subtle"
        color="gray"
        aria-label="Regenerate"
        onClick={onRegenerate}
        loading={isRegenerating}
      >
        <IconRefresh aria-hidden="true" size={16} />
      </ActionIcon>
    </Tooltip>
  );
}

export function RegenerateDropdown({
  onRegenerate,
  isRegenerating = false,
  options,
}: RegeneratePartProps) {
  return (
    <Menu>
      <Menu.Target>
        <Button
          variant="default"
          leftSection={<IconRefresh aria-hidden="true" size={14} />}
          loading={isRegenerating}
          size="sm"
        >
          Regenerate
        </Button>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item onClick={onRegenerate}>Regenerate</Menu.Item>
        <Menu.Divider />
        {options?.map((opt) => (
          <Menu.Item key={opt.label} onClick={opt.onSelect}>
            {opt.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}

export function Regenerate({ variant = "button", ...props }: RegenerateProps) {
  if (variant === "icon") return <RegenerateIcon {...props} />;
  if (variant === "dropdown" && props.options && props.options.length > 0) {
    return <RegenerateDropdown {...props} />;
  }
  return <RegenerateButton {...props} />;
}
