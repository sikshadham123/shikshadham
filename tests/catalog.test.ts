import { describe, expect, it } from "vitest";
import {
  getCourses,
  getFaculty,
  getLocalityClusterBySlug,
  getLocalityClusters,
  searchLocalities,
} from "../src/lib/catalog";

describe("Catalog Registry (src/lib/catalog.ts)", () => {
  it("contains all 11 real Shiksha Dham faculty members with S. P. Sir as Director", () => {
    const faculty = getFaculty();
    expect(faculty).toHaveLength(11);
    expect(faculty[0]?.name).toBe("S. P. Sir");
    expect(faculty[0]?.role).toContain("Director");
    expect(faculty.every((m) => Boolean(m.image))).toBe(true);
    expect(faculty.map((m) => m.name)).toEqual([
      "S. P. Sir",
      "Arvind Sir",
      "Harimohan Sir",
      "Brijnandan Sir",
      "Shashank Sir",
      "Arjun Sir",
      "Rishi Sir",
      "Anjali Ma'am",
      "Gaurav Sir",
      "Sunil Sir",
      "Samriddhi Ma'am",
    ]);
  });

  it("exposes all 6 course pillar pages with unique canonical slugs", () => {
    const courses = getCourses();
    expect(courses).toHaveLength(6);
    const slugs = courses.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(6);
    expect(slugs).toContain("/class-9-10-maths-science-coaching-gorakhpur/");
    expect(slugs).toContain("/spoken-english-coaching-gorakhpur/");
  });

  it("exposes 7 hyper-local Gorakhpur clusters and supports case-insensitive search", () => {
    const clusters = getLocalityClusters();
    expect(clusters).toHaveLength(7);
    expect(getLocalityClusterBySlug("/coaching-in-bichhiya-gorakhpur/")?.zone).toBe(
      "East Gorakhpur (HQ)"
    );

    const mohaddipurMatches = searchLocalities("mohaddipur");
    expect(mohaddipurMatches).toHaveLength(1);
    expect(mohaddipurMatches[0]?.slug).toBe(
      "/home-tuition-mohaddipur-gorakhpur/"
    );

    expect(searchLocalities("   ")).toHaveLength(7);
  });
});
