import { AiTermExplainer } from "@/components/ai/ai-term-explainer";
import { DocumentUploadZone } from "@/components/ai/document-upload-zone";
import { DetailItem, NodeShell } from "@/components/nodes/node-shell";
import { formatMonetaryAmount } from "@/lib/formatters";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import type { TimelineNode } from "@/lib/schemas/claim";

export function DeductionReasonNode({
  node,
}: NodeComponentProps<Extract<TimelineNode, { title: "Deduction Reason" }>>) {
  const deductionItems = [
    {
      label: "Mesleki kesinti",
      value: formatMonetaryAmount(node.occupationalDeduction, { zeroLabel: "Uygulanmamaktadır" }),
      term: "occupationalDeduction" as const,
    },
    {
      label: "Değer artışı kesintisi",
      value: formatMonetaryAmount(node.appreciationDeduction, { zeroLabel: "Uygulanmamaktadır" }),
      term: "appreciationDeduction" as const,
    },
    {
      label: "Poliçe muafiyeti",
      value: formatMonetaryAmount(node.policyDeductible, { zeroLabel: "Uygulanmamaktadır" }),
      term: "policyDeductible" as const,
    },
    {
      label: "Hasar dışı tutar",
      value: formatMonetaryAmount(node.nonDamageAmount, { zeroLabel: "Bulunmamaktadır" }),
      term: "nonDamageAmount" as const,
    },
  ];

  return (
    <NodeShell
      node={node}
      eyebrow="Aksiyon Gerekli"
      description="Meslek belgesi incelenene kadar ödeme süreci beklemede tutulmaktadır."
    >
      <DocumentUploadZone actionLabel={node.actionRequired} />

      <div className="grid gap-3">
        {deductionItems.map((item) => (
          <ExplainableDetail key={item.term} label={item.label} value={item.value} term={item.term} />
        ))}
      </div>
    </NodeShell>
  );
}

function ExplainableDetail({
  label,
  value,
  term,
}: {
  label: string;
  value: string;
  term: "occupationalDeduction" | "appreciationDeduction" | "policyDeductible" | "nonDamageAmount";
}) {
  return (
    <DetailItem
      label={label}
      value={
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <span>{value}</span>
          <AiTermExplainer term={term} />
        </div>
      }
    />
  );
}
