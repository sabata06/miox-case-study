import { ContactList, DetailGrid, DetailItem, NodeShell } from "@/components/nodes/node-shell";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import { displayNullableValue } from "@/lib/formatters";
import type { TimelineNode } from "@/lib/schemas/claim";

export function AppraisalNode({
  node,
}: NodeComponentProps<Extract<TimelineNode, { title: "Appraisal" }>>) {
  return (
    <NodeShell
      node={node}
      eyebrow="Eksper İncelemesi"
      description="Ekspertiz incelemesi tamamlanmış ve rapor dosyaya işlenmiştir."
    >
      <DetailGrid>
        <DetailItem label="Atama tarihi" value={displayNullableValue(node.expertAssignmentDate)} />
        <DetailItem label="Eksper firması" value={node.expertInfo} />
        <DetailItem label="İletişim" value={<ContactList value={node.contact} />} className="sm:col-span-2" />
      </DetailGrid>
    </NodeShell>
  );
}
