import { Card, Col, Empty, Input, Row, Space, theme, Typography } from "antd";
import { useState } from "react";

import type { TemplatesProps } from "@patternbase/core";

const { Text } = Typography;

export function Templates({
  templates,
  onSelect,
  layout = "grid",
  columns = 3,
  searchable = false,
  groupByCategory = false,
}: Readonly<TemplatesProps>) {
  const [search, setSearch] = useState("");

  const filtered = search
    ? templates.filter(
        (t) =>
          t.name.toLowerCase().includes(search.toLowerCase()) ||
          t.description?.toLowerCase().includes(search.toLowerCase()),
      )
    : templates;

  const grouped = groupByCategory
    ? filtered.reduce<Record<string, typeof filtered>>((acc, t) => {
        const cat = t.category ?? "Other";
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(t);
        return acc;
      }, {})
    : { "": filtered };

  const { token } = theme.useToken();
  return (
    <div>
      {searchable ? (
        <Input.Search
          placeholder="Search templates..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          style={{ marginBottom: 16 }}
        />
      ) : null}

      {Object.entries(grouped).map(([category, items]) => (
        <div key={category} style={{ marginBottom: category ? 24 : 0 }}>
          {category ? (
            <Text strong style={{ display: "block", marginBottom: 8 }}>
              {category}
            </Text>
          ) : null}

          {layout === "list" ? (
            items.length === 0 ? (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
            ) : (
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {items.map((t, index) => (
                  <li
                    key={t.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 16px",
                      borderBottom:
                        index < items.length - 1
                          ? `1px solid ${token.colorSplit}`
                          : "none",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      onSelect(t);
                    }}
                  >
                    <Space>
                      {t.icon ? <span>{t.icon}</span> : null}
                      <div>
                        <Text strong>{t.name}</Text>
                        {t.description ? (
                          <div>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              {t.description}
                            </Text>
                          </div>
                        ) : null}
                      </div>
                    </Space>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <Row gutter={[16, 16]}>
              {items.map((t) => (
                <Col key={t.id} xs={24} md={24 / columns}>
                  <Card
                    hoverable
                    size="small"
                    onClick={() => {
                      onSelect(t);
                    }}
                    style={{ height: "100%" }}
                  >
                    <Space orientation="vertical" size={4}>
                      <Text strong>
                        {t.icon ? (
                          <span style={{ marginRight: 8 }}>{t.icon}</span>
                        ) : null}
                        {t.name}
                      </Text>
                      {t.description ? (
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {t.description}
                        </Text>
                      ) : null}
                    </Space>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </div>
      ))}
    </div>
  );
}
