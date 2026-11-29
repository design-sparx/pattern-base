import { Button, Card, Group, Stack, Stepper, Text } from "@mantine/core";

import type { ActionPlanProps } from "@patternbase/core";

function getStepColor(status: string): string | undefined {
  if (status === "failed") return "red";
  if (status === "completed") return "green";
  if (status === "skipped") return "gray";
  return undefined;
}

export function ActionPlan({
  steps,
  title,
  onApprove,
  onReject,
  onStepClick,
  showEstimates = false,
}: Readonly<ActionPlanProps>) {
  const activeIndex = steps.findIndex((s) => s.status === "in-progress");
  const active =
    activeIndex >= 0
      ? activeIndex
      : steps.filter((s) => s.status === "completed").length;

  return (
    <Card padding="sm" withBorder>
      <Stack gap="sm">
        {title ? <Text fw={600}>{title}</Text> : null}

        <Stepper active={active} orientation="vertical" size="sm">
          {steps.map((step) => (
            <Stepper.Step
              key={step.id}
              label={
                <Text
                  size="sm"
                  fw={500}
                  style={{ cursor: onStepClick ? "pointer" : undefined }}
                  onClick={() => onStepClick?.(step.id)}
                >
                  {step.title}
                  {step.tool ? (
                    <Text component="span" size="xs" c="dimmed" ml="xs">
                      ({step.tool})
                    </Text>
                  ) : null}
                </Text>
              }
              description={
                <Stack gap={2}>
                  {step.description ? (
                    <Text size="xs" c="dimmed">
                      {step.description}
                    </Text>
                  ) : null}
                  {showEstimates && step.estimatedDuration ? (
                    <Text size="xs" c="dimmed">
                      Est: {step.estimatedDuration}
                    </Text>
                  ) : null}
                </Stack>
              }
              color={getStepColor(step.status)}
              loading={step.status === "in-progress"}
            />
          ))}
        </Stepper>

        {(onApprove ?? onReject) ? (
          <Group gap="sm" mt="xs">
            {onApprove ? (
              <Button size="sm" onClick={onApprove}>
                Approve
              </Button>
            ) : null}
            {onReject ? (
              <Button
                size="sm"
                color="red"
                variant="outline"
                onClick={onReject}
              >
                Reject
              </Button>
            ) : null}
          </Group>
        ) : null}
      </Stack>
    </Card>
  );
}
