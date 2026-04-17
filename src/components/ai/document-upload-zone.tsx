"use client";

import { LoaderCircle, UploadCloud } from "lucide-react";
import { useId, useState } from "react";

import { toast } from "@/components/ui/toast";
import { displayAction } from "@/lib/translations";
import { validateClaimDocument } from "@/services/ai-service";

export function DocumentUploadZone({ actionLabel }: { actionLabel: string }) {
  const inputId = useId();
  const [isValidating, setIsValidating] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [validationMessage, setValidationMessage] = useState<string | null>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setSelectedFileName(file.name);
    setValidationMessage(null);
    setIsValidating(true);

    try {
      const result = await validateClaimDocument(file);
      setValidationMessage(result.message);

      toast({
        variant: result.isValid ? "success" : "error",
        title: result.isValid ? "Belge incelemeye alındı" : "Belge doğrulanamadı",
        description: result.message,
      });
    } finally {
      setIsValidating(false);
      event.target.value = "";
    }
  };

  return (
    <div className="rounded-[24px] border border-dashed border-primary/30 bg-fuchsia-50/70 p-4">
      <div className="flex flex-col gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-950">{displayAction(actionLabel)}</p>
          <p className="mt-1 text-sm text-slate-500">
            Talep edilen destekleyici belgeyi yükleyiniz. Belge yüklendikten sonra inceleme süreci başlatılacaktır.
          </p>
        </div>
        <label
          htmlFor={inputId}
          className="touch-target flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[22px] border border-white bg-white px-4 py-5 text-center shadow-sm transition hover:border-primary/40 hover:bg-primary/5"
        >
          {isValidating ? (
            <>
              <LoaderCircle className="size-5 animate-spin text-primary" />
              <span className="text-sm font-medium text-slate-700">Belge kontrol ediliyor...</span>
            </>
          ) : (
            <>
              <UploadCloud className="size-5 text-primary" />
              <span className="text-sm font-medium text-slate-700">Belge yükle</span>
            </>
          )}
        </label>
        <input id={inputId} type="file" className="sr-only" onChange={handleFileChange} />
        {selectedFileName ? <p className="text-xs font-medium text-slate-600">Yüklenen dosya: {selectedFileName}</p> : null}
        {validationMessage ? <p className="rounded-2xl bg-white px-3 py-2 text-sm text-slate-600">{validationMessage}</p> : null}
      </div>
    </div>
  );
}
