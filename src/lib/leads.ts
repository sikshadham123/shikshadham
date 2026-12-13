import { SITE_INFO } from "./catalog";

export const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbxSesO_2_xucviYBJI1ed4znJY8UTes5OD3DQayJ5VnY0JYCiQ9Qnjvp1dudM_laad2/exec";

export interface LeadInput {
  readonly studentName: string;
  readonly parentName?: string;
  readonly phone: string;
  readonly studentClass: string;
  readonly subjects?: string;
  readonly locality?: string;
  readonly message?: string;
  readonly formSource: string;
}

export interface TeacherApplicationInput {
  readonly name: string;
  readonly phone: string;
  readonly qualification: string;
  readonly subject: string;
  readonly level: string;
  readonly experience: string;
  readonly mode: string;
  readonly locality: string;
  readonly bio?: string;
}

export interface LeadAdapters {
  readonly saveLocal?: (entry: Record<string, unknown>) => void;
  readonly postForm?: (
    url: string,
    payload: Record<string, string>
  ) => Promise<void>;
}

export type LeadSubmissionResult =
  | {
      readonly ok: true;
      readonly normalizedPhone: string;
      readonly whatsappUrl: string;
    }
  | {
      readonly ok: false;
      readonly error: string;
    };

export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return digits;
  }
  if (digits.length === 11 && digits.startsWith("0") && /^[6-9]/.test(digits.slice(1))) {
    return digits.slice(1);
  }
  if (digits.length === 12 && digits.startsWith("91") && /^[6-9]/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  return null;
}

function defaultSaveLocal(entry: Record<string, unknown>): void {
  if (typeof window === "undefined" || !("localStorage" in window)) return;
  try {
    const existing = JSON.parse(
      window.localStorage.getItem("shiksha_dham_leads") || "[]"
    ) as Array<Record<string, unknown>>;
    existing.push(entry);
    window.localStorage.setItem("shiksha_dham_leads", JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

async function defaultPostForm(
  url: string,
  payload: Record<string, string>
): Promise<void> {
  if (typeof fetch === "undefined") return;
  const params = new URLSearchParams(payload);
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
    mode: "no-cors",
  });
}

export function buildStudentWhatsAppUrl(input: LeadInput): string {
  const lines = [
    "Namaste S. P. Sir (Shiksha Dham Gorakhpur),",
    `I would like to book a Free Demo / Counseling session.`,
    `Student: ${input.studentName.trim()}`,
    input.parentName?.trim() ? `Parent: ${input.parentName.trim()}` : "",
    `Phone: ${input.phone.trim()}`,
    `Class/Program: ${input.studentClass.trim()}`,
    input.locality?.trim() ? `Gorakhpur Area: ${input.locality.trim()}` : "",
    input.subjects?.trim() ? `Subjects: ${input.subjects.trim()}` : "",
    input.message?.trim() ? `Note: ${input.message.trim()}` : "",
  ].filter(Boolean);

  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function buildTeacherWhatsAppUrl(
  teacher: TeacherApplicationInput
): string {
  const lines = [
    `*Namaste S.P. Sir (Shiksha Dham Gorakhpur)*,`,
    `I am applying for a Faculty / Home Tutor position.`,
    ``,
    `Name: ${teacher.name.trim()}`,
    `Phone: ${teacher.phone.trim()}`,
    `Qualification: ${teacher.qualification.trim()}`,
    `Subject: ${teacher.subject.trim()}`,
    `Level: ${teacher.level.trim()}`,
    `Experience: ${teacher.experience.trim()}`,
    `Preferred Mode: ${teacher.mode.trim()}`,
    `Gorakhpur Area: ${teacher.locality.trim()}`,
    teacher.bio?.trim() ? `About: ${teacher.bio.trim()}` : "",
  ].filter((line) => line !== "");

  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export async function submitLead(
  input: LeadInput,
  adapters: LeadAdapters = {}
): Promise<LeadSubmissionResult> {
  const cleanName = input.studentName.trim();
  const normalizedPhone = normalizeIndianPhone(input.phone);

  if (!cleanName || !normalizedPhone) {
    return {
      ok: false,
      error: "Please enter a student name and a valid 10-digit Indian mobile number.",
    };
  }

  const normalizedInput: LeadInput = {
    ...input,
    studentName: cleanName,
    phone: normalizedPhone,
  };

  const payload: Record<string, string> = {
    formSource: normalizedInput.formSource,
    studentName: normalizedInput.studentName,
    parentName: normalizedInput.parentName?.trim() || "",
    phone: normalizedPhone,
    studentClass: normalizedInput.studentClass,
    subjects: normalizedInput.subjects?.trim() || "",
    locality: normalizedInput.locality?.trim() || "",
    message: normalizedInput.message?.trim() || "",
  };

  const saveLocal = adapters.saveLocal ?? defaultSaveLocal;
  const postForm = adapters.postForm ?? defaultPostForm;

  saveLocal({
    ...payload,
    timestamp: new Date().toISOString(),
  });

  try {
    await postForm(GOOGLE_SHEET_URL, payload);
  } catch {
    // Keep lead submission resilient when offline; WhatsApp CTA remains available
  }

  return {
    ok: true,
    normalizedPhone,
    whatsappUrl: buildStudentWhatsAppUrl(normalizedInput),
  };
}
