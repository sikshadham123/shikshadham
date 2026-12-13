import { SITE_INFO } from "./catalog";

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}

export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

export interface CourseSchemaInput {
  readonly name: string;
  readonly description: string;
  readonly price: string;
  readonly duration?: string;
}

export interface SeoPageInput {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly keywords?: string;
  readonly ogImage?: string;
  readonly ogType?: "website" | "article";
  readonly breadcrumbs?: readonly BreadcrumbItem[];
  readonly faqs?: readonly FaqEntry[];
  readonly includeOrganization?: boolean;
  readonly includeJobPosting?: boolean;
  readonly courseSchema?: CourseSchemaInput;
}

export interface SeoHeadOutput {
  readonly canonicalUrl: string;
  readonly title: string;
  readonly description: string;
  readonly keywords: string;
  readonly ogImage: string;
  readonly ogType: "website" | "article";
  readonly jsonLdGraph: readonly Record<string, unknown>[];
}

export function normalizeUrl(path: string): string {
  const cleaned = path.trim();
  if (!cleaned || cleaned === "/") {
    return `${SITE_INFO.domain}/`;
  }
  const withLeading = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
  const withTrailing = withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
  return `${SITE_INFO.domain}${withTrailing}`;
}

export function buildSeoHead(input: SeoPageInput): SeoHeadOutput {
  const canonicalUrl = normalizeUrl(input.path);
  const ogImage = input.ogImage
    ? input.ogImage.startsWith("http")
      ? input.ogImage
      : `${SITE_INFO.domain}${input.ogImage.startsWith("/") ? "" : "/"}${input.ogImage}`
    : `${SITE_INFO.domain}/assets/og_logo.jpg`;

  const graph: Record<string, unknown>[] = [];

  if (input.includeOrganization) {
    graph.push({
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `${SITE_INFO.domain}/#organization`,
      name: `${SITE_INFO.hindiBrand} (${SITE_INFO.brandName})`,
      formerName: "Disha Classes",
      alternateName: [
        "Disha Classes",
        "Disha Classes Bichhiya",
        "Disha Classes Gorakhpur",
        "Shiksha Dham",
        "Shiksha Dham Coaching Gorakhpur",
        "Shiksha Dham Home Tuition Gorakhpur",
      ],
      url: SITE_INFO.domain,
      logo: `${SITE_INFO.domain}/assets/logo.png`,
      image: `${SITE_INFO.domain}/assets/logo.png`,
      telephone: `+91${SITE_INFO.primaryPhone}`,
      email: SITE_INFO.email,
      priceRange: "₹1000 - ₹18000",
      hasMap: SITE_INFO.mapsUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_INFO.address.street,
        addressLocality: SITE_INFO.address.city,
        addressRegion: SITE_INFO.address.state,
        postalCode: SITE_INFO.address.postalCode,
        addressCountry: SITE_INFO.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE_INFO.geo.lat,
        longitude: SITE_INFO.geo.lng,
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: SITE_INFO.ratingValue,
        bestRating: "5",
        worstRating: "1",
        ratingCount: SITE_INFO.ratingCount,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "07:00",
          closes: "19:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "08:00",
          closes: "14:00",
        },
      ],
      creator: {
        "@type": "Organization",
        name: SITE_INFO.creator.name,
        url: SITE_INFO.creator.url,
      },
    });
  }

  if (input.breadcrumbs && input.breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: input.breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: normalizeUrl(crumb.path),
      })),
    });
  }

  if (input.courseSchema) {
    graph.push({
      "@type": "Course",
      name: input.courseSchema.name,
      description: input.courseSchema.description,
      provider: {
        "@id": `${SITE_INFO.domain}/#organization`,
      },
      timeRequired: input.courseSchema.duration ?? "P12M",
      offers: {
        "@type": "Offer",
        price: input.courseSchema.price,
        priceCurrency: "INR",
        category: "CourseFee",
        availability: "https://schema.org/InStock",
      },
    });
  }

  if (input.faqs && input.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: input.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  if (input.includeJobPosting) {
    graph.push({
      "@type": "JobPosting",
      title: "Faculty & Home Tutor (Playway to Class 12th)",
      description:
        "Shiksha Dham (formerly Disha Classes) in Bichhiya, Gorakhpur invites dedicated teachers for offline classroom batches and 1-on-1 home tuition across Gorakhpur.",
      identifier: {
        "@type": "PropertyValue",
        name: SITE_INFO.brandName,
        value: "SD-TEACHER-2026",
      },
      datePosted: "2026-10-01",
      validThrough: "2027-06-30",
      employmentType: ["FULL_TIME", "PART_TIME"],
      hiringOrganization: {
        "@type": "EducationalOrganization",
        name: SITE_INFO.brandName,
        sameAs: SITE_INFO.domain,
      },
      jobLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_INFO.address.street,
          addressLocality: SITE_INFO.address.city,
          addressRegion: SITE_INFO.address.state,
          postalCode: SITE_INFO.address.postalCode,
          addressCountry: SITE_INFO.address.country,
        },
      },
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "INR",
        value: {
          "@type": "QuantitativeValue",
          minValue: 15000,
          maxValue: 45000,
          unitText: "MONTH",
        },
      },
    });
  }

  return {
    canonicalUrl,
    title: input.title,
    description: input.description,
    keywords:
      input.keywords ??
      "Shiksha Dham Gorakhpur, Disha Classes Bichhiya, Best Coaching in Gorakhpur, Home Tuition in Gorakhpur, Class 9 10 Maths Science Coaching Gorakhpur, CUET NDA Coaching Gorakhpur",
    ogImage,
    ogType: input.ogType ?? "website",
    jsonLdGraph: graph,
  };
}
