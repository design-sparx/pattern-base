import type { ReactNode } from "react";

import { Button, Card, List, Tag, Typography } from "antd";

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
  const visible = maxVisible ? entries.slice(0, maxVisible) : entries;

  return (
    <List
      size="small"
      dataSource={visible}
      renderItem={(e) => (
        <List.Item
          style={{ cursor: onEntryClick ? "pointer" : undefined }}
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
          <List.Item.Meta
            title={
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <Text style={{ fontSize: 13 }}>{e.action}</Text>
                {showTimestamps ? (
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {e.timestamp.toLocaleString()}
                  </Text>
                ) : null}
              </div>
            }
            description={
              <div>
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
            }
          />
        </List.Item>
      )}
    />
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
