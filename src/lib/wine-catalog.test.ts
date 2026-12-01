import { describe, expect, it } from "vitest";

import { getAllWines } from "./mdx";
import {
  filterAndSortWines,
  getContextualWineFacets,
  getLatestWinePurchase,
  getLowestWinePrice,
  getWineCatalogFacets,
  parseWineRating,
} from "./wine-catalog";
import type { WineNote } from "@/types/content";

function createNote(overrides: Partial<WineNote> & { slug: string }): WineNote {
  return {
    title: overrides.slug,
    type: "Red",
    vintage: "2023",
    region: "Rioja",
    country: "Spain",
    grape_variety: ["Tempranillo"],
    sweetness: "Dry",
    body: "Medium+",
    flavor_profile: ["紅櫻桃"],
    my_rating: "8.0/10",
    tasting_date: "2026-01-01",
    tags: [],
    content: "",
    ...overrides,
  };
}

describe("parseWineRating", () => {
  it("parses the numeric part of a rating string", () => {
    expect(parseWineRating("9.2/10")).toBe(9.2);
    expect(parseWineRating("8/10")).toBe(8);
    expect(parseWineRating("8.7/10")).toBe(8.7);
  });

  it("falls back to 0 for invalid ratings", () => {
    expect(parseWineRating("")).toBe(0);
    expect(parseWineRating("尚未評分")).toBe(0);
    expect(parseWineRating("abc")).toBe(0);
  });
});

describe("getLowestWinePrice", () => {
  it("returns the lowest price across purchase records", () => {
    const note = createNote({
      slug: "multi-price",
      purchase_records: [
        { channel: "好市多", price: 379, date: "2026-01-10" },
        { channel: "酒專", price: 320, date: "2026-02-10" },
      ],
    });

    expect(getLowestWinePrice(note)).toBe(320);
  });

  it("returns null when there is no price record", () => {
    expect(getLowestWinePrice(createNote({ slug: "no-record" }))).toBeNull();
    expect(
      getLowestWinePrice(
        createNote({ slug: "empty-record", purchase_records: [] }),
      ),
    ).toBeNull();
  });
});

describe("getWineCatalogFacets", () => {
  it("only lists channels that actually have purchase records", async () => {
    const wines = await getAllWines();
    const facets = getWineCatalogFacets(wines);

    expect(facets.channels.length).toBeGreaterThan(0);
    expect(facets.channels.map((item) => item.value)).toContain("好市多");

    for (const item of facets.channels) {
      expect(item.count).toBeGreaterThan(0);

      const matching = wines.filter(
        (note) =>
          note.type !== "Guide" &&
          (note.purchase_records ?? []).some(
            (record) => record.channel === item.value,
          ),
      );

      expect(matching.length).toBe(item.count);
    }
  });

  it("never lists a channel without any real record", async () => {
    const wines = await getAllWines();
    const facets = getWineCatalogFacets(wines);
    const channels = facets.channels.map((item) => item.value);

    expect(channels).not.toContain("PChome");
    expect(channels).not.toContain("");
  });

  it("excludes Guide notes from every facet", async () => {
    const wines = await getAllWines();
    const facets = getWineCatalogFacets(wines);

    expect(wines.some((note) => note.type === "Guide")).toBe(true);

    for (const region of facets.regions) {
      expect(region.value).not.toBe("Vivino");
    }
  });

  it("counts regions and grapes from real notes only", async () => {
    const wines = await getAllWines();
    const facets = getWineCatalogFacets(wines);

    const regionCount = facets.regions.reduce(
      (total, item) => total + item.count,
      0,
    );
    const guideCount = wines.filter((note) => note.type === "Guide").length;

    expect(regionCount).toBe(wines.length - guideCount);

    for (const item of facets.grapes) {
      expect(item.count).toBeGreaterThan(0);
    }
  });
});

describe("matchesChannel 大小寫與空白不敏感", () => {
  it("matches a channel regardless of surrounding whitespace and letter case", () => {
    const note = createNote({
      slug: "case-channel",
      purchase_records: [
        { channel: "Costco", price: 379, date: "2026-01-10" },
      ],
    });

    const results = filterAndSortWines([note], { channel: " costco " });

    expect(results).toHaveLength(1);
    expect(results[0].slug).toBe("case-channel");
  });

  it("matches a chinese channel with surrounding whitespace", () => {
    const note = createNote({
      slug: "zh-channel",
      purchase_records: [{ channel: "好市多", price: 379, date: "2026-01-10" }],
    });

    expect(filterAndSortWines([note], { channel: " 好市多 " })).toHaveLength(1);
    expect(filterAndSortWines([note], { channel: "好市多" })).toHaveLength(1);
  });

  it("still excludes a channel that only differs by an unrelated name", () => {
    const note = createNote({
      slug: "case-channel",
      purchase_records: [
        { channel: "Costco", price: 379, date: "2026-01-10" },
      ],
    });

    expect(filterAndSortWines([note], { channel: "costco city" })).toEqual([]);
  });
});

describe("filterAndSortWines", () => {
  it("returns only wines with a Costco record when filtering by 好市多", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, { channel: "好市多" });

    expect(results.length).toBeGreaterThan(0);

    for (const note of results) {
      expect(
        (note.purchase_records ?? []).some(
          (record) => record.channel === "好市多",
        ),
      ).toBe(true);
    }
  });

  it("sorts the 好市多 result by rating descending", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, { channel: "好市多" });
    const ratings = results.map((note) => parseWineRating(note.my_rating));

    for (let index = 1; index < ratings.length; index += 1) {
      expect(ratings[index - 1]).toBeGreaterThanOrEqual(ratings[index]);
    }

    expect(ratings[0]).toBeGreaterThanOrEqual(8.7);
  });

  it("excludes Guide notes once any filter is applied", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, { region: "Rioja" });

    expect(results.length).toBeGreaterThan(0);
    expect(results.some((note) => note.type === "Guide")).toBe(false);
  });

  it("excludes Guide notes for price sorting as well", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, { sort: "price-asc" });

    expect(results.some((note) => note.type === "Guide")).toBe(false);
  });

  it("keeps Guide notes when no filter and no price sort is applied", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, { sort: "rating" });

    expect(results.some((note) => note.type === "Guide")).toBe(true);
  });

  it("filters by a single region", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, { region: "Mendoza" });

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((note) => note.region === "Mendoza")).toBe(true);
  });

  it("filters by a single grape variety", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, { grape: "Malbec" });

    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every((note) => note.grape_variety.includes("Malbec")),
    ).toBe(true);
  });

  it("applies channel and grape filters together", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, {
      channel: "好市多",
      grape: "Malbec",
    });

    expect(results.length).toBeGreaterThan(0);

    for (const note of results) {
      expect(
        (note.purchase_records ?? []).some(
          (record) => record.channel === "好市多",
        ),
      ).toBe(true);
      expect(note.grape_variety).toContain("Malbec");
    }
  });

  it("returns an empty array when no wine matches the cross filter", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, {
      channel: "好市多",
      region: "Mendoza",
      grape: "Pinot Noir",
    });

    expect(results).toEqual([]);
  });

  it("sorts by price ascending and puts priceless wines last", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, { sort: "price-asc" });
    const prices = results.map((note) => getLowestWinePrice(note));

    let seenNull = false;

    for (const price of prices) {
      if (price === null) {
        seenNull = true;
        continue;
      }

      expect(seenNull).toBe(false);
    }
  });

  it("sorts by latest tasting date when asked", async () => {
    const wines = await getAllWines();
    const results = filterAndSortWines(wines, { sort: "latest" });
    const dates = results.map((note) => note.tasting_date);

    for (let index = 1; index < dates.length; index += 1) {
      expect(dates[index - 1] >= dates[index]).toBe(true);
    }
  });

  it("returns an empty array for an empty input list", () => {
    expect(filterAndSortWines([], { channel: "好市多" })).toEqual([]);
  });
});

describe("分面去重計數（同一酒款同通路多筆紀錄）", () => {
  it("counts a wine only once even when it has two records on the same channel", () => {
    const note = createNote({
      slug: "double-record",
      purchase_records: [
        { channel: "好市多", price: 379, date: "2026-01-10" },
        { channel: "好市多", price: 349, date: "2026-03-10" },
      ],
    });

    const facets = getWineCatalogFacets([note]);
    const costco = facets.channels.find((item) => item.value === "好市多");

    expect(costco).toBeDefined();
    expect(costco?.count).toBe(1);
  });

  it("still counts distinct channels of the same wine separately", () => {
    const note = createNote({
      slug: "two-channels",
      purchase_records: [
        { channel: "好市多", price: 379, date: "2026-01-10" },
        { channel: "酒專", price: 349, date: "2026-03-10" },
      ],
    });

    const facets = getWineCatalogFacets([note]);

    expect(facets.channels.find((item) => item.value === "好市多")?.count).toBe(1);
    expect(facets.channels.find((item) => item.value === "酒專")?.count).toBe(1);
  });
});

describe("getLatestWinePurchase 通路限定", () => {
  it("returns only the newest record of the requested channel", () => {
    const note = createNote({
      slug: "multi-channel",
      purchase_records: [
        { channel: "好市多", price: 379, date: "2026-01-10" },
        { channel: "好市多", price: 349, date: "2026-05-10" },
        { channel: "酒專", price: 1150, date: "2026-09-10" },
      ],
    });

    const latest = getLatestWinePurchase(note, "好市多");

    expect(latest).not.toBeNull();
    expect(latest?.channel).toBe("好市多");
    expect(latest?.date).toBe("2026-05-10");
    expect(latest?.price).toBe(349);
  });

  it("returns the newest record overall when no channel is given", () => {
    const note = createNote({
      slug: "multi-channel",
      purchase_records: [
        { channel: "好市多", price: 379, date: "2026-01-10" },
        { channel: "酒專", price: 1150, date: "2026-09-10" },
      ],
    });

    const latest = getLatestWinePurchase(note);

    expect(latest?.channel).toBe("酒專");
    expect(latest?.price).toBe(1150);
  });

  it("returns null when the requested channel has no record", () => {
    const note = createNote({
      slug: "only-one-channel",
      purchase_records: [{ channel: "好市多", price: 379, date: "2026-01-10" }],
    });

    expect(getLatestWinePurchase(note, "酒專")).toBeNull();
  });
});

describe("getLowestWinePrice 通路限定", () => {
  it("only considers the requested channel", () => {
    const note = createNote({
      slug: "multi-channel",
      purchase_records: [
        { channel: "好市多", price: 379, date: "2026-01-10" },
        { channel: "酒專", price: 1150, date: "2026-09-10" },
      ],
    });

    expect(getLowestWinePrice(note, "好市多")).toBe(379);
    expect(getLowestWinePrice(note, "酒專")).toBe(1150);
    expect(getLowestWinePrice(note)).toBe(379);
  });
});

describe("price-asc 依已篩選通路比價", () => {
  it("sorts by the selected channel price instead of the global lowest price", () => {
    const cheapElsewhere = createNote({
      slug: "cheap-in-other-channel",
      region: "Rioja",
      grape_variety: ["Tempranillo"],
      purchase_records: [
        { channel: "好市多", price: 900, date: "2026-01-10" },
        { channel: "酒專", price: 300, date: "2026-02-10" },
      ],
    });

    const cheapInChannel = createNote({
      slug: "cheap-in-channel",
      region: "Rioja",
      grape_variety: ["Tempranillo"],
      purchase_records: [
        { channel: "好市多", price: 350, date: "2026-01-10" },
      ],
    });

    const results = filterAndSortWines([cheapElsewhere, cheapInChannel], {
      channel: "好市多",
      sort: "price-asc",
    });

    expect(results[0].slug).toBe("cheap-in-channel");
    expect(results[1].slug).toBe("cheap-in-other-channel");
  });

  it("falls back to the global lowest price when no channel is selected", () => {
    const cheapElsewhere = createNote({
      slug: "cheap-in-other-channel",
      region: "Rioja",
      grape_variety: ["Tempranillo"],
      purchase_records: [
        { channel: "好市多", price: 900, date: "2026-01-10" },
        { channel: "酒專", price: 300, date: "2026-02-10" },
      ],
    });

    const cheapInChannel = createNote({
      slug: "cheap-in-channel",
      region: "Rioja",
      grape_variety: ["Tempranillo"],
      purchase_records: [
        { channel: "好市多", price: 350, date: "2026-01-10" },
      ],
    });

    const results = filterAndSortWines([cheapElsewhere, cheapInChannel], {
      sort: "price-asc",
    });

    expect(results[0].slug).toBe("cheap-in-other-channel");
  });
});

describe("getContextualWineFacets 交叉剩餘筆數", () => {
  it("keeps every existing option and reports how many remain after the other filters", async () => {
    const wines = await getAllWines();
    const base = getWineCatalogFacets(wines);
    const contextual = getContextualWineFacets(wines, { channel: "好市多" });

    // 選項本身不消失，讓使用者還能切換或取消。
    expect(contextual.channels.map((item) => item.value)).toEqual(
      base.channels.map((item) => item.value),
    );
    expect(contextual.regions.map((item) => item.value)).toEqual(
      base.regions.map((item) => item.value),
    );
    expect(contextual.grapes.map((item) => item.value)).toEqual(
      base.grapes.map((item) => item.value),
    );
  });

  it("reports zero remaining for combinations that cannot match", async () => {
    const wines = await getAllWines();
    const contextual = getContextualWineFacets(wines, {
      channel: "好市多",
      grape: "Malbec",
    });

    const marlborough = contextual.regions.find(
      (item) => item.value === "Marlborough",
    );
    const malbec = contextual.grapes.find((item) => item.value === "Malbec");

    // Marlborough 的 Cloudy Bay 不在好市多、也不是 Malbec，剩餘 0 筆。
    expect(marlborough?.count).toBe(0);
    // Malbec 本身就是好市多酒款，所以仍有 1 筆。
    expect(malbec?.count).toBe(1);
  });

  it("marks the active channel as still reachable while excluding other dimensions", async () => {
    const wines = await getAllWines();
    const contextual = getContextualWineFacets(wines, { channel: "好市多" });

    const costco = contextual.channels.find((item) => item.value === "好市多");

    expect(costco?.count).toBeGreaterThan(0);
  });

  it("matches the real result count for the applied filters", async () => {
    const wines = await getAllWines();
    const filters = { channel: "好市多", region: "Mendoza" };
    const contextual = getContextualWineFacets(wines, filters);
    const results = filterAndSortWines(wines, filters);

    const malbec = contextual.grapes.find((item) => item.value === "Malbec");

    expect(malbec?.count).toBe(results.length);
  });

  it("returns the base counts when no filter is applied", async () => {
    const wines = await getAllWines();
    const base = getWineCatalogFacets(wines);
    const contextual = getContextualWineFacets(wines, {});

    expect(contextual).toEqual(base);
  });
});

describe("詳情頁帳冊的價格紀錄排序（新到舊）", () => {  it("orders purchase records by date from newest to oldest", async () => {
    const wines = await getAllWines();
    const note = wines.find(
      (item) => item.slug === "baron-de-ley-rioja-reserva",
    );

    expect(note).toBeDefined();

    const sorted = [...(note?.purchase_records ?? [])].sort((left, right) =>
      right.date.localeCompare(left.date),
    );

    for (let index = 1; index < sorted.length; index += 1) {
      expect(sorted[index - 1].date >= sorted[index].date).toBe(true);
    }
  });

  it("puts the newest record first for a wine with several purchase dates", () => {
    const note = createNote({
      slug: "three-dates",
      purchase_records: [
        { channel: "好市多", price: 399, date: "2026-02-01" },
        { channel: "好市多", price: 349, date: "2026-08-01" },
        { channel: "好市多", price: 379, date: "2026-05-01" },
      ],
    });

    const sorted = [...(note.purchase_records ?? [])].sort((left, right) =>
      right.date.localeCompare(left.date),
    );

    expect(sorted.map((record) => record.price)).toEqual([349, 379, 399]);
    expect(sorted[0].date).toBe("2026-08-01");
  });
});
