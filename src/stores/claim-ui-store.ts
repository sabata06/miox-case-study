"use client";

import { create } from "zustand";

import {
  InsertNodeFormSchema,
  InsertedTimelineNodeSchema,
  type InsertNodeFormValues,
  type TimelineNode,
} from "@/lib/schemas/claim";

type InsertNodeResult =
  | { success: true }
  | { success: false; error: string };

type ClaimUiState = {
  isInsertDialogOpen: boolean;
  selectedInsertAfterIndex: number | null;
  insertedNodes: Extract<TimelineNode, { origin: "inserted" }>[];
  openInsertDialog: (insertAfterIndex: number) => void;
  closeInsertDialog: () => void;
  addInsertedNode: (values: InsertNodeFormValues) => InsertNodeResult;
};

export const useClaimUiStore = create<ClaimUiState>((set, get) => ({
  isInsertDialogOpen: false,
  selectedInsertAfterIndex: null,
  insertedNodes: [],
  openInsertDialog: (insertAfterIndex) =>
    set({
      isInsertDialogOpen: true,
      selectedInsertAfterIndex: insertAfterIndex,
    }),
  closeInsertDialog: () =>
    set({
      isInsertDialogOpen: false,
      selectedInsertAfterIndex: null,
    }),
  addInsertedNode: (values) => {
    const insertAfterIndex = get().selectedInsertAfterIndex;

    if (insertAfterIndex === null) {
      return {
        success: false,
        error: "Ekleme konumu belirlenemedi.",
      };
    }

    const parsedValuesResult = InsertNodeFormSchema.safeParse(values);

    if (!parsedValuesResult.success) {
      return {
        success: false,
        error: "Eklenen kayıt bilgileri doğrulanamadı.",
      };
    }

    const nextNodeResult = InsertedTimelineNodeSchema.safeParse({
      ...parsedValuesResult.data,
      status: "Added",
      id: crypto.randomUUID(),
      origin: "inserted",
      insertAfterIndex,
      insertedAt: new Date().toISOString(),
    });

    if (!nextNodeResult.success) {
      return {
        success: false,
        error: "Kayıt oluşturulurken bir doğrulama sorunu oluştu.",
      };
    }

    set((state) => ({
      insertedNodes: [...state.insertedNodes, nextNodeResult.data],
      isInsertDialogOpen: false,
      selectedInsertAfterIndex: null,
    }));

    return { success: true };
  },
}));
