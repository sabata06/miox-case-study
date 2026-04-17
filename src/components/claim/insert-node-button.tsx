"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useClaimUiStore } from "@/stores/claim-ui-store";

export function InsertNodeButton({ insertAfterIndex }: { insertAfterIndex: number }) {
  const openInsertDialog = useClaimUiStore((state) => state.openInsertDialog);

  return (
    <div className="relative flex items-center justify-center py-2">
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-slate-200" />
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="relative rounded-full border-dashed bg-white px-4"
        onClick={() => openInsertDialog(insertAfterIndex)}
      >
        <Plus className="size-4" />
        Adım ekle
      </Button>
    </div>
  );
}
