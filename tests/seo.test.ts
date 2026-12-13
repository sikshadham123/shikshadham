import { describe, expect, it } from "vitest";
import { buildSeoHead } from "../src/lib/seo";

describe("SEO Metadata & JSON-LD Builder (src/lib/seo.ts)", () => {
  it("normalizes canonical URLs and builds breadcrumb + FAQ JSON-LD graph", () => {
    const seo = buildSeoHead({
      path: "/best-coaching-in-gorakhpur",
      title: "Best Coaching in Gorakhpur | Shiksha Dham",
      description:
        "Top rated coaching & 1-on-1 home tuition in Gorakhpur led by S. P. Sir.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        {
          name: "Best Coaching in Gorakhpur",
          path: "/best-coaching-in-gorakhpur/",
        },
      ],
      faqs: [
        {
          question: "Which is the best coaching in Gorakhpur?",
          answer:
            "Shiksha Dham (formerly Disha Classes) in Bichhiya offers Class 6–12, CUET/NDA & home tuition.",
        },
      ],
    });

    expect(seo.canonicalUrl).toBe(
      "https://sikshadham.in/best-coaching-in-gorakhpur/"
    );
    expect(seo.ogImage).toBe("https://sikshadham.in/assets/og_logo.jpg");

    const types = seo.jsonLdGraph.map((node) => node["@type"]);
    expect(types).toContain("BreadcrumbList");
    expect(types).toContain("FAQPage");

    const breadcrumbNode = seo.jsonLdGraph.find(
      (n) => n["@type"] === "BreadcrumbList"
    ) as { itemListElement: Array<{ position: number; item: string }> };
    expect(breadcrumbNode.itemListElement[1]?.item).toBe(
      "https://sikshadham.in/best-coaching-in-gorakhpur/"
    );
  });

  it("includes EducationalOrganization with verified rating and geo pin when requested", () => {
    const seo = buildSeoHead({
      path: "/",
      title: "Shiksha Dham Gorakhpur",
      description: "Coaching and Home Tuition in Gorakhpur",
      includeOrganization: true,
    });

    const orgNode = seo.jsonLdGraph.find(
      (n) =>
        Array.isArray(n["@type"]) && n["@type"].includes("EducationalOrganization")
    ) as Record<string, unknown>;

    expect(orgNode).toBeDefined();
    expect(orgNode.telephone).toBe("+919621737794");
    expect(orgNode.email).toBe("sikshadham123@gmail.com");
    expect(orgNode.aggregateRating).toEqual({
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "184",
    });
  });

  it("supports Course and JobPosting structured data nodes", () => {
    const seo = buildSeoHead({
      path: "/careers/",
      title: "Teacher Vacancy in Gorakhpur | Shiksha Dham",
      description: "Apply for faculty and home tutor positions in Gorakhpur.",
      includeJobPosting: true,
      courseSchema: {
        name: "Spoken English",
        description: "3 month batch",
        price: "5999",
        duration: "P3M",
      },
    });

    const types = seo.jsonLdGraph.map((n) => n["@type"]);
    expect(types).toContain("JobPosting");
    expect(types).toContain("Course");
  });
});
