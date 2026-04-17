"use client";

import { LoaderCircle, Sparkles } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { explainInsuranceTerm } from "@/services/ai-service";

const termLabels = {
  policyDeductible: "Poliçe muafiyeti",
  occupationalDeduction: "Mesleki kesinti",
  appreciationDeduction: "Değer artışı kesintisi",
  nonDamageAmount: "Hasar dışı tutar",
} as const;

type ExplainableTerm = keyof typeof termLabels;

export function AiTermExplainer({ term }: { term: ExplainableTerm }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [content, setContent] = useState<string | null>(null);

  const handleTriggerClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    if (isLoading) {
      return;
    }

    if (content) {
      setIsOpen((current) => !current);
      return;
    }

    setIsLoading(true);

    try {
      const explanation = await explainInsuranceTerm(term);
      setContent(explanation);
      setIsOpen(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-9 rounded-full px-3 text-primary hover:bg-fuchsia-50 hover:text-primary"
          onClick={handleTriggerClick}
        >
          {isLoading ? <LoaderCircle className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
          Açıklama
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{termLabels[term]}</p>
        <p className="text-sm leading-6 text-slate-600">
          {content ?? "Açıklama hazırlanıyor."}
        </p>
      </PopoverContent>
    </Popover>
  );
}
