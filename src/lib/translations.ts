import type { ProcessTitle, TimelineNode } from "@/lib/schemas/claim";

const titleLabels: Record<ProcessTitle, string> = {
  "Towing Service": "Çekici Hizmeti",
  "Claim Notification": "Hasar Bildirimi",
  Appraisal: "Ekspertiz",
  "Substitute Rental Vehicle": "İkame Araç",
  "File Review": "Dosya İncelemesi",
  "Deduction Reason": "Kesinti Nedeni",
  "Payment Information": "Ödeme Bilgisi",
  Closed: "Kapatıldı",
  "Information Note": "Bilgilendirme Notu",
  "Additional Attachment": "Ek Belge",
  Unknown: "İşlem Kaydı",
};

const statusLabels: Record<TimelineNode["status"], string> = {
  Completed: "Tamamlandı",
  "Report Completed": "Rapor Tamamlandı",
  "In Progress": "Devam Ediyor",
  Pending: "Beklemede",
  Added: "Eklendi",
};

const actionLabels: Record<string, string> = {
  "Upload Occupational Certificate": "Meslek belgesinin yüklenmesi",
};

const genericValueLabels: Record<string, string> = {
  "Agreed Minutes": "Anlaşmalı Tutanak",
  Collision: "Çarpışma",
  "Payment Refunded": "Ödeme iade edildi",
  None: "Yok",
};

const currentStatusLabels: Record<string, string> = {
  "File Review Process Continues": "Dosya inceleme süreci devam etmektedir",
};

export function displayProcessTitle(title: ProcessTitle) {
  return titleLabels[title];
}

export function displayStatus(status: TimelineNode["status"]) {
  return statusLabels[status];
}

export function displayAction(value: string) {
  return actionLabels[value] ?? value;
}

export function displayCurrentStatus(value: string) {
  return currentStatusLabels[value] ?? value;
}

export function translateDuration(value: string) {
  return value
    .replace(/\bDays\b/g, "Gün")
    .replace(/\bdays\b/g, "gün")
    .replace(/\bDay\b/g, "Gün")
    .replace(/\bday\b/g, "gün");
}

export function displayValue(value: string) {
  return genericValueLabels[value] ?? translateDuration(value);
}
