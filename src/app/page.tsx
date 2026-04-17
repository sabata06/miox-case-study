"use client";

import { AlertCircle, LoaderCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { AddNodeDialog } from "@/components/claim/add-node-dialog";
import { DashboardHeader } from "@/components/claim/dashboard-header";
import { ProcessTimeline } from "@/components/claim/process-timeline";
import { SidebarSummary } from "@/components/claim/sidebar-summary";
import { Card, CardContent } from "@/components/ui/card";
import { fetchClaimProcess } from "@/services/claim-service";
import { useClaimUiStore } from "@/stores/claim-ui-store";

export default function HomePage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["claim-process"],
    queryFn: fetchClaimProcess,
    staleTime: 60_000,
  });

  const insertedNodes = useClaimUiStore((state) => state.insertedNodes);
  const timelineNodes = data
    ? data.processDetails.flatMap((node, index) => [
        node,
        ...insertedNodes
          .filter((item) => item.insertAfterIndex === index)
          .sort((left, right) => left.insertedAt.localeCompare(right.insertedAt)),
      ])
    : [];

  if (isLoading) {
    return (
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 lg:px-8">
        <div className="panel-surface animate-pulse p-6">
          <div className="h-6 w-48 rounded-full bg-white/20" />
          <div className="mt-4 h-20 rounded-3xl bg-white/10" />
        </div>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <Card key={index} className="rounded-[28px] border-white/10 bg-white/80 shadow-panel">
                <CardContent className="flex min-h-40 items-center justify-center">
                  <LoaderCircle className="size-7 animate-spin text-primary" />
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="hidden rounded-[28px] bg-white/70 p-6 shadow-panel lg:block" />
        </div>
      </main>
    );
  }

  if (isError || !data) {
    return (
      <main className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-4 py-10">
        <Card className="w-full rounded-[32px] border-destructive/20 bg-white shadow-panel">
          <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
            <AlertCircle className="size-10 text-destructive" />
            <div className="space-y-2">
              <h1 className="font-display text-2xl font-semibold text-slate-950">
                Hasar verisi yüklenemedi
              </h1>
              <p className="max-w-lg text-sm text-slate-600">
                Veriler alınırken bir sorun oluştu. Tekrar denemek için sayfayı yenileyin.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 lg:px-8">
      <DashboardHeader claim={data} timelineNodes={timelineNodes} />
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <ProcessTimeline sourceNodes={data.processDetails} insertedNodes={insertedNodes} />
        <SidebarSummary claim={data} timelineNodes={timelineNodes} />
      </section>
      <AddNodeDialog />
    </main>
  );
}
