import {
  ClaimDashboardSchema,
  RawClaimProcessSchema,
  sanitizeSourceProcessNode,
  type ClaimDashboardData,
} from "@/lib/schemas/claim";
import { mockClaimProcess } from "@/services/mockData";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchClaimProcess(): Promise<ClaimDashboardData> {
  await delay(900);

  const rawClaimResult = RawClaimProcessSchema.safeParse(mockClaimProcess);

  if (!rawClaimResult.success) {
    return {
      title: "Claim Process",
      fileNo: "-",
      estimatedRemainingTime: "Belirlenmedi",
      currentStatus: "Dosya bilgisi alınamadı",
      processDetails: [],
    };
  }

  const sanitizedClaim = {
    title: rawClaimResult.data.title ?? "Claim Process",
    fileNo: rawClaimResult.data.fileNo ?? "-",
    estimatedRemainingTime: rawClaimResult.data.estimatedRemainingTime ?? "Belirlenmedi",
    currentStatus: rawClaimResult.data.currentStatus ?? "Durum bilgisi bekleniyor",
    processDetails: (rawClaimResult.data.processDetails ?? [])
      .map((node, index) => sanitizeSourceProcessNode(node, index))
      .filter((node): node is NonNullable<typeof node> => node !== null),
  };

  const claimResult = ClaimDashboardSchema.safeParse(sanitizedClaim);

  if (!claimResult.success) {
    return {
      title: sanitizedClaim.title,
      fileNo: sanitizedClaim.fileNo,
      estimatedRemainingTime: sanitizedClaim.estimatedRemainingTime,
      currentStatus: sanitizedClaim.currentStatus,
      processDetails: sanitizedClaim.processDetails,
    };
  }

  return claimResult.data;
}
