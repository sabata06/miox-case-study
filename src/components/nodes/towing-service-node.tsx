import { Truck } from "lucide-react";

import { DetailGrid, DetailItem, NodeShell } from "@/components/nodes/node-shell";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import { displayNullableValue } from "@/lib/formatters";
import type { TimelineNode } from "@/lib/schemas/claim";

export function TowingServiceNode({
  node,
}: NodeComponentProps<Extract<TimelineNode, { title: "Towing Service" }>>) {
  return (
    <NodeShell
      node={node}
      eyebrow="Yol Yardımı"
      description="Çekici hizmetine ilişkin ilk operasyonel adım tamamlanmıştır."
    >
      <div className="flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white">
        <Truck className="size-4 text-fuchsia-300" />
        Araç olay yerinden teslim alınmıştır
      </div>
      <DetailGrid>
        <DetailItem label="Alım konumu" value={node.pickupLocation} />
        <DetailItem label="Çekici tarihi" value={displayNullableValue(node.towingDate)} />
      </DetailGrid>
    </NodeShell>
  );
}
