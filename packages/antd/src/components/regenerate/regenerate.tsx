import { LoadingOutlined, ReloadOutlined } from "@ant-design/icons";
import { Button, Dropdown } from "antd";

import type { RegenerateProps } from "@patternbase/core";

type RegeneratePartProps = Omit<RegenerateProps, "variant">;

export function RegenerateButton({
  onRegenerate,
  isRegenerating = false,
}: RegeneratePartProps) {
  return (
    <Button
      icon={
        isRegenerating ? (
          <LoadingOutlined aria-hidden="true" />
        ) : (
          <ReloadOutlined aria-hidden="true" />
        )
      }
      onClick={onRegenerate}
      disabled={isRegenerating}
      loading={isRegenerating}
    >
      {isRegenerating ? "Regenerating..." : "Regenerate"}
    </Button>
  );
}

export function RegenerateIcon({
  onRegenerate,
  isRegenerating = false,
}: RegeneratePartProps) {
  return (
    <Button
      variant="text"
      size="small"
      icon={
        isRegenerating ? (
          <LoadingOutlined aria-hidden="true" />
        ) : (
          <ReloadOutlined aria-hidden="true" />
        )
      }
      onClick={onRegenerate}
      disabled={isRegenerating}
      title="Regenerate"
      aria-label="Regenerate"
    />
  );
}

export function RegenerateDropdown({
  onRegenerate,
  isRegenerating = false,
  options,
}: RegeneratePartProps) {
  const items = [
    { key: "regen", label: "Regenerate response", onClick: onRegenerate },
    { type: "divider" as const },
    ...(options ?? []).map((opt, i) => ({
      key: `opt-${String(i)}`,
      label: opt.label,
      onClick: opt.onSelect,
    })),
  ];

  return (
    <Dropdown menu={{ items }} disabled={isRegenerating}>
      <Button
        icon={
          isRegenerating ? (
            <LoadingOutlined aria-hidden="true" />
          ) : (
            <ReloadOutlined aria-hidden="true" />
          )
        }
        loading={isRegenerating}
      >
        {isRegenerating ? "Regenerating..." : "Regenerate"}
      </Button>
    </Dropdown>
  );
}

export function Regenerate({ variant = "button", ...props }: RegenerateProps) {
  if (variant === "dropdown" && props.options && props.options.length > 0) {
    return <RegenerateDropdown {...props} />;
  }
  if (variant === "icon") return <RegenerateIcon {...props} />;
  return <RegenerateButton {...props} />;
}
