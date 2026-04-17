"use client";

import { CheckCircle2, CircleAlert, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useToastStore } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);
  const removeToast = useToastStore((state) => state.removeToast);

  return (
    <div className="pointer-events-none fixed bottom-4 left-0 right-0 z-[100] flex flex-col items-center gap-3 px-4">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-[24px] border p-4 shadow-panel",
            toast.variant === "success"
              ? "border-emerald-200 bg-white"
              : "border-rose-200 bg-white",
          )}
        >
          <div
            className={cn(
              "mt-0.5 rounded-full p-1",
              toast.variant === "success" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700",
            )}
          >
            {toast.variant === "success" ? <CheckCircle2 className="size-4" /> : <CircleAlert className="size-4" />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-950">{toast.title}</p>
            {toast.description ? <p className="mt-1 text-sm text-slate-500">{toast.description}</p> : null}
          </div>
          <Button
            className="pointer-events-auto size-8 rounded-full p-0"
            variant="ghost"
            size="icon"
            onClick={() => removeToast(toast.id)}
          >
            <X className="size-4" />
            <span className="sr-only">Bildirimi kapat</span>
          </Button>
        </div>
      ))}
    </div>
  );
}
