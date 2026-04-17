"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { InsertNodeFormSchema } from "@/lib/schemas/claim";
import { cn } from "@/lib/utils";
import { useClaimUiStore } from "@/stores/claim-ui-store";

type InsertKind = "Information Note" | "Additional Attachment";

type FormState = {
  title: InsertKind;
  author: string;
  note: string;
  fileName: string;
  attachmentType: string;
};

const defaultState: FormState = {
  title: "Information Note",
  author: "",
  note: "",
  fileName: "",
  attachmentType: "",
};

export function AddNodeDialog() {
  const isOpen = useClaimUiStore((state) => state.isInsertDialogOpen);
  const close = useClaimUiStore((state) => state.closeInsertDialog);
  const addInsertedNode = useClaimUiStore((state) => state.addInsertedNode);
  const [selectedType, setSelectedType] = useState<InsertKind>("Information Note");
  const [values, setValues] = useState<FormState>(defaultState);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setValues(defaultState);
      setSelectedType("Information Note");
      setError(null);
    }
  }, [isOpen]);

  const submit = () => {
    setError(null);

    const payload =
      selectedType === "Information Note"
        ? {
            title: "Information Note" as const,
            note: values.note,
            author: values.author,
          }
        : {
            title: "Additional Attachment" as const,
            fileName: values.fileName,
            attachmentType: values.attachmentType,
            note: values.note,
          };

    const result = InsertNodeFormSchema.safeParse(payload);

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Lütfen form alanlarını kontrol edin.");
      return;
    }

    const insertResult = addInsertedNode(result.data);

    if (!insertResult.success) {
      setError(insertResult.error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (!open ? close() : null)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Sürece kayıt ekle</DialogTitle>
          <DialogDescription>
            Hasar süreci adımları arasına bilgilendirme notu veya ek belge kaydı ekleyiniz.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            {(["Information Note", "Additional Attachment"] as const).map((type) => (
              <button
                key={type}
                type="button"
                className={cn(
                  "touch-target rounded-[24px] border p-4 text-left transition",
                  selectedType === type
                    ? "border-primary bg-fuchsia-50 text-primary"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300",
                )}
                onClick={() => {
                  setSelectedType(type);
                  setValues((current) => ({ ...current, title: type }));
                  setError(null);
                }}
              >
                <p className="font-semibold">{type === "Information Note" ? "Bilgilendirme Notu" : "Ek Belge"}</p>
                <p className="mt-1 text-sm opacity-80">
                  {type === "Information Note"
                    ? "Bilgilendirme, açıklama veya süreç notu eklemek için kullanılır."
                    : "Destekleyici evrak veya ilave belge kaydı eklemek için kullanılır."}
                </p>
              </button>
            ))}
          </div>

          {selectedType === "Information Note" ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="author">Yazan kişi</Label>
                <Input
                  id="author"
                  value={values.author}
                  onChange={(event) => setValues((current) => ({ ...current, author: event.target.value }))}
                  placeholder="Hasar danışmanı"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="note">Bilgilendirme notu</Label>
                <Textarea
                  id="note"
                  value={values.note}
                  onChange={(event) => setValues((current) => ({ ...current, note: event.target.value }))}
                  placeholder="Kısa bir açıklama veya süreç notu giriniz."
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fileName">Belge adı</Label>
                <Input
                  id="fileName"
                  value={values.fileName}
                  onChange={(event) => setValues((current) => ({ ...current, fileName: event.target.value }))}
                  placeholder="isyeri-belgesi.pdf"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="attachmentType">Belge türü</Label>
                <Input
                  id="attachmentType"
                  value={values.attachmentType}
                  onChange={(event) => setValues((current) => ({ ...current, attachmentType: event.target.value }))}
                  placeholder="Meslek belgesi"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="attachmentNote">Belge notu</Label>
                <Textarea
                  id="attachmentNote"
                  value={values.note}
                  onChange={(event) => setValues((current) => ({ ...current, note: event.target.value }))}
                  placeholder="Belgenin eklenme gerekçesini belirtiniz."
                />
              </div>
            </div>
          )}

          {error ? <p className="rounded-2xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p> : null}
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={close}>
            İptal
          </Button>
          <Button type="button" onClick={submit}>
            Kaydı ekle
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
