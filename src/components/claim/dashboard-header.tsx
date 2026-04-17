import { ShieldCheck, Sparkles, TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatEstimatedRemainingTime } from "@/lib/formatters";
import type { ClaimProcess, TimelineNode } from "@/lib/schemas/claim";
import { displayAction, displayCurrentStatus } from "@/lib/translations";

export function DashboardHeader({
  claim,
  timelineNodes,
}: {
  claim: ClaimProcess;
  timelineNodes: TimelineNode[];
}) {
  const actionNode = timelineNodes.find(
    (node) => "actionRequired" in node && node.status === "Pending",
  );

  return (
    <section className="panel-surface overflow-hidden border border-white/10 px-5 py-6 text-white shadow-panel md:px-8 md:py-8">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="bg-white/15 text-white">Hasar Dosyası Takibi</Badge>
            <Badge className="bg-emerald-400/15 text-emerald-100">
              <ShieldCheck className="mr-1 size-3.5" />
              <span>Güncel durum bilgisi</span>
            </Badge>
          </div>
          <div className="space-y-3">
            <h1 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Dosya No {claim.fileNo}
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-slate-200 md:text-base">
              Dosyanıza ilişkin güncel durum, bekleyen işlemler ve öngörülen tamamlanma süresi aşağıda özetlenmiştir.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <SummaryTile label="Dosya durumu" value={displayCurrentStatus(claim.currentStatus)} />
            <SummaryTile label="Öngörülen kalan süre" value={formatEstimatedRemainingTime(claim.estimatedRemainingTime)} />
            <SummaryTile label="Bekleyen işlem" value={actionNode ? "Belge yüklenmesi beklenmektedir" : "İlave işlem bulunmamaktadır"} />
          </div>
        </div>

        <Card className="border-white/10 bg-white/95 text-slate-950 shadow-panel">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-fuchsia-100 p-3 text-primary">
                {actionNode ? <TriangleAlert className="size-5" /> : <Sparkles className="size-5" />}
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">İşlem uyarısı</p>
                <p className="font-display text-lg font-semibold text-slate-950">
                  {actionNode ? displayAction(actionNode.actionRequired) : "Hâlihazırda bekleyen bir işlem bulunmamaktadır."}
                </p>
                <p className="text-sm leading-6 text-slate-600">
                  {actionNode
                    ? "Sürecin ilerleyebilmesi için meslek belgesinin sisteme yüklenmesi gerekmektedir. İlgili belge aşağıdaki adım üzerinden iletilebilir."
                    : "Dosya mevcut akışında işlem görmektedir. Bu aşamada ek belge yüklenmesi veya onay verilmesi beklenmemektedir."}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function SummaryTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/8 p-4 backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">{label}</p>
      <p className="mt-2 text-base font-semibold text-white">{value}</p>
    </div>
  );
}
