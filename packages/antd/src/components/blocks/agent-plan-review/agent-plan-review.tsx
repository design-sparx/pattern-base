import { Flex } from "antd";

import type { AgentPlanReviewProps } from "@patternbase/core";

import { ActionPlan } from "../../action-plan/action-plan";
import { Consent } from "../../consent/consent";
import { Controls } from "../../controls/controls";
import { CostEstimate } from "../../cost-estimate/cost-estimate";

export function AgentPlanReview({
  title = "Plan",
  steps,
  onStepClick,
  breakdown,
  currency,
  consentItems,
  onApprove,
  onReject,
  controls,
  onToggleControl,
}: AgentPlanReviewProps) {
  return (
    <Flex vertical gap="middle">
      <ActionPlan
        title={title}
        steps={steps}
        onStepClick={onStepClick}
        showEstimates
      />
      <CostEstimate breakdown={breakdown} currency={currency} />
      <Controls
        title="Permissions"
        controls={controls}
        onToggleControl={onToggleControl}
      />
      <Consent
        variant="inline"
        title="Before the agent starts"
        items={consentItems}
        onAccept={onApprove}
        onDecline={onReject}
        acceptLabel="Approve and run"
        declineLabel="Reject plan"
      />
    </Flex>
  );
}
