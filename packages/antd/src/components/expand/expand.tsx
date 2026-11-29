import { Button, Card, Spin, Typography } from "antd";
import { type ReactNode, useState } from "react";

import type { ExpandProps } from "@patternbase/core";

const { Text } = Typography;

type ExpandPartProps = Omit<ExpandProps, "variant">;

function useExpanded({
  content,
  expandedContent,
}: Pick<ExpandPartProps, "content" | "expandedContent">) {
  const [expanded, setExpanded] = useState(false);

  const displayContent =
    expanded && expandedContent ? expandedContent : content;

  return { expanded, setExpanded, displayContent };
}

export function ExpandAccordion({
  onExpand,
  isExpanding = false,
  title,
  ...props
}: Readonly<ExpandPartProps>) {
  const { expanded, setExpanded, displayContent } = useExpanded(props);

  return (
    <Card size="small" title={title}>
      <Text style={{ fontSize: 13 }}>{displayContent}</Text>
      <div style={{ marginTop: 8 }}>
        {isExpanding ? (
          <Spin size="small" />
        ) : (
          <Button
            variant="link"
            size="small"
            style={{ padding: 0 }}
            onClick={() => {
              if (!expanded) onExpand();
              setExpanded(!expanded);
            }}
          >
            {expanded ? "Show less" : "Expand"}
          </Button>
        )}
      </div>
    </Card>
  );
}

export function ExpandInline({
  onExpand,
  isExpanding = false,
  ...props
}: Readonly<ExpandPartProps>) {
  const { expanded, setExpanded, displayContent } = useExpanded(props);

  let inlineControl: ReactNode = null;
  if (isExpanding) {
    inlineControl = <Spin size="small" style={{ marginLeft: 4 }} />;
  } else if (!expanded) {
    inlineControl = (
      <Button
        variant="link"
        size="small"
        style={{ padding: 0, marginLeft: 4 }}
        onClick={() => {
          onExpand();
          setExpanded(true);
        }}
      >
        ... expand
      </Button>
    );
  }

  return (
    <span>
      {displayContent}
      {inlineControl}
    </span>
  );
}

export function ExpandButton({
  onExpand,
  isExpanding = false,
  title,
  ...props
}: Readonly<ExpandPartProps>) {
  const { expanded, setExpanded, displayContent } = useExpanded(props);

  let blockControl: ReactNode = null;
  if (isExpanding) {
    blockControl = <Spin size="small" />;
  } else if (!expanded) {
    blockControl = (
      <Button
        size="small"
        onClick={() => {
          onExpand();
          setExpanded(true);
        }}
      >
        Expand content
      </Button>
    );
  }

  return (
    <div>
      {title ? (
        <Text strong style={{ display: "block", marginBottom: 8 }}>
          {title}
        </Text>
      ) : null}
      <Text style={{ fontSize: 13 }}>{displayContent}</Text>
      <div style={{ marginTop: 8 }}>{blockControl}</div>
    </div>
  );
}

export function Expand({
  variant = "button",
  ...props
}: Readonly<ExpandProps>) {
  if (variant === "accordion") return <ExpandAccordion {...props} />;
  if (variant === "inline") return <ExpandInline {...props} />;
  return <ExpandButton {...props} />;
}
