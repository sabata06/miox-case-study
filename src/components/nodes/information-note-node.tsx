import { formatInsertedAt } from "@/lib/formatters";
import type { TimelineNode } from "@/lib/schemas/claim";
import { DetailItem, NodeShell } from "@/components/nodes/node-shell";
import type { NodeComponentProps } from "@/components/nodes/node-types";

export function InformationNoteNode({
  node,
}: NodeComponentProps<Extract<TimelineNode, { title: "Information Note" }>>) {
  return (
    <NodeShell
      node={node}
      eyebrow="Eklenen Bilgi"
      description="Bu kayıt süreç dosyasına sonradan eklenmiştir."
    >
      <DetailItem label="Yazan kişi" value={node.author} />
      <DetailItem label="Not" value={node.note} />
      <DetailItem label="Eklenme zamanı" value={formatInsertedAt(node.insertedAt)} />
    </NodeShell>
  );
}
