import {
  Button,
  Card,
  Group,
  Loader,
  Stack,
  Text,
  Textarea,
} from "@mantine/core";
import { IconCheck, IconRefresh, IconWand } from "@tabler/icons-react";

import type { SampleResponseProps } from "@patternbase/core";

type SampleResponsePartProps = Omit<SampleResponseProps, "variant">;

function SampleResponseBody({
  sample,
  prompt,
  onGenerateSample,
  onRegenerateSample,
  onAcceptSample,
  isGenerating = false,
  title = "Sample Response",
}: SampleResponsePartProps) {
  return (
    <Stack gap="sm">
      <Group justify="space-between" align="center">
        <Text fw={600} size="sm">
          {title}
        </Text>
        {isGenerating ? <Loader size="xs" /> : null}
      </Group>

      {prompt ? (
        <Text size="xs" c="dimmed" style={{ fontStyle: "italic" }}>
          &ldquo;{prompt}&rdquo;
        </Text>
      ) : null}

      {sample ? (
        <>
          <Textarea value={sample} readOnly minRows={3} autosize />
          <Group gap="xs">
            {onRegenerateSample ? (
              <Button
                variant="default"
                size="sm"
                leftSection={<IconRefresh aria-hidden="true" size={14} />}
                onClick={onRegenerateSample}
                disabled={isGenerating}
              >
                Regenerate
              </Button>
            ) : null}
            {onAcceptSample ? (
              <Button
                size="sm"
                leftSection={<IconCheck aria-hidden="true" size={14} />}
                onClick={onAcceptSample}
                disabled={isGenerating}
              >
                Accept
              </Button>
            ) : null}
          </Group>
        </>
      ) : (
        <Button
          leftSection={<IconWand aria-hidden="true" size={14} />}
          onClick={onGenerateSample}
          loading={isGenerating}
          size="sm"
          variant="default"
        >
          Generate Sample
        </Button>
      )}
    </Stack>
  );
}

export function SampleResponseInline(props: SampleResponsePartProps) {
  return (
    <Stack gap="sm">
      <SampleResponseBody {...props} />
    </Stack>
  );
}

export function SampleResponseCard(props: SampleResponsePartProps) {
  return (
    <Card padding="sm" withBorder>
      <SampleResponseBody {...props} />
    </Card>
  );
}

export function SampleResponse({
  variant = "card",
  ...props
}: SampleResponseProps) {
  if (variant === "inline") return <SampleResponseInline {...props} />;
  return <SampleResponseCard {...props} />;
}
