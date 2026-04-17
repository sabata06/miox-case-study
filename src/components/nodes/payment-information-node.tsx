import { DetailGrid, DetailItem, NodeShell } from "@/components/nodes/node-shell";
import { formatMonetaryAmount } from "@/lib/formatters";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import type { TimelineNode } from "@/lib/schemas/claim";
import { displayValue } from "@/lib/translations";

export function PaymentInformationNode({
  node,
}: NodeComponentProps<Extract<TimelineNode, { title: "Payment Information" }>>) {
  return (
    <NodeShell
      node={node}
      eyebrow="Ödeme"
      description="Ödeme bilgileri hazırlanmış olup üst süreç tamamlanıncaya kadar işlem beklemede tutulmaktadır."
    >
      <DetailGrid>
        <DetailItem label="Ödenecek kişi" value={node.paidTo} />
        <DetailItem label="Tutar" value={formatMonetaryAmount(node.paymentAmount, { zeroLabel: "Ödeme tutarı bulunmamaktadır" })} />
        <DetailItem label="IBAN" value={node.iban} className="sm:col-span-2" />
        <DetailItem label="Ödeme notu" value={displayValue(node.note)} className="sm:col-span-2" />
      </DetailGrid>
    </NodeShell>
  );
}
