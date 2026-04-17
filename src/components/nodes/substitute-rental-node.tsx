import { CarFront } from "lucide-react";

import { DetailGrid, DetailItem, NodeShell } from "@/components/nodes/node-shell";
import type { NodeComponentProps } from "@/components/nodes/node-types";
import { formatDurationValue, formatExtraDuration } from "@/lib/formatters";
import type { TimelineNode } from "@/lib/schemas/claim";

export function SubstituteRentalNode({
  node,
}: NodeComponentProps<Extract<TimelineNode, { title: "Substitute Rental Vehicle" }>>) {
  return (
    <NodeShell
      node={node}
      eyebrow="Mobilite Desteği"
      description="Hasar süreci devam ederken ikame araç hizmeti sağlanmıştır."
    >
      <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
        <CarFront className="size-4 text-primary" />
        İkame araç hizmeti ilave süre olmaksızın planlanmıştır
      </div>
      <DetailGrid>
        <DetailItem label="Süre" value={formatDurationValue(node.vehicleDuration, { zeroLabel: "Tahsis bulunmamaktadır" })} />
        <DetailItem label="Araç modeli" value={node.vehicleModel} />
        <DetailItem label="Ek süre" value={formatExtraDuration(node.extraDuration)} className="sm:col-span-2" />
      </DetailGrid>
    </NodeShell>
  );
}
