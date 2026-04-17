import { ContactList, DetailGrid, DetailItem, NodeShell } from "@/components/nodes/node-shell";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import { displayNullableValue } from "@/lib/formatters";
import { displayValue } from "@/lib/translations";

export function ClaimNotificationNode({
  node,
}: NodeComponentProps<Extract<import("@/lib/schemas/claim").TimelineNode, { title: "Claim Notification" }>>) {
  return (
    <NodeShell
      node={node}
      eyebrow="İlk Hasar Kaydı"
      description="Hasar bildirimi alınmış ve dosyaya kaydedilmiştir."
    >
      <DetailGrid>
        <DetailItem label="Bildirim zamanı" value={displayNullableValue(node.dateTime)} />
        <DetailItem label="Bildirim tipi" value={displayValue(node.reportType)} />
        <DetailItem label="Hasar nedeni" value={displayValue(node.reasonForDamage)} />
        <DetailItem label="Bildiren taraf" value={node.reportingParty} />
        <DetailItem label="İletişim" value={<ContactList value={node.contact} />} className="sm:col-span-2" />
      </DetailGrid>
    </NodeShell>
  );
}
