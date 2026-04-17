import { DetailGrid, DetailItem, NodeShell } from "@/components/nodes/node-shell";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import { displayNullableValue } from "@/lib/formatters";
import type { TimelineNode } from "@/lib/schemas/claim";

export function ClosedNode({
  node,
}: NodeComponentProps<Extract<TimelineNode, { title: "Closed" }>>) {
  return (
    <NodeShell
      node={node}
      eyebrow="Sonlandırma"
      description="Kapanış tarihi planlanmış olup ödeme ve kesinti süreçleri tamamlanana kadar dosya açık kalacaktır."
    >
      <DetailGrid>
        <DetailItem label="Planlanan kapanış" value={displayNullableValue(node.completionDate)} />
      </DetailGrid>
    </NodeShell>
  );
}
