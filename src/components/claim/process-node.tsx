import { AdditionalAttachmentNode } from "@/components/nodes/additional-attachment-node";
import { AppraisalNode } from "@/components/nodes/appraisal-node";
import { ClaimNotificationNode } from "@/components/nodes/claim-notification-node";
import { ClosedNode } from "@/components/nodes/closed-node";
import { DeductionReasonNode } from "@/components/nodes/deduction-reason-node";
import { FileReviewNode } from "@/components/nodes/file-review-node";
import { InformationNoteNode } from "@/components/nodes/information-note-node";
import { PaymentInformationNode } from "@/components/nodes/payment-information-node";
import { SubstituteRentalNode } from "@/components/nodes/substitute-rental-node";
import { TowingServiceNode } from "@/components/nodes/towing-service-node";
import { UnknownNode } from "@/components/nodes/unknown-node";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import type { ProcessTitle, TimelineNode } from "@/lib/schemas/claim";

type Registry = {
  [K in ProcessTitle]: React.ComponentType<NodeComponentProps<Extract<TimelineNode, { title: K }>>>;
};

const NodeComponentRegistry = {
  "Towing Service": TowingServiceNode,
  "Claim Notification": ClaimNotificationNode,
  Appraisal: AppraisalNode,
  "Substitute Rental Vehicle": SubstituteRentalNode,
  "File Review": FileReviewNode,
  "Deduction Reason": DeductionReasonNode,
  "Payment Information": PaymentInformationNode,
  Closed: ClosedNode,
  "Information Note": InformationNoteNode,
  "Additional Attachment": AdditionalAttachmentNode,
  Unknown: UnknownNode,
} satisfies Registry;

function getNodeComponent(title: ProcessTitle) {
  return NodeComponentRegistry[title];
}

export function ProcessNode({ node }: { node: TimelineNode }) {
  const Component = getNodeComponent(node.title) as React.ComponentType<NodeComponentProps<typeof node>>;
  return <Component node={node} />;
}
