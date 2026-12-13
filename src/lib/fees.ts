export type CourseFeeId =
  | "playway-to-8"
  | "class-9"
  | "class-10"
  | "class-11-12"
  | "ntse-navodaya-chs-sainik"
  | "cuet-nda-nursing-ca"
  | "spoken-english";

export interface CourseFeeEntry {
  readonly id: CourseFeeId;
  readonly label: string;
  readonly category: "Foundation" | "Board" | "Competitive" | "Skill";
  readonly billingLabel: string;
  readonly monthlyFee?: number;
  readonly quarterlyFee?: number;
  readonly perSubjectFee?: number;
  readonly packageFee?: number;
  readonly highlights: readonly string[];
}

export interface ScholarshipQualification {
  readonly consecutiveCertificates: number;
  readonly monthlyReferrals: number;
}

export interface ScholarshipCalculation {
  readonly baseFee: number;
  readonly discountPercent: number;
  readonly discountAmount: number;
  readonly payableFee: number;
  readonly reason: string;
}

const COURSE_FEES: readonly CourseFeeEntry[] = [
  {
    id: "playway-to-8",
    label: "Playway, Nursery–UKG & Class 1st–8th",
    category: "Foundation",
    billingLabel: "₹1,000 / month",
    monthlyFee: 1000,
    highlights: [
      "Playway, Nursery, LKG, UKG & Junior Wings (1st–5th)",
      "Class 6th to 8th All Subjects (CBSE, ICSE, UP Board)",
      "Activity-based learning + strong Maths & English foundation",
    ],
  },
  {
    id: "class-9",
    label: "Class 9th (Maths & Science Special)",
    category: "Board",
    billingLabel: "₹1,200 / month (₹3,099 quarterly)",
    monthlyFee: 1200,
    quarterlyFee: 3099,
    highlights: [
      "100% focus on Mathematics & Science (Physics, Chemistry, Biology)",
      "Monthly 100-Marks Test Matrix (30 + 30 + 40)",
      "NCERT + Olympiad conceptual depth",
    ],
  },
  {
    id: "class-10",
    label: "Class 10th Board (Maths & Science Special)",
    category: "Board",
    billingLabel: "₹1,500 / month (₹3,999 quarterly)",
    monthlyFee: 1500,
    quarterlyFee: 3999,
    highlights: [
      "Board-pattern full-syllabus tests from September onward",
      "Previous 10 years board paper practice & doubt clinics",
      "50% merit scholarship opportunity on 3 consecutive certificates",
    ],
  },
  {
    id: "class-11-12",
    label: "Class 11th & 12th (Science PCM/PCB & Commerce)",
    category: "Board",
    billingLabel: "₹800 / subject (₹6,699 quarterly)",
    perSubjectFee: 800,
    quarterlyFee: 6699,
    highlights: [
      "Physics, Chemistry, Maths, Biology, Accountancy, Economics & B.St",
      "Board + JEE / NEET / CUET / CA Foundation alignment",
      "Printed & handwritten exam notes included",
    ],
  },
  {
    id: "ntse-navodaya-chs-sainik",
    label: "NTSE, Navodaya, CHS & Sainik School",
    category: "Competitive",
    billingLabel: "₹9,900 (3-Month Complete Batch)",
    packageFee: 9900,
    highlights: [
      "3-month intensive crash course with OMR mock tests",
      "Mental Ability, Mathematics & Language mastery",
      "Targeted selection mentorship",
    ],
  },
  {
    id: "cuet-nda-nursing-ca",
    label: "CUET, NDA, B.Sc. Nursing & CA Foundation",
    category: "Competitive",
    billingLabel: "₹18,000 (Complete Batch)",
    packageFee: 18000,
    highlights: [
      "CUET General Test & Domain subjects",
      "NDA Maths & GAT + B.Sc. Nursing entrance",
      "Weekly speed & accuracy OMR drills",
    ],
  },
  {
    id: "spoken-english",
    label: "Spoken English & Communication Mastery",
    category: "Skill",
    billingLabel: "₹5,999 (3-Month Batch)",
    packageFee: 5999,
    highlights: [
      "Daily fluency drills, grammar & vocabulary building",
      "Public speaking, debate & interview confidence",
      "Small interactive batch size",
    ],
  },
];

export const FEE_POLICIES: readonly string[] = [
  "Monthly fees must be paid before the 10th of every month.",
  "Fees once paid are non-refundable.",
  "Admissions are subject to seat availability in each batch.",
  "Management decisions remain final in all academic & fee matters.",
];

export function getAllCourseFees(): readonly CourseFeeEntry[] {
  return COURSE_FEES;
}

export function getCourseFee(id: CourseFeeId): CourseFeeEntry | undefined {
  return COURSE_FEES.find((entry) => entry.id === id);
}

/** Calculates payable tuition after verifying Shiksha Dham's 50% scholarship/referral rules. */
export function calculateScholarshipPayable(
  baseFee: number,
  qualification: ScholarshipQualification
): ScholarshipCalculation {
  if (!Number.isFinite(baseFee) || baseFee < 0) {
    throw new Error("baseFee must be a non-negative number");
  }

  const hasMeritWaiver = qualification.consecutiveCertificates >= 3;
  const hasReferralWaiver = qualification.monthlyReferrals >= 3;

  if (hasMeritWaiver) {
    const discountAmount = Math.round(baseFee * 0.5);
    return {
      baseFee,
      discountPercent: 50,
      discountAmount,
      payableFee: baseFee - discountAmount,
      reason: "50% Merit Waiver (3 Consecutive Test Certificates)",
    };
  }

  if (hasReferralWaiver) {
    const discountAmount = Math.round(baseFee * 0.5);
    return {
      baseFee,
      discountPercent: 50,
      discountAmount,
      payableFee: baseFee - discountAmount,
      reason: "50% Admission Referral Reward (3+ Monthly Admissions)",
    };
  }

  return {
    baseFee,
    discountPercent: 0,
    discountAmount: 0,
    payableFee: baseFee,
    reason: "Standard fee",
  };
}
