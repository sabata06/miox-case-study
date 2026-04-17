import { CalendarClock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getNodeTone, getStatusClassName, splitContactValues, toTelHref } from "@/lib/formatters";
import { displayProcessTitle, displayStatus } from "@/lib/translations";
import { cn } from "@/lib/utils";
import type { TimelineNode } from "@/lib/schemas/claim";

export function NodeShell({
  node,
  eyebrow,
  title,
  description,
  children,
}: {
  node: TimelineNode;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className={cn("overflow-hidden border shadow-panel", getNodeTone(node))}>
      <CardHeader className="gap-4 border-b border-slate-100/80 bg-white/80 pb-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1">
            {eyebrow ? <CardDescription className="text-[11px] uppercase tracking-[0.18em] text-primary">{eyebrow}</CardDescription> : null}
            <CardTitle className="text-xl text-slate-950">{title ?? displayProcessTitle(node.title)}</CardTitle>
            {description ? <CardDescription>{description}</CardDescription> : null}
          </div>
          <Badge className={cn("w-fit", getStatusClassName(node.status))}>{displayStatus(node.status)}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 p-6">
        {children}
        {"insertedAt" in node ? (
          <div className="flex items-center gap-2 rounded-2xl bg-fuchsia-50 px-3 py-2 text-xs font-medium text-fuchsia-700">
            <CalendarClock className="size-3.5" />
            Sürece sonradan eklenen kayıt
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function DetailGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-3 sm:grid-cols-2">{children}</div>;
}

export function DetailItem({
  label,
  value,
  className,
}: {
  label: string;
  value: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-slate-100 bg-slate-50/80 p-4", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <div className="mt-2 text-sm font-medium text-slate-900">{value}</div>
    </div>
  );
}

export function ContactList({ value }: { value: string }) {
  const contacts = splitContactValues(value);

  if (contacts.length === 0) {
    return <span>Belirtilmemiş</span>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {contacts.map((contact) => (
        <a
          key={contact}
          href={toTelHref(contact)}
          className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-primary/30 hover:text-primary"
        >
          {contact}
        </a>
      ))}
    </div>
  );
}
