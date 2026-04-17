import { z } from "zod";

const sourceNodeMetaSchema = z.object({
  id: z.string(),
  origin: z.literal("source"),
});

const insertedNodeMetaSchema = z.object({
  id: z.string(),
  origin: z.literal("inserted"),
  insertAfterIndex: z.number().int().min(0),
  insertedAt: z.string(),
});

const statusSchema = z.enum(["Completed", "Report Completed", "In Progress", "Pending", "Added"]);

const cleanString = (value: unknown) => {
  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();

  return trimmed.length > 0 ? trimmed : value;
};

const sanitizeDateInput = (value: unknown) => {
  if (typeof value !== "string") {
    return value ?? null;
  }

  const trimmed = value.trim();

  if (trimmed === "" || trimmed.toLowerCase() === "dd/mm/yyyy 00:00") {
    return null;
  }

  return trimmed;
};

const requiredTextSchema = z.preprocess(cleanString, z.string().min(1));
const nullableDateSchema = z.preprocess(sanitizeDateInput, z.string().nullable());

const towingServiceSchema = z.object({
  title: z.literal("Towing Service"),
  status: z.literal("Completed"),
  pickupLocation: requiredTextSchema,
  towingDate: nullableDateSchema,
});

const claimNotificationSchema = z.object({
  title: z.literal("Claim Notification"),
  status: z.literal("Completed"),
  dateTime: nullableDateSchema,
  reportType: requiredTextSchema,
  reasonForDamage: requiredTextSchema,
  reportingParty: requiredTextSchema,
  contact: requiredTextSchema,
});

const appraisalSchema = z.object({
  title: z.literal("Appraisal"),
  status: z.literal("Report Completed"),
  expertAssignmentDate: nullableDateSchema,
  expertInfo: requiredTextSchema,
  contact: requiredTextSchema,
});

const substituteRentalVehicleSchema = z.object({
  title: z.literal("Substitute Rental Vehicle"),
  status: z.literal("Completed"),
  vehicleDuration: requiredTextSchema,
  vehicleModel: requiredTextSchema,
  extraDuration: requiredTextSchema,
});

const fileReviewSchema = z.object({
  title: z.literal("File Review"),
  status: z.literal("In Progress"),
  reviewReferralDate: nullableDateSchema,
  reviewCompletionDate: nullableDateSchema,
});

const deductionReasonSchema = z.object({
  title: z.literal("Deduction Reason"),
  status: z.literal("Pending"),
  actionRequired: requiredTextSchema,
  occupationalDeduction: requiredTextSchema,
  appreciationDeduction: requiredTextSchema,
  policyDeductible: requiredTextSchema,
  nonDamageAmount: requiredTextSchema,
});

const paymentInformationSchema = z.object({
  title: z.literal("Payment Information"),
  status: z.literal("Pending"),
  paidTo: requiredTextSchema,
  iban: requiredTextSchema,
  paymentAmount: requiredTextSchema,
  note: requiredTextSchema,
});

const closedSchema = z.object({
  title: z.literal("Closed"),
  status: z.literal("Pending"),
  completionDate: nullableDateSchema,
});

const informationNoteSchema = z.object({
  title: z.literal("Information Note"),
  status: z.literal("Added"),
  note: z.string().min(4),
  author: z.string().min(2),
});

const additionalAttachmentSchema = z.object({
  title: z.literal("Additional Attachment"),
  status: z.literal("Added"),
  fileName: z.string().min(2),
  attachmentType: z.string().min(2),
  note: z.string().min(4),
});

const unknownSourceNodeSchema = z.object({
  title: z.literal("Unknown"),
  status: z.literal("Pending"),
  rawTitle: z.string().nullable(),
  rawStatus: z.string().nullable(),
});

export const BaseProcessNodeSchema = z.discriminatedUnion("title", [
  towingServiceSchema,
  claimNotificationSchema,
  appraisalSchema,
  substituteRentalVehicleSchema,
  fileReviewSchema,
  deductionReasonSchema,
  paymentInformationSchema,
  closedSchema,
]);

export const InsertedProcessNodeSchema = z.discriminatedUnion("title", [
  informationNoteSchema,
  additionalAttachmentSchema,
]);

export const SourceTimelineNodeSchema = z.discriminatedUnion("title", [
  towingServiceSchema.extend(sourceNodeMetaSchema.shape),
  claimNotificationSchema.extend(sourceNodeMetaSchema.shape),
  appraisalSchema.extend(sourceNodeMetaSchema.shape),
  substituteRentalVehicleSchema.extend(sourceNodeMetaSchema.shape),
  fileReviewSchema.extend(sourceNodeMetaSchema.shape),
  deductionReasonSchema.extend(sourceNodeMetaSchema.shape),
  paymentInformationSchema.extend(sourceNodeMetaSchema.shape),
  closedSchema.extend(sourceNodeMetaSchema.shape),
  unknownSourceNodeSchema.extend(sourceNodeMetaSchema.shape),
]);

export const InsertedTimelineNodeSchema = z.discriminatedUnion("title", [
  informationNoteSchema.extend(insertedNodeMetaSchema.shape),
  additionalAttachmentSchema.extend(insertedNodeMetaSchema.shape),
]);

export const TimelineNodeSchema = z.discriminatedUnion("title", [
  ...SourceTimelineNodeSchema.options,
  ...InsertedTimelineNodeSchema.options,
]);

export const ClaimDashboardSchema = z.object({
  title: z.string(),
  fileNo: z.string(),
  estimatedRemainingTime: z.string(),
  currentStatus: z.string(),
  processDetails: z.array(SourceTimelineNodeSchema),
});

export const RawClaimProcessSchema = z.object({
  title: z.string().optional(),
  fileNo: z.string().optional(),
  estimatedRemainingTime: z.string().optional(),
  currentStatus: z.string().optional(),
  processDetails: z.array(z.unknown()).optional(),
});

const knownProcessTitles = new Set<BaseProcessNode["title"]>([
  "Towing Service",
  "Claim Notification",
  "Appraisal",
  "Substitute Rental Vehicle",
  "File Review",
  "Deduction Reason",
  "Payment Information",
  "Closed",
]);

function isKnownProcessTitle(title: string): title is BaseProcessNode["title"] {
  return knownProcessTitles.has(title as BaseProcessNode["title"]);
}

function normalizeKnownNode(node: BaseProcessNode): BaseProcessNode {
  if (node.title === "File Review") {
    return {
      ...node,
      reviewCompletionDate: null,
    };
  }

  return node;
}

export function sanitizeSourceProcessNode(input: unknown, index: number): SourceTimelineNode | null {
  const rawNodeResult = z.record(z.string(), z.unknown()).safeParse(input);

  if (!rawNodeResult.success || Object.keys(rawNodeResult.data).length === 0) {
    return null;
  }

  const rawNode = rawNodeResult.data;
  const rawTitle = typeof rawNode.title === "string" ? rawNode.title : null;

  if (!rawTitle) {
    return null;
  }

  if (!isKnownProcessTitle(rawTitle)) {
    const unknownNodeResult = SourceTimelineNodeSchema.safeParse({
      title: "Unknown",
      status: "Pending",
      rawTitle,
      rawStatus: typeof rawNode.status === "string" ? rawNode.status : null,
      id: `source-${index + 1}`,
      origin: "source",
    });

    return unknownNodeResult.success ? unknownNodeResult.data : null;
  }

  const knownNodeResult = BaseProcessNodeSchema.safeParse(rawNode);

  if (!knownNodeResult.success) {
    return null;
  }

  const normalizedNode = normalizeKnownNode(knownNodeResult.data);
  const sourceNodeResult = SourceTimelineNodeSchema.safeParse({
    ...normalizedNode,
    id: `source-${index + 1}`,
    origin: "source",
  });

  return sourceNodeResult.success ? sourceNodeResult.data : null;
}

export const InsertNodeFormSchema = z.discriminatedUnion("title", [
  z.object({
    title: z.literal("Information Note"),
    note: z.string().min(4, "Lütfen anlamlı bir not girin."),
    author: z.string().min(2, "Yazar adı zorunludur."),
  }),
  z.object({
    title: z.literal("Additional Attachment"),
    fileName: z.string().min(2, "Belge adı zorunludur."),
    attachmentType: z.string().min(2, "Belge türü zorunludur."),
    note: z.string().min(4, "Belge için kısa bir açıklama ekleyin."),
  }),
]);

export type ClaimProcess = z.infer<typeof ClaimDashboardSchema>;
export type BaseProcessNode = z.infer<typeof BaseProcessNodeSchema>;
export type InsertedProcessNode = z.infer<typeof InsertedProcessNodeSchema>;
export type TimelineNode = z.infer<typeof TimelineNodeSchema>;
export type SourceTimelineNode = Extract<TimelineNode, { origin: "source" }>;
export type InsertedTimelineNode = Extract<TimelineNode, { origin: "inserted" }>;
export type ProcessTitle = TimelineNode["title"];
export type InsertNodeFormValues = z.infer<typeof InsertNodeFormSchema>;
export type ClaimDashboardData = z.infer<typeof ClaimDashboardSchema>;
