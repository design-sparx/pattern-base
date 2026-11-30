import type { ReactNode } from "react";

import { Button, Card, Empty, Tag, theme, Typography } from "antd";

import type { FootprintsProps } from "@patternbase/core";

const { Text } = Typography;

type FootprintsPartProps = Readonly<Omit<FootprintsProps, "variant">>;

/** Card and title row shared by every part; unexported so each part stays standalone. */
function FootprintsFrame({
  title,
  onClear,
  children,
}: Readonly<
  Pick<FootprintsPartProps, "title" | "onClear"> & { children: ReactNode }
>) {
  return (
    <Card size="small">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        {title ? <Text strong>{title}</Text> : null}
        {onClear ? (
          <Button variant="link" size="small" onClick={onClear}>
            Clear history
          </Button>
        ) : null}
      </div>
      {children}
    </Card>
  );
}

/** Entry list used by both the list and timeline parts (this library renders them alike). */
function FootprintsEntryList({
  entries,
  onEntryClick,
  maxVisible,
  showTimestamps = true,
}: Pick<
  FootprintsPartProps,
  "entries" | "onEntryClick" | "maxVisible" | "showTimestamps"
>) {
  const { token } = theme.useToken();
  const visible = maxVisible ? entries.slice(0, maxVisible) : entries;

  if (visible.length === 0)
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />;

  return (
    <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {visible.map((e, index) => (
        <li
          key={e.id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 16px",
            borderBottom:
              index < visible.length - 1
                ? `1px solid ${token.colorSplit}`
                : "none",
            cursor: onEntryClick ? "pointer" : undefined,
          }}
          onClick={() => onEntryClick?.(e.id)}
          role={onEntryClick ? "button" : undefined}
          tabIndex={onEntryClick ? 0 : undefined}
          onKeyDown={(ev) => {
            if (onEntryClick && (ev.key === "Enter" || ev.key === " ")) {
              ev.preventDefault();
              onEntryClick(e.id);
            }
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 4,
              }}
            >
              <Text style={{ fontSize: 13 }}>{e.action}</Text>
              {showTimestamps ? (
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {e.timestamp.toLocaleString()}
                </Text>
              ) : null}
            </div>
            <div style={{ color: token.colorTextDescription }}>
              {e.model ? (
                <Tag style={{ marginBottom: 4 }}>{e.model}</Tag>
              ) : null}
              {e.inputPreview ? (
                <div>
                  <Text type="secondary" ellipsis style={{ fontSize: 12 }}>
                    In: {e.inputPreview}
                  </Text>
                </div>
              ) : null}
              {e.outputPreview ? (
                <div>
                  <Text type="secondary" ellipsis style={{ fontSize: 12 }}>
                    Out: {e.outputPreview}
                  </Text>
                </div>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function FootprintsTimeline({
  title,
  onClear,
  ...rest
}: FootprintsPartProps) {
  return (
    <FootprintsFrame title={title} onClear={onClear}>
      <FootprintsEntryList {...rest} />
    </FootprintsFrame>
  );
}

export function FootprintsList({
  title,
  onClear,
  ...rest
}: FootprintsPartProps) {
  return (
    <FootprintsFrame title={title} onClear={onClear}>
      <FootprintsEntryList {...rest} />
    </FootprintsFrame>
  );
}

export function FootprintsCompact({
  entries,
  onEntryClick,
  onClear,
  title,
  maxVisible,
  showTimestamps = true,
}: FootprintsPartProps) {
  const visible = maxVisible ? entries.slice(0, maxVisible) : entries;

  return (
    <FootprintsFrame title={title} onClear={onClear}>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {visible.map((e) => (
          <div
            key={e.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              cursor: onEntryClick ? "pointer" : undefined,
            }}
            onClick={() => onEntryClick?.(e.id)}
            role={onEntryClick ? "button" : undefined}
            tabIndex={onEntryClick ? 0 : undefined}
            onKeyDown={(ev) => {
              if (onEntryClick && (ev.key === "Enter" || ev.key === " ")) {
                ev.preventDefault();
                onEntryClick(e.id);
              }
            }}
          >
            {showTimestamps ? (
              <Text type="secondary" style={{ fontSize: 12 }}>
                {e.timestamp.toLocaleTimeString()}
              </Text>
            ) : null}
            <Text>{e.action}</Text>
            {e.model ? <Tag>{e.model}</Tag> : null}
          </div>
        ))}
      </div>
    </FootprintsFrame>
  );
}

export function Footprints({
  variant = "list",
  ...props
}: Readonly<FootprintsProps>) {
  if (variant === "compact") return <FootprintsCompact {...props} />;
  if (variant === "timeline") return <FootprintsTimeline {...props} />;
  return <FootprintsList {...props} />;
}
