import { Paperclip } from "lucide-react";

import { formatInsertedAt } from "@/lib/formatters";
import { DetailGrid, DetailItem, NodeShell } from "@/components/nodes/node-shell";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import type { TimelineNode } from "@/lib/schemas/claim";

export function AdditionalAttachmentNode({
  node,
}: NodeComponentProps<Extract<TimelineNode, { title: "Additional Attachment" }>>) {
  return (
    <NodeShell
      node={node}
      eyebrow="Eklenen Belge"
      description="Bu destekleyici belge süreç dosyasına sonradan eklenmiştir."
    >
      <div className="flex items-center gap-2 rounded-2xl bg-fuchsia-50 px-4 py-3 text-sm font-medium text-primary">
        <Paperclip className="size-4" />
        Belge dosyaya eklenmiştir
      </div>
      <DetailGrid>
        <DetailItem label="Dosya adı" value={node.fileName} />
        <DetailItem label="Tür" value={node.attachmentType} />
        <DetailItem label="Not" value={node.note} className="sm:col-span-2" />
        <DetailItem label="Eklenme zamanı" value={formatInsertedAt(node.insertedAt)} className="sm:col-span-2" />
      </DetailGrid>
    </NodeShell>
  );
}
