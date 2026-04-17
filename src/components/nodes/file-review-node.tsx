import { DetailGrid, DetailItem, NodeShell } from "@/components/nodes/node-shell";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import { displayNullableValue } from "@/lib/formatters";
import type { TimelineNode } from "@/lib/schemas/claim";

export function FileReviewNode({
  node,
}: NodeComponentProps<Extract<TimelineNode, { title: "File Review" }>>) {
  return (
    <NodeShell
      node={node}
      eyebrow="Hasar Operasyonları"
      description="Ödeme onayı öncesinde dosya ilgili birim tarafından değerlendirilmektedir."
    >
      <DetailGrid>
        <DetailItem label="İncelemeye sevk tarihi" value={displayNullableValue(node.reviewReferralDate, "Devam Ediyor")} />
        <DetailItem label="Planlanan tamamlanma" value={displayNullableValue(node.reviewCompletionDate, "Bekleniyor")} />
      </DetailGrid>
    </NodeShell>
  );
}
