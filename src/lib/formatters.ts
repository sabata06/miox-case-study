import type { TimelineNode } from "@/lib/schemas/claim";

export const statusStyles: Record<string, string> = {
  Completed: "bg-emerald-100 text-emerald-700",
  "Report Completed": "bg-emerald-100 text-emerald-700",
  "In Progress": "bg-amber-100 text-amber-700",
  Pending: "bg-slate-100 text-slate-600",
  Added: "bg-fuchsia-100 text-fuchsia-700",
};

export function getStatusClassName(status: string) {
  return statusStyles[status] ?? "bg-slate-100 text-slate-700";
}

export function getNodeTone(node: TimelineNode) {
  if ("actionRequired" in node) {
    return "border-rose-200 bg-rose-50/80";
  }

  if (node.status === "In Progress") {
    return "border-amber-200 bg-amber-50/80";
  }

  if (node.status === "Added") {
    return "border-fuchsia-200 bg-fuchsia-50/80";
  }

  return "border-slate-200 bg-white";
}

export function formatInsertedAt(value: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function displayNullableValue(
  value: string | null | undefined,
  fallback = "Bekleniyor",
) {
  return value ?? fallback;
}

function translateDurationTokens(value: string) {
  return value
    .replace(/\bDays\b/g, "Gün")
    .replace(/\bdays\b/g, "gün")
    .replace(/\bDay\b/g, "Gün")
    .replace(/\bday\b/g, "gün");
}

function parseNumericValue(value: string) {
  const normalized = value
    .trim()
    .replace(/TL|₺/gi, "")
    .replace(/\./g, "")
    .replace(",", ".")
    .replace(/\s+/g, "");

  if (!normalized) {
    return null;
  }

  const amount = Number(normalized);
  return Number.isFinite(amount) ? amount : null;
}

export function formatDurationValue(value: string, options?: { zeroLabel?: string }) {
  const numericValue = parseNumericValue(value);

  if (numericValue === 0) {
    return options?.zeroLabel ?? "Bulunmamaktadır";
  }

  return translateDurationTokens(value);
}

export function formatExtraDuration(value: string) {
  return formatDurationValue(value, {
    zeroLabel: "İlave süre bulunmamaktadır",
  });
}

export function formatEstimatedRemainingTime(value: string) {
  return formatDurationValue(value, {
    zeroLabel: "Süre öngörüsü paylaşılmamıştır",
  });
}

export function formatMonetaryAmount(value: string, options?: { zeroLabel?: string }) {
  const numericValue = parseNumericValue(value);

  if (numericValue === 0) {
    return options?.zeroLabel ?? "Bulunmamaktadır";
  }

  const compactValue = value.trim().replace(/\s+/g, " ");

  if (compactValue.includes("₺")) {
    return compactValue.replace(/\s*₺\s*/g, "₺");
  }

  return compactValue.replace(/\s*TL$/i, " TL");
}

export function splitContactValues(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function toTelHref(value: string) {
  const digits = value.replace(/[^\d+]/g, "");
  return `tel:${digits}`;
}
