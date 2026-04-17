import { DetailItem, NodeShell } from "@/components/nodes/node-shell";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import type { TimelineNode } from "@/lib/schemas/claim";

export function UnknownNode({
  node,
}: NodeComponentProps<Extract<TimelineNode, { title: "Unknown" }>>) {
  return (
    <NodeShell
      node={node}
      eyebrow="İşlem Kaydı"
      description="Bu kayıt mevcut bilgiler çerçevesinde görüntülenmektedir."
      title="İşlem Kaydı"
    >
      <DetailItem label="İşlem başlığı" value={node.rawTitle ?? "Belirtilmemiş"} className="border-slate-200 bg-slate-100/80" />
    </NodeShell>
  );
}
