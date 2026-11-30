import { LoadingOutlined, SendOutlined } from "@ant-design/icons";
import { Button, Input, Space, Tag } from "antd";
import { type KeyboardEvent, useRef, useState } from "react";

import type { OpenInputProps } from "@patternbase/core";

const { TextArea } = Input;

export function OpenInput({
  placeholder = "Ask anything...",
  value: controlledValue,
  onChange,
  onSubmit,
  clearOnSubmit = true,
  isLoading = false,
  suggestions = [],
  maxLength,
}: OpenInputProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState("");
  const value = controlledValue ?? uncontrolledValue;
  const setValue = (next: string) => {
    if (controlledValue === undefined) setUncontrolledValue(next);
    onChange?.(next);
  };
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (value.trim()) {
      onSubmit(value.trim());
      if (clearOnSubmit) setValue("");
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  return (
    <Space orientation="vertical" style={{ width: "100%" }}>
      {suggestions.length > 0 && !value && (
        <Space wrap>
          {suggestions.map((s) => (
            <Tag
              key={s}
              color="default"
              style={{ cursor: "pointer" }}
              onClick={() => {
                setValue(s);
                textareaRef.current?.focus();
              }}
            >
              {s}
            </Tag>
          ))}
        </Space>
      )}

      <Space.Compact style={{ width: "100%" }}>
        <TextArea
          ref={textareaRef as any}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={isLoading}
          autoSize={{ minRows: 1, maxRows: 6 }}
          maxLength={maxLength}
          style={{ resize: "none" }}
        />
        <Button
          variant="solid"
          icon={
            isLoading ? (
              <LoadingOutlined aria-hidden="true" />
            ) : (
              <SendOutlined aria-hidden="true" />
            )
          }
          onClick={handleSubmit}
          disabled={!value.trim() || isLoading}
          loading={isLoading}
        >
          {isLoading ? "Generating..." : "Send"}
        </Button>
      </Space.Compact>
    </Space>
  );
}
