import { describe, expect, it } from "vitest";

import { getAllWines } from "./mdx";
import { computeWsetRedProgress, getSatLevelIndex } from "./wset-progress";
import type { WineNote } from "@/types/content";

function buildWine(overrides: Partial<WineNote>): WineNote {
  return {
    slug: "sample-wine",
    title: "Sample Wine",
    type: "Red",
    vintage: "NV",
    region: "",
    country: "",
    grape_variety: [],
    sweetness: "Dry",
    body: "Medium",
    flavor_profile: [],
    my_rating: "8.0/10",
    tasting_date: "2026-01-01",
    tags: [],
    content: "",
    ...overrides,
  };
}

describe("getSatLevelIndex", () => {
  it("maps the five WSET scale levels to 1..5", () => {
    expect(getSatLevelIndex("Low")).toBe(1);
    expect(getSatLevelIndex("Medium-")).toBe(2);
    expect(getSatLevelIndex("Medium")).toBe(3);
    expect(getSatLevelIndex("Medium+")).toBe(4);
    expect(getSatLevelIndex("High")).toBe(5);
  });

  it("maps body and finish level vocabularies onto the same scale", () => {
    expect(getSatLevelIndex("Light")).toBe(1);
    expect(getSatLevelIndex("Short")).toBe(1);
    expect(getSatLevelIndex("Full")).toBe(5);
    expect(getSatLevelIndex("Long")).toBe(5);
  });

  it("falls back to a neutral index for unknown values", () => {
    expect(getSatLevelIndex("")).toBe(3);
    expect(getSatLevelIndex("unknown")).toBe(3);
    expect(getSatLevelIndex("  High  ")).toBe(5);
  });

  it("always returns a value inside the 1..5 range", () => {
    const samples = [
      "Low",
      "Medium-",
      "Medium",
      "Medium+",
      "High",
      "Light",
      "Short",
      "Full",
      "Long",
      "",
      "nonsense",
    ];

    for (const sample of samples) {
      const index = getSatLevelIndex(sample);
      expect(index).toBeGreaterThanOrEqual(1);
      expect(index).toBeLessThanOrEqual(5);
    }
  });
});

describe("computeWsetRedProgress", () => {
  it("lights up the Rioja / southern Italy region and appassimento topic for the Appassimento note", async () => {
    const wines = await getAllWines();
    const progress = computeWsetRedProgress(wines);

    expect(progress.unlockedRegionIds["rioja-and-southern-italy"]).toContain(
      "rocca-parelli-appassimento",
    );
    expect(progress.unlockedWinemakingIds["appassimento"]).toContain(
      "rocca-parelli-appassimento",
    );
  });

  it("excludes Guide and White articles from the red wine progress", async () => {
    const wines = await getAllWines();
    const progress = computeWsetRedProgress(wines);

    const redNotes = wines.filter((note) => note.type === "Red");
    expect(progress.totalRedNotes).toBe(redNotes.length);
    expect(progress.totalRedNotes).toBeLessThan(wines.length);

    const guideNotes = wines.filter((note) => note.type === "Guide");
    const whiteNotes = wines.filter((note) => note.type === "White");
    expect(guideNotes.length + whiteNotes.length).toBeGreaterThan(0);

    for (const slug of Object.values(progress.unlockedRegionIds).flat()) {
      expect(guideNotes.some((note) => note.slug === slug)).toBe(false);
      expect(whiteNotes.some((note) => note.slug === slug)).toBe(false);
    }

    for (const slug of Object.values(progress.unlockedWinemakingIds).flat()) {
      expect(guideNotes.some((note) => note.slug === slug)).toBe(false);
      expect(whiteNotes.some((note) => note.slug === slug)).toBe(false);
    }
  });

  it("counts only Red type notes and ignores non-red inputs", () => {
    const progress = computeWsetRedProgress([
      buildWine({ slug: "red-one", region: "Puglia", country: "Italy" }),
      buildWine({
        slug: "guide-one",
        type: "Guide",
        region: "Puglia",
        country: "Italy",
      }),
      buildWine({
        slug: "white-one",
        type: "White",
        region: "Marlborough",
        country: "New Zealand",
      }),
      buildWine({
        slug: "champagne-one",
        type: "Champagne",
        region: "Champagne",
        country: "France",
      }),
    ]);

    expect(progress.totalRedNotes).toBe(1);
    expect(progress.unlockedRegionIds["rioja-and-southern-italy"]).toEqual([
      "red-one",
    ]);
  });

  it("resolves explicit WSET metadata into region and winemaking unlocks", () => {
    const progress = computeWsetRedProgress([
      buildWine({
        slug: "metadata-wine",
        wset: {
          level: "L2",
          region_id: "burgundy-pinot",
          winemaking_ids: ["oak-maturation"],
          exam_keywords: ["Pinot Noir", "Limestone"],
        },
      }),
    ]);

    expect(progress.unlockedRegionIds["burgundy-pinot"]).toEqual([
      "metadata-wine",
    ]);
    expect(progress.unlockedWinemakingIds["oak-maturation"]).toEqual([
      "metadata-wine",
    ]);
    expect(progress.unlockedGrapeSlugs["pinot-noir"]).toEqual(["metadata-wine"]);
  });

  it("only lights up the declared region for the Appassimento note", async () => {
    const wines = await getAllWines();
    const progress = computeWsetRedProgress(wines);

    const unlockedRegions = Object.entries(progress.unlockedRegionIds)
      .filter(([, slugs]) => slugs.includes("rocca-parelli-appassimento"))
      .map(([id]) => id);

    expect(unlockedRegions).toEqual(["rioja-and-southern-italy"]);
    expect(
      progress.unlockedRegionIds["tuscany-and-piedmont"] ?? [],
    ).not.toContain("rocca-parelli-appassimento");
    expect(
      progress.unlockedRegionIds["bordeaux-left-bank"] ?? [],
    ).not.toContain("rocca-parelli-appassimento");
    expect(
      progress.unlockedRegionIds["bordeaux-right-bank"] ?? [],
    ).not.toContain("rocca-parelli-appassimento");
    expect(progress.unlockedRegionIds["burgundy-pinot"] ?? []).not.toContain(
      "rocca-parelli-appassimento",
    );
    expect(progress.unlockedRegionIds["rhone-and-barossa"] ?? []).not.toContain(
      "rocca-parelli-appassimento",
    );
  });

  it("only lights up the declared winemaking topic for the Appassimento note", async () => {
    const wines = await getAllWines();
    const progress = computeWsetRedProgress(wines);

    const unlockedTopics = Object.entries(progress.unlockedWinemakingIds)
      .filter(([, slugs]) => slugs.includes("rocca-parelli-appassimento"))
      .map(([id]) => id);

    expect(unlockedTopics).toEqual(["appassimento"]);
  });

  it("does not unlock Tuscany for a generic Puglia Italian red wine without explicit metadata", () => {
    const progress = computeWsetRedProgress([
      buildWine({
        slug: "generic-puglia",
        region: "Puglia",
        country: "Italy",
        grape_variety: ["Negroamaro", "Aglianico"],
        tags: ["南義紅酒", "日常酒款"],
      }),
    ]);

    // Puglia 屬南義，命中南義產區群是正確行為；
    // 重點是不得因為 country: "Italy" 而誤點亮托斯卡尼或法國產區。
    expect(progress.unlockedRegionIds["tuscany-and-piedmont"]).toBeUndefined();
    expect(progress.unlockedRegionIds["bordeaux-left-bank"]).toBeUndefined();
    expect(progress.unlockedRegionIds["bordeaux-right-bank"]).toBeUndefined();
    expect(progress.unlockedRegionIds["burgundy-pinot"]).toBeUndefined();
    expect(progress.unlockedRegionIds["rhone-and-barossa"]).toBeUndefined();
    expect(progress.unlockedRegionIds["rioja-and-southern-italy"]).toEqual([
      "generic-puglia",
    ]);
  });

  it("returns empty maps when no red wine notes exist", () => {
    const progress = computeWsetRedProgress([]);

    expect(progress.totalRedNotes).toBe(0);
    expect(progress.unlockedGrapeSlugs).toEqual({});
    expect(progress.unlockedRegionIds).toEqual({});
    expect(progress.unlockedWinemakingIds).toEqual({});
  });

  it("unlocks Rioja, Rhône, and winemaking topics for the Costco evergreen wine notes", async () => {
    const wines = await getAllWines();
    const progress = computeWsetRedProgress(wines);

    expect(progress.unlockedRegionIds["rioja-and-southern-italy"]).toContain(
      "baron-de-ley-rioja-reserva",
    );
    expect(progress.unlockedGrapeSlugs["tempranillo"]).toContain(
      "baron-de-ley-rioja-reserva",
    );
    expect(progress.unlockedWinemakingIds["oak-maturation"]).toContain(
      "baron-de-ley-rioja-reserva",
    );
    expect(progress.unlockedWinemakingIds["bottle-ageing-labels"]).toContain(
      "baron-de-ley-rioja-reserva",
    );

    expect(progress.unlockedRegionIds["rhone-and-barossa"]).toContain(
      "kirkland-cotes-du-rhone-villages",
    );
    expect(progress.unlockedWinemakingIds["maceration-tannin"]).toContain(
      "kirkland-cotes-du-rhone-villages",
    );

    expect(progress.unlockedWinemakingIds["oak-maturation"]).toContain(
      "kirkland-mendoza-malbec",
    );
  });
});
