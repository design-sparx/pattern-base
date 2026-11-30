import {
  Button,
  Card,
  Input,
  Select,
  Space,
  Spin,
  theme,
  Typography,
} from "antd";

import type { MadlibsProps } from "@patternbase/core";

const { Text, Paragraph } = Typography;
const { TextArea } = Input;

export function Madlibs({
  template,
  variables,
  values = {},
  onChange,
  onSubmit,
  title,
  description,
  isGenerating = false,
  showPreview = false,
  variant: _variant = "form",
}: Readonly<MadlibsProps>) {
  const { token } = theme.useToken();
  const filledTemplate = variables.reduce((acc, v) => {
    const val = values[v.id] ?? v.defaultValue ?? `{{${v.label}}}`;
    return acc.replace(new RegExp(`\\{\\{${v.id}\\}\\}`, "g"), val);
  }, template);

  const renderControl = (v: (typeof variables)[number]) => {
    if (v.type === "select" && v.options) {
      return (
        <Select
          size="small"
          style={{ width: "100%" }}
          placeholder={v.placeholder}
          value={values[v.id] ?? v.defaultValue}
          onChange={(val) => {
            onChange(v.id, val);
          }}
          options={v.options.map((opt) => ({
            label: opt.label,
            value: opt.value,
          }))}
        />
      );
    }
    if (v.type === "textarea") {
      return (
        <TextArea
          rows={2}
          placeholder={v.placeholder}
          value={values[v.id] ?? v.defaultValue ?? ""}
          onChange={(e) => {
            onChange(v.id, e.target.value);
          }}
        />
      );
    }
    return (
      <Input
        size="small"
        type={v.type === "number" ? "number" : "text"}
        placeholder={v.placeholder}
        value={values[v.id] ?? v.defaultValue ?? ""}
        onChange={(e) => {
          onChange(v.id, e.target.value);
        }}
      />
    );
  };

  return (
    <Card size="small" title={title}>
      {description ? (
        <Paragraph type="secondary" style={{ fontSize: 13 }}>
          {description}
        </Paragraph>
      ) : null}
      <Space orientation="vertical" style={{ width: "100%" }} size={12}>
        {variables.map((v) => (
          <div key={v.id}>
            <Text
              strong
              style={{ fontSize: 12, display: "block", marginBottom: 4 }}
            >
              {v.label}
              {v.required ? <Text type="danger"> *</Text> : null}
            </Text>
            {renderControl(v)}
          </div>
        ))}
      </Space>
      {showPreview ? (
        <div
          style={{
            marginTop: 12,
            padding: 8,
            background: token.colorBgLayout,
            borderRadius: 6,
            border: `1px dashed ${token.colorBorder}`,
          }}
        >
          <Text
            type="secondary"
            style={{ fontSize: 11, display: "block", marginBottom: 4 }}
          >
            Preview
          </Text>
          <Text style={{ fontSize: 13 }}>{filledTemplate}</Text>
        </div>
      ) : null}
      <div style={{ marginTop: 12 }}>
        <Button
          variant="solid"
          loading={isGenerating}
          onClick={() => {
            onSubmit(values);
          }}
        >
          Generate
        </Button>
        {isGenerating ? <Spin size="small" style={{ marginLeft: 8 }} /> : null}
      </div>
    </Card>
  );
}
