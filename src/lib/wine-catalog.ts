import type { WineNote } from "@/types/content";

/**
 * 葡萄酒窖多維篩選／排序引擎。
 *
 * 設計原則：
 * 1. 純函式，不依賴 React，可在 Server Component 與單元測試中直接呼叫。
 * 2. 分面（facet）只從「實際存在的資料」動態彙整，絕不產生無資料的死選項。
 * 3. 一旦套用任何篩選條件或價格排序，就自動排除 `type === "Guide"` 的閱讀型筆記，
 *    因為指南文章沒有產區、品種與價格紀錄，混在結果裡只會造成誤導。
 */

/** 排序模式。 */
export type WineSortKey = "rating" | "price-asc" | "latest";

/** 篩選條件。三個維度皆可留空，空字串視為未篩選。 */
export interface WineCatalogFilters {
  channel?: string;
  region?: string;
  grape?: string;
  sort?: WineSortKey;
}

/** 單一分面項目：值與該值對應的酒款筆數。 */
export interface WineFacetItem {
  value: string;
  count: number;
}

/** 分面集合。 */
export interface WineCatalogFacets {
  channels: WineFacetItem[];
  regions: WineFacetItem[];
  grapes: WineFacetItem[];
}

/** 可供 UI 顯示的排序選項。 */
export const WINE_SORT_OPTIONS: Array<{
  value: WineSortKey;
  label: string;
}> = [
  { value: "rating", label: "高評分優先" },
  { value: "price-asc", label: "價格低到高" },
  { value: "latest", label: "最新紀錄" },
];

const RATING_PATTERN = /(\d+(?:\.\d+)?)/;

/**
 * 解析評分字串。
 *
 * `"9.2/10"` → `9.2`、`"8/10"` → `8`、無效值 → `0`。
 */
export function parseWineRating(rating: string): number {
  if (typeof rating !== "string") {
    return 0;
  }

  const matched = rating.match(RATING_PATTERN);

  if (!matched) {
    return 0;
  }

  const parsed = Number.parseFloat(matched[1]);

  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * 取出血緣資料中最低的入手價。
 *
 * 傳入 `channel` 時只看該通路的紀錄，讓「已篩選通路」的價格排序不會
 * 混用其他通路的價位而誤導比價結果。
 * 沒有任何價格紀錄時回傳 `null`，讓 UI 可以優雅省略而不是顯示 `NT$0`。
 */
export function getLowestWinePrice(
  note: WineNote,
  channel?: string,
): number | null {
  const records = filterRecordsByChannel(note, channel);

  if (records.length === 0) {
    return null;
  }

  const prices = records
    .map((record) => record.price)
    .filter((price) => Number.isFinite(price) && price > 0);

  if (prices.length === 0) {
    return null;
  }

  return Math.min(...prices);
}

/**
 * 取出血緣資料中最新一筆價格紀錄（依紀錄日期排序，同日以新增順序取最後一筆）。
 *
 * 傳入 `channel` 時只在該通路的紀錄中取最新一筆。
 */
export function getLatestWinePurchase(
  note: WineNote,
  channel?: string,
) {
  const records = filterRecordsByChannel(note, channel);

  if (records.length === 0) {
    return null;
  }

  return (
    [...records].sort((left, right) => left.date.localeCompare(right.date))[records.length - 1] ?? null
  );
}

/**
 * 依選填通路篩出價格紀錄；未指定通路時回傳全部紀錄。
 */
function filterRecordsByChannel(note: WineNote, channel?: string) {
  const records = note.purchase_records ?? [];

  if (!channel) {
    return records;
  }

  const target = channel.trim().toLowerCase();

  return records.filter(
    (record) => record.channel.trim().toLowerCase() === target,
  );
}

/**
 * 判斷某支酒是否屬於指南型文章（不參與價格與產區篩選）。
 */
function isGuideNote(note: WineNote): boolean {
  return note.type === "Guide";
}

/**
 * 判斷某支酒是否包含指定的通路紀錄。
 */
function matchesChannel(note: WineNote, channel: string): boolean {
  const target = channel.trim().toLowerCase();
  return (note.purchase_records ?? []).some(
    (record) => record.channel.trim().toLowerCase() === target,
  );
}

/**
 * 判斷某支酒的產區是否符合條件（大小寫與空白不敏感）。
 */
function matchesRegion(note: WineNote, region: string): boolean {
  return note.region.trim().toLowerCase() === region.trim().toLowerCase();
}

/**
 * 判斷某支酒是否使用了指定的葡萄品種（大小寫與空白不敏感）。
 */
function matchesGrape(note: WineNote, grape: string): boolean {
  const target = grape.trim().toLowerCase();

  return note.grape_variety.some(
    (variety) => variety.trim().toLowerCase() === target,
  );
}

function countFacet(
  wines: WineNote[],
  pick: (note: WineNote) => string[],
): WineFacetItem[] {
  const counter = new Map<string, number>();

  for (const note of wines) {
    if (isGuideNote(note)) {
      continue;
    }

    // 同一支酒在同一個通路可能有多筆不同日期的紀錄，分面計數以「酒款數」為準，
    // 因此先以 per-note Set 去重，避免一支酒被算成兩款。
    const seen = new Set<string>();

    for (const rawValue of pick(note)) {
      const value = rawValue.trim();

      if (!value || seen.has(value)) {
        continue;
      }

      seen.add(value);
      counter.set(value, (counter.get(value) ?? 0) + 1);
    }
  }

  return Array.from(counter.entries())
    .map(([value, count]) => ({ value, count }))
    .sort((left, right) =>
      left.count === right.count
        ? left.value.localeCompare(right.value)
        : right.count - left.count,
    );
}

/**
 * 動態彙整非 Guide 酒款實際存在的分面（通路、產區、葡萄品種）與筆數。
 *
 * 只回傳真的有酒款的分面值，因此不會出現點下去空無一物的死選項。
 */
export function getWineCatalogFacets(wines: WineNote[]): WineCatalogFacets {
  return {
    channels: countFacet(wines, (note) =>
      (note.purchase_records ?? []).map((record) => record.channel),
    ),
    regions: countFacet(wines, (note) => [note.region]),
    grapes: countFacet(wines, (note) => note.grape_variety),
  };
}

/**
 * 依「其他維度的篩選條件」計算每個分面值的剩餘筆數。
 *
 * 交叉篩選時，某個產區值可能在套上通路條件後變成 0 筆。這個函式讓 UI 保留
 * 全部既有選項（方便使用者切換與取消），但能精準標示哪些組合會導向空結果。
 *
 * 每個維度的計算都會「排除自身維度的篩選條件」：
 * - 通路剩餘筆數 = 套用 region + grape 後，該通路還剩幾款
 * - 產區剩餘筆數 = 套用 channel + grape 後，該產區還剩幾款
 * - 品種剩餘筆數 = 套用 channel + region 後，該品種還剩幾款
 */
export function getContextualWineFacets(
  wines: WineNote[],
  filters: WineCatalogFilters = {},
): WineCatalogFacets {
  const channel = filters.channel?.trim() ?? "";
  const region = filters.region?.trim() ?? "";
  const grape = filters.grape?.trim() ?? "";

  // 以「所有篩選」為基準的分面集合，只取各維度的值清單（筆數稍後重算）。
  const base = getWineCatalogFacets(wines);

  const countWith = (
    pick: (note: WineNote) => string[],
    applied: WineCatalogFilters,
  ): Map<string, number> => {
    const counter = new Map<string, number>();

    for (const note of wines) {
      if (isGuideNote(note)) {
        continue;
      }

      const seen = new Set<string>();

      for (const rawValue of pick(note)) {
        const value = rawValue.trim();

        if (!value || seen.has(value)) {
          continue;
        }

        seen.add(value);
      }

      if (seen.size === 0) {
        continue;
      }

      // 該筆酒款必須通過「排除自身維度」後的其餘篩選條件，才算入剩餘筆數。
      if (!matchesFilters(note, applied)) {
        continue;
      }

      for (const value of seen) {
        counter.set(value, (counter.get(value) ?? 0) + 1);
      }
    }

    return counter;
  };

  const channelCounts = countWith(
    (note) => (note.purchase_records ?? []).map((record) => record.channel),
    { region, grape },
  );
  const regionCounts = countWith((note) => [note.region], { channel, grape });
  const grapeCounts = countWith((note) => note.grape_variety, {
    channel,
    region,
  });

  const withCounts = (
    items: WineFacetItem[],
    counter: Map<string, number>,
  ): WineFacetItem[] =>
    items.map((item) => ({
      value: item.value,
      count: counter.get(item.value) ?? 0,
    }));

  return {
    channels: withCounts(base.channels, channelCounts),
    regions: withCounts(base.regions, regionCounts),
    grapes: withCounts(base.grapes, grapeCounts),
  };
}

/**
 * 判斷某支酒是否符合指定的篩選條件（空值視為未篩選）。
 */
function matchesFilters(note: WineNote, filters: WineCatalogFilters): boolean {
  const channel = filters.channel?.trim() ?? "";
  const region = filters.region?.trim() ?? "";
  const grape = filters.grape?.trim() ?? "";

  if (channel && !matchesChannel(note, channel)) {
    return false;
  }

  if (region && !matchesRegion(note, region)) {
    return false;
  }

  if (grape && !matchesGrape(note, grape)) {
    return false;
  }

  return true;
}

/**
 * 依條件過濾並排序酒款。
 *
 * - `channel` / `region` / `grape` 為交叉過濾（AND）。
 * - 套用任一篩選條件或「價格低到高」排序時，自動排除指南型文章。
 * - 排序穩定：同分者依品飲日期新到舊，再依標題排序，確保結果可預期。
 */
export function filterAndSortWines(
  wines: WineNote[],
  filters: WineCatalogFilters = {},
): WineNote[] {
  const channel = filters.channel?.trim() ?? "";
  const region = filters.region?.trim() ?? "";
  const grape = filters.grape?.trim() ?? "";
  const sort: WineSortKey = filters.sort ?? "rating";

  const hasFilter = Boolean(channel || region || grape);
  const isPriceSort = sort === "price-asc";

  const filtered = wines.filter((note) => {
    if (hasFilter || isPriceSort) {
      if (isGuideNote(note)) {
        return false;
      }
    }

    if (channel && !matchesChannel(note, channel)) {
      return false;
    }

    if (region && !matchesRegion(note, region)) {
      return false;
    }

    if (grape && !matchesGrape(note, grape)) {
      return false;
    }

    return true;
  });

  return [...filtered].sort((left, right) => {
    if (sort === "price-asc") {
      // 已篩選通路時，只用該通路的最低價比價，避免混用其他通路的價位。
      const activeChannel = channel || undefined;
      const leftPrice = getLowestWinePrice(left, activeChannel);
      const rightPrice = getLowestWinePrice(right, activeChannel);

      // 沒有價格紀錄的沉到最後，不與有紀錄的酒款比價。
      if (leftPrice === null && rightPrice === null) {
        return compareByTastingDate(left, right);
      }

      if (leftPrice === null) {
        return 1;
      }

      if (rightPrice === null) {
        return -1;
      }

      if (leftPrice !== rightPrice) {
        return leftPrice - rightPrice;
      }

      return compareByTastingDate(left, right);
    }

    if (sort === "latest") {
      return compareByTastingDate(left, right);
    }

    const ratingDiff = parseWineRating(right.my_rating) - parseWineRating(left.my_rating);

    if (ratingDiff !== 0) {
      return ratingDiff;
    }

    return compareByTastingDate(left, right);
  });
}

function compareByTastingDate(left: WineNote, right: WineNote): number {
  const dateDiff = right.tasting_date.localeCompare(left.tasting_date);

  if (dateDiff !== 0) {
    return dateDiff;
  }

  return left.title.localeCompare(right.title);
}
