import { describe, expect, it } from "vitest";
import {
  buildTeacherWhatsAppUrl,
  normalizeIndianPhone,
  submitLead,
} from "../src/lib/leads";

describe("Leads & WhatsApp Module (src/lib/leads.ts)", () => {
  it("normalizes valid Indian mobile numbers and rejects invalid ones", () => {
    expect(normalizeIndianPhone("9621737794")).toBe("9621737794");
    expect(normalizeIndianPhone("+91 96217-37794")).toBe("9621737794");
    expect(normalizeIndianPhone("09621737794")).toBe("9621737794");
    expect(normalizeIndianPhone("12345")).toBeNull();
  });

  it("saves lead locally, posts through transport adapter, and stays resilient offline", async () => {
    const saved: Array<Record<string, unknown>> = [];
    const posted: Array<Record<string, string>> = [];

    const result = await submitLead(
      {
        studentName: "Aarav Verma",
        parentName: "Rakesh Verma",
        phone: "+91 9876543210",
        studentClass: "Class 10th (Maths & Science)",
        locality: "Mohaddipur",
        formSource: "Hero Demo Modal",
      },
      {
        saveLocal: (entry) => saved.push(entry),
        postForm: async (_url, payload) => {
          posted.push(payload);
        },
      }
    );

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.normalizedPhone).toBe("9876543210");
      expect(result.whatsappUrl).toContain("https://wa.me/919621737794?text=");
      expect(result.whatsappUrl).toContain("Aarav%20Verma");
    }
    expect(saved).toHaveLength(1);
    expect(posted).toHaveLength(1);
    expect(posted[0]?.phone).toBe("9876543210");

    // Offline transport failure should still succeed locally and return WhatsApp fallback
    const offlineResult = await submitLead(
      {
        studentName: "Priya Singh",
        phone: "9123456789",
        studentClass: "CUET / NDA",
        formSource: "Course Page",
      },
      {
        saveLocal: (entry) => saved.push(entry),
        postForm: async () => {
          throw new Error("Network offline");
        },
      }
    );

    expect(offlineResult.ok).toBe(true);
    expect(saved).toHaveLength(2);
  });

  it("rejects missing student name or invalid mobile number", async () => {
    const res = await submitLead({
      studentName: " ",
      phone: "999",
      studentClass: "Class 9th",
      formSource: "Modal",
    });

    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error).toMatch(/valid 10-digit/i);
    }
  });

  it("builds a complete pre-filled WhatsApp application URL for teachers", () => {
    const url = buildTeacherWhatsAppUrl({
      name: "Ankit Mishra",
      phone: "9876501234",
      qualification: "M.Sc. Physics, B.Ed",
      subject: "Physics",
      level: "Class 11th & 12th",
      experience: "5 Years",
      mode: "Coaching + Home Tuition",
      locality: "Bichhiya, Mohaddipur",
      bio: "CBSE specialist",
    });

    expect(url.startsWith("https://wa.me/919621737794?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Ankit Mishra");
    expect(decodeURIComponent(url)).toContain("M.Sc. Physics, B.Ed");
    expect(decodeURIComponent(url)).toContain("Bichhiya, Mohaddipur");
  });
});
