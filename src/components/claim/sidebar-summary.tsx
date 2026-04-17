import { Clock3, FilePlus2, LayoutList, ShieldAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatEstimatedRemainingTime } from "@/lib/formatters";
import type { ClaimProcess, TimelineNode } from "@/lib/schemas/claim";
import { displayAction } from "@/lib/translations";

export function SidebarSummary({
  claim,
  timelineNodes,
}: {
  claim: ClaimProcess;
  timelineNodes: TimelineNode[];
}) {
  const pendingCount = timelineNodes.filter((node) => node.status === "Pending").length;
  const insertedCount = timelineNodes.filter((node) => node.origin === "inserted").length;
  const actionNode = timelineNodes.find((node) => "actionRequired" in node);

  return (
    <aside className="lg:sticky lg:top-6">
      <Card className="rounded-[30px] border-slate-200 bg-white/95 shadow-panel">
        <CardHeader className="gap-3 border-b border-slate-100 pb-5">
          <Badge className="w-fit bg-fuchsia-100 text-primary">Dosya Özeti</Badge>
          <CardTitle className="text-slate-950">Genel görünüm</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 p-6">
          <Metric icon={Clock3} label="Öngörülen kalan süre" value={formatEstimatedRemainingTime(claim.estimatedRemainingTime)} />
          <Metric
            icon={LayoutList}
            label="Bekleyen adımlar"
            value={pendingCount === 1 ? "1 adım" : `${pendingCount} adım`}
          />
          <Metric
            icon={FilePlus2}
            label="Ek kayıtlar"
            value={insertedCount > 0 ? `${insertedCount} kayıt` : "Bulunmamaktadır"}
          />
          <Metric
            icon={ShieldAlert}
            label="İşlem gerektiren konu"
            value={actionNode ? displayAction(actionNode.actionRequired) : "Bulunmamaktadır"}
            tone={actionNode ? "alert" : "default"}
          />
        </CardContent>
      </Card>
    </aside>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  tone = "default",
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  tone?: "default" | "alert";
}) {
  return (
    <div className="rounded-[24px] border border-slate-100 bg-slate-50/80 p-4">
      <div className="flex items-start gap-3">
        <div
          className={
            tone === "alert"
              ? "rounded-2xl bg-rose-100 p-2 text-rose-700"
              : "rounded-2xl bg-fuchsia-100 p-2 text-primary"
          }
        >
          <Icon className="size-4" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</p>
          <p className="mt-2 text-sm font-semibold text-slate-900">{value}</p>
        </div>
      </div>
    </div>
  );
}
