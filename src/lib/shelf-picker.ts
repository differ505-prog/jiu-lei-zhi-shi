import {
  shelfBudgetRules,
  shelfPickerProfiles,
} from "@/data/shelf-picker";
import type {
  ShelfBudgetId,
  ShelfOccasionId,
  ShelfPalateId,
  ShelfPickerResult,
  ShelfWineMatch,
  WineNote,
} from "@/types/content";

export interface ShelfPickerInput {
  occasion: ShelfOccasionId;
  budget: ShelfBudgetId;
  palate: ShelfPalateId;
}

/**
 * 評分權重：預算優先度最高，避免在低預算帶推薦不合理的昂貴名莊。
 */
const BUDGET_SCORE = 5;
const OCCASION_SCORE = 4;
const PALATE_SCORE = 4;

function scoreProfile(
  profile: (typeof shelfPickerProfiles)[number],
  input: ShelfPickerInput,
): number {
  let score = 0;

  if (profile.budgets.includes(input.budget)) {
    score += BUDGET_SCORE;
  }
  if (profile.occasions.includes(input.occasion)) {
    score += OCCASION_SCORE;
  }
  if (profile.palates.includes(input.palate)) {
    score += PALATE_SCORE;
  }

  return score;
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

/**
 * 將品飲筆記的可比對文字攤平為小寫集合。
 * 來源包含產區、國家、葡萄品種、標籤與 WSET 考點關鍵字。
 */
function collectNoteSignals(note: WineNote): Set<string> {
  const signals = new Set<string>();

  const push = (value: string | undefined) => {
    if (!value) {
      return;
    }
    const normalized = normalize(value);
    if (normalized) {
      signals.add(normalized);
    }
  };

  note.grape_variety.forEach(push);
  push(note.region);
  push(note.country);
  note.tags.forEach(push);
  note.wset?.exam_keywords?.forEach((keyword) => push(keyword));

  // 刻意不納入 wset.region_id。
  // WSET 的 region_id 是「產區群」複合代號（例如 "rioja-and-southern-italy"、
  // "tuscany-and-piedmont"），用它來比對貨架層級的單一產區關鍵字會造成
  // 跨產區誤判：Puglia 酒因代號中含 "rioja" 而被誤認為 Rioja 酒款。
  // 貨架層級改以筆記自身的 region、country、品種與標籤判斷，精準度更高。

  return signals;
}

/**
 * 把一段文字切成比對用的語意片段。
 *
 * 關鍵在於避免「子字串跨產區誤判」：
 * 例如 region_id "rioja-and-southern-italy" 若直接用 includes() 比對，
 * 關鍵字 "italy" 就會讓這支 Puglia 酒被誤判為義大利產區。
 * 因此比對前先依分隔符與連字符切詞，再以整詞比對。
 */
function tokenize(value: string): string[] {
  return value
    .toLowerCase()
    .split(/[^a-z0-9一-鿿]+/)
    .filter((token) => token.length > 1);
}

/**
 * 比對單一關鍵字是否命中筆記訊號。
 *
 * 規則（由嚴格到寬鬆）：
 * 1. 完整字串相等 → 命中。
 * 2. 關鍵字的所有語意片段都出現在同一則訊號中 → 命中
 *    （例如 "negroamaro" 命中 "negroamaro / aglianico" 這類複合字串）。
 * 3. 關鍵字為單一詞時，允許以整詞比對訊號中的任一語意片段
 *    （例如 "primitivo" 命中 "primitivo" 這個詞，但不會命中 "italy"）。
 */
function matchesKeyword(signals: Set<string>, keyword: string): boolean {
  const normalized = normalize(keyword);
  if (!normalized) {
    return false;
  }

  const keywordTokens = tokenize(keyword);
  if (keywordTokens.length === 0) {
    return false;
  }

  return Array.from(signals).some((signal) => {
    if (signal === normalized) {
      return true;
    }

    const signalTokens = tokenize(signal);
    if (signalTokens.length === 0) {
      return false;
    }

    // 規則 2：關鍵字的每個片段都必須在訊號中出現。
    const everyTokenPresent = keywordTokens.every((token) =>
      signalTokens.includes(token),
    );
    if (everyTokenPresent) {
      return true;
    }

    // 規則 3：單一詞關鍵字才允許整詞比對，避免多詞關鍵字被拆解後誤判。
    if (keywordTokens.length === 1) {
      return signalTokens.includes(keywordTokens[0]);
    }

    return false;
  });
}

/**
 * 找出與指定酒款原型相關的紅酒品飲筆記。
 * 僅處理 type === "Red"，排除 Guide / White / Sparkling / Champagne。
 */
function findMatchedNotes(
  matches: ShelfWineMatch[],
  wines: WineNote[],
): string[] {
  const redNotes = wines.filter((note) => note.type === "Red");
  const slugs: string[] = [];

  for (const match of matches) {
    const keywords = [...match.matchRegions, ...match.matchGrapes];

    for (const note of redNotes) {
      if (slugs.includes(note.slug)) {
        continue;
      }
      const signals = collectNoteSignals(note);
      if (keywords.some((keyword) => matchesKeyword(signals, keyword))) {
        slugs.push(note.slug);
      }
    }
  }

  return slugs;
}

/**
 * 貨架選酒決策引擎。
 *
 * 評分規則（純函式、穩定排序）：
 * - 命中 budgets：+5 分（預算與通路避雷權重最高）
 * - 命中 occasions：+4 分
 * - 命中 palates：+4 分
 * - 同分依 shelfPickerProfiles 定義順序排序，取前 2 組分別標記「首選」與「備案」。
 */
export function resolveShelfRecommendation(
  input: ShelfPickerInput,
  wines: WineNote[] = [],
): ShelfPickerResult {
  // 預算優先：只要有 2 組以上原型屬於該預算帶，就只在這些原型中挑選，
  // 確保「低預算帶絕不會被配到 $800+ 高價名莊」。
  const budgetMatched = shelfPickerProfiles.filter((profile) =>
    profile.budgets.includes(input.budget),
  );
  const candidates =
    budgetMatched.length >= 2
      ? budgetMatched
      : shelfPickerProfiles.filter(
          (profile) => !profile.budgets.includes("costco-business"),
        );

  const ranked = candidates
    .map((profile, index) => ({
      profile,
      index,
      score: scoreProfile(profile, input),
    }))
    // 分數高者優先；同分時依定義順序（index）保持穩定。
    .sort((left, right) => right.score - left.score || left.index - right.index);

  const topTwo = ranked.slice(0, 2);

  const primary: ShelfWineMatch = {
    ...topTwo[0].profile,
    rank: "首選",
  };
  const backup: ShelfWineMatch = {
    ...topTwo[1].profile,
    rank: "備案",
  };

  return {
    primary,
    backup,
    budgetRule: shelfBudgetRules[input.budget],
    matchedNoteSlugs: findMatchedNotes([primary, backup], wines),
  };
}
