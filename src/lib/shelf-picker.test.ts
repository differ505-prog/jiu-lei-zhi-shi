import { describe, expect, it } from "vitest";

import { getAllWines } from "./mdx";
import {
  resolveShelfRecommendation,
  type ShelfPickerInput,
} from "./shelf-picker";
import {
  shelfBudgetOptions,
  shelfOccasionOptions,
  shelfPalateOptions,
  shelfPickerProfiles,
} from "@/data/shelf-picker";
import { grapeVarieties } from "@/data/grape-varieties";
import type { ShelfBudgetId, ShelfOccasionId, ShelfPalateId } from "@/types/content";

describe("resolveShelfRecommendation", () => {
  it("returns a distinct primary and backup for all 36 input combinations", () => {
    for (const occasion of shelfOccasionOptions) {
      for (const budget of shelfBudgetOptions) {
        for (const palate of shelfPalateOptions) {
          const input: ShelfPickerInput = {
            occasion: occasion.id,
            budget: budget.id,
            palate: palate.id,
          };
          const result = resolveShelfRecommendation(input);

          expect(result.primary.rank).toBe("首選");
          expect(result.backup.rank).toBe("備案");
          expect(result.primary.id).not.toBe(result.backup.id);
          expect(result.primary.labelKeywords.length).toBeGreaterThan(0);
          expect(result.backup.labelKeywords.length).toBeGreaterThan(0);
          expect(result.budgetRule.budgetId).toBe(budget.id);
        }
      }
    }
  });

  it("covers exactly 4 x 3 x 3 = 36 combinations", () => {
    const combinations: ShelfPickerInput[] = [];

    for (const occasion of shelfOccasionOptions) {
      for (const budget of shelfBudgetOptions) {
        for (const palate of shelfPalateOptions) {
          combinations.push({
            occasion: occasion.id,
            budget: budget.id,
            palate: palate.id,
          });
        }
      }
    }

    expect(combinations).toHaveLength(36);
    expect(new Set(combinations.map((item) => JSON.stringify(item))).size).toBe(
      36,
    );
  });

  it("never recommends a high-tier wine for the daily budget", () => {
    for (const occasion of shelfOccasionOptions) {
      for (const palate of shelfPalateOptions) {
        const result = resolveShelfRecommendation({
          occasion: occasion.id,
          budget: "px-mart-daily",
          palate: palate.id,
        });

        expect(result.primary.budgets).toContain("px-mart-daily");
        expect(result.backup.budgets).toContain("px-mart-daily");
        expect(result.primary.budgets).not.toContain("costco-business");
        expect(result.backup.budgets).not.toContain("costco-business");
      }
    }
  });

  it("keeps every budget tier reachable for each occasion and palate", () => {
    const budgets: ShelfBudgetId[] = [
      "px-mart-daily",
      "hypermarket-dinner",
      "costco-business",
    ];
    const occasions: ShelfOccasionId[] = [
      "steak-bbq",
      "chinese-banquet",
      "cheese-solo",
      "crowd-pleaser",
    ];
    const palates: ShelfPalateId[] = [
      "soft-fruity",
      "bold-structured",
      "crisp-food-friendly",
    ];

    for (const budget of budgets) {
      for (const occasion of occasions) {
        for (const palate of palates) {
          const result = resolveShelfRecommendation({
            occasion,
            budget,
            palate,
          });

          expect(result.primary.budgets).toContain(budget);
          expect(result.backup.budgets).toContain(budget);
        }
      }
    }
  });

  it("only references grape slugs that exist in the grape variety dataset", () => {
    const validSlugs = new Set(grapeVarieties.map((grape) => grape.slug));

    for (const profile of shelfPickerProfiles) {
      if (!profile.grapeSlug) {
        continue;
      }
      expect(validSlugs.has(profile.grapeSlug)).toBe(true);
    }
  });

  it("matches the Appassimento note for a Chinese banquet on the daily budget", async () => {
    const wines = await getAllWines();
    const result = resolveShelfRecommendation(
      {
        occasion: "chinese-banquet",
        budget: "px-mart-daily",
        palate: "soft-fruity",
      },
      wines,
    );

    expect(result.matchedNoteSlugs).toContain("rocca-parelli-appassimento");
  });

  it("never includes Guide or White notes in the matched slugs", async () => {
    const wines = await getAllWines();
    const nonRedSlugs = wines
      .filter((note) => note.type !== "Red")
      .map((note) => note.slug);

    expect(nonRedSlugs.length).toBeGreaterThan(0);

    for (const occasion of shelfOccasionOptions) {
      for (const budget of shelfBudgetOptions) {
        for (const palate of shelfPalateOptions) {
          const result = resolveShelfRecommendation(
            {
              occasion: occasion.id,
              budget: budget.id,
              palate: palate.id,
            },
            wines,
          );

          for (const slug of result.matchedNoteSlugs) {
            expect(nonRedSlugs).not.toContain(slug);
          }
        }
      }
    }
  });

  it("does not let a WSET region cluster id unlock the wrong region", async () => {
    // 這支酒的 wset.region_id 是 "rioja-and-southern-italy"（南義普利亞屬於
    // "南義與里奧哈" 產區群）。若拿複合產區群代號去比對單一產區關鍵字，
    // 就會因為代號中含有 "rioja" 而讓 Puglia 酒被誤判為 Rioja 酒款。
    const wines = await getAllWines();
    const puglia = wines.find(
      (note) => note.slug === "rocca-parelli-appassimento",
    );

    expect(puglia).toBeDefined();
    expect(puglia?.wset?.region_id).toBe("rioja-and-southern-italy");

    const riojaResult = resolveShelfRecommendation(
      {
        occasion: "cheese-solo",
        budget: "costco-business",
        palate: "soft-fruity",
      },
      wines,
    );

    // 這組輸入的首選與備案都是 Rioja 系原型，兩者皆不該把 Puglia 筆記拉進來。
    expect(riojaResult.primary.id).toBe("rioja-tempranillo");
    expect(riojaResult.matchedNoteSlugs).not.toContain(
      "rocca-parelli-appassimento",
    );
  });

  it("still matches the Puglia note for its own shelf profile", async () => {
    const wines = await getAllWines();
    const result = resolveShelfRecommendation(
      {
        occasion: "chinese-banquet",
        budget: "px-mart-daily",
        palate: "soft-fruity",
      },
      wines,
    );

    expect(result.primary.id).toBe("puglia-appassimento");
    expect(result.matchedNoteSlugs).toContain("rocca-parelli-appassimento");
  });

  it("does not link the Puglia note to a Chianti Classico recommendation", async () => {
    // 這組輸入的首選與備案都是托斯卡尼／紐西蘭體系的原型。
    // 南義 Puglia 微甜紅酒與托斯卡尼 Chianti 雖然同屬義大利，
    // 但產區、品種與風格完全不同，絕不可因為「國家相同」而誤連筆記。
    const wines = await getAllWines();
    const result = resolveShelfRecommendation(
      {
        occasion: "cheese-solo",
        budget: "hypermarket-dinner",
        palate: "crisp-food-friendly",
      },
      wines,
    );

    expect(result.primary.id).toBe("chianti-classico-sangiovese");
    expect(result.matchedNoteSlugs).not.toContain(
      "rocca-parelli-appassimento",
    );
  });

  it("never recommends Barolo as the crowd-pleaser safe pick", () => {
    // Barolo 高酸高單寧、年輕時緊澀生硬，不適合作為「怕澀聚餐安全牌」。
    for (const budget of shelfBudgetOptions) {
      for (const palate of shelfPalateOptions) {
        const result = resolveShelfRecommendation({
          occasion: "crowd-pleaser",
          budget: budget.id,
          palate: palate.id,
        });

        expect(result.primary.id).not.toBe("nebbiolo-barolo");
        expect(result.backup.id).not.toBe("nebbiolo-barolo");
      }
    }
  });

  it("returns an empty matched list when no wines are supplied", () => {
    const result = resolveShelfRecommendation({
      occasion: "chinese-banquet",
      budget: "px-mart-daily",
      palate: "soft-fruity",
    });

    expect(result.matchedNoteSlugs).toEqual([]);
  });

  it("exposes the budget rule that matches the selected budget", () => {
    const result = resolveShelfRecommendation({
      occasion: "steak-bbq",
      budget: "costco-business",
      palate: "bold-structured",
    });

    expect(result.budgetRule.budgetId).toBe("costco-business");
    expect(result.budgetRule.avoidList.length).toBeGreaterThan(0);
    expect(result.budgetRule.vivinoThreshold).toBeTruthy();
    expect(result.budgetRule.shelfTip).toBeTruthy();
  });

  it("keeps a stable ranking for identical inputs", () => {
    const input: ShelfPickerInput = {
      occasion: "steak-bbq",
      budget: "hypermarket-dinner",
      palate: "bold-structured",
    };

    const first = resolveShelfRecommendation(input);
    const second = resolveShelfRecommendation(input);

    expect(first.primary.id).toBe(second.primary.id);
    expect(first.backup.id).toBe(second.backup.id);
  });
});
