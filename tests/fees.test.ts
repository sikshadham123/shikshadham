import { describe, expect, it } from "vitest";
import {
  calculateScholarshipPayable,
  getAllCourseFees,
  getCourseFee,
} from "../src/lib/fees";

describe("Fee & Scholarship Module (src/lib/fees.ts)", () => {
  it("returns exact published fees for all 7 official programs", () => {
    expect(getCourseFee("playway-to-8")?.monthlyFee).toBe(1000);
    expect(getCourseFee("class-9")?.monthlyFee).toBe(1200);
    expect(getCourseFee("class-9")?.quarterlyFee).toBe(3099);
    expect(getCourseFee("class-10")?.monthlyFee).toBe(1500);
    expect(getCourseFee("class-10")?.quarterlyFee).toBe(3999);
    expect(getCourseFee("class-11-12")?.perSubjectFee).toBe(800);
    expect(getCourseFee("class-11-12")?.quarterlyFee).toBe(6699);
    expect(getCourseFee("ntse-navodaya-chs-sainik")?.packageFee).toBe(9900);
    expect(getCourseFee("cuet-nda-nursing-ca")?.packageFee).toBe(18000);
    expect(getCourseFee("spoken-english")?.packageFee).toBe(5999);
    expect(getAllCourseFees()).toHaveLength(7);
  });

  it("applies 50% waiver when 3 consecutive certificates or 3 referrals qualify, capped at 50%", () => {
    expect(
      calculateScholarshipPayable(1500, {
        consecutiveCertificates: 2,
        monthlyReferrals: 0,
      })
    ).toEqual({
      baseFee: 1500,
      discountPercent: 0,
      discountAmount: 0,
      payableFee: 1500,
      reason: "Standard fee",
    });

    expect(
      calculateScholarshipPayable(1500, {
        consecutiveCertificates: 3,
        monthlyReferrals: 0,
      })
    ).toEqual({
      baseFee: 1500,
      discountPercent: 50,
      discountAmount: 750,
      payableFee: 750,
      reason: "50% Merit Waiver (3 Consecutive Test Certificates)",
    });

    expect(
      calculateScholarshipPayable(1200, {
        consecutiveCertificates: 3,
        monthlyReferrals: 3,
      })
    ).toEqual({
      baseFee: 1200,
      discountPercent: 50,
      discountAmount: 600,
      payableFee: 600,
      reason: "50% Merit Waiver (3 Consecutive Test Certificates)",
    });

    expect(
      calculateScholarshipPayable(1000, {
        consecutiveCertificates: 0,
        monthlyReferrals: 3,
      })
    ).toEqual({
      baseFee: 1000,
      discountPercent: 50,
      discountAmount: 500,
      payableFee: 500,
      reason: "50% Admission Referral Reward (3+ Monthly Admissions)",
    });
  });

  it("throws a clear error on negative base fees", () => {
    expect(() =>
      calculateScholarshipPayable(-100, {
        consecutiveCertificates: 0,
        monthlyReferrals: 0,
      })
    ).toThrow(/baseFee/i);
  });
});
