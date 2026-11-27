import { grapeVarieties } from "@/data/grape-varieties";
import { wsetRedRegions, wsetWinemakingTopics } from "@/data/wset-red-wine";
import type { WineNote, WsetProgressSummary } from "@/types/content";

/**
 * WSET SAT 刻度換算為 1–5 的數值刻度。
 * Low / Light / Short → 1、Medium- → 2、Medium → 3、Medium+ → 4、High / Full / Long → 5。
 * 未知字串一律回退為中性值 3，避免量尺出現空白或越界。
 */
export function getSatLevelIndex(level: string): number {
  const normalized = level.trim().toLowerCase();

  switch (normalized) {
    case "low":
    case "light":
    case "short":
      return 1;
    case "medium-":
      return 2;
    case "medium":
      return 3;
    case "medium+":
      return 4;
    case "high":
    case "full":
    case "long":
      return 5;
    default:
      return 3;
  }
}

function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}

/**
 * 將一篇紅酒筆記的可比對文字攤平成一個小寫集合。
 * 依規格收錄：葡萄品種、產區、國家、標籤，以及 WSET 中繼資料中的
 * 產區代碼、釀造代碼與考點關鍵字。
 */
function collectNoteSignals(note: WineNote): Set<string> {
  const signals = new Set<string>();

  const push = (value: string | undefined) => {
    if (!value) {
      return;
    }
    const normalized = normalizeText(value);
    if (normalized) {
      signals.add(normalized);
    }
  };

  note.grape_variety.forEach(push);
  push(note.region);
  push(note.country);
  note.tags.forEach(push);
  if (note.wset?.region_id) {
    push(note.wset.region_id);
  }
  note.wset?.winemaking_ids?.forEach((id) => push(id));
  note.wset?.exam_keywords?.forEach((keyword) => push(keyword));

  return signals;
}

/**
 * 以「完整相符優先、其次包含關係」的方式比對關鍵字。
 * 完整相符可避免 "italy" 誤中 "italia" 之類的寬鬆命中；
 * 包含關係則讓 "cabernet" 能對上 "cabernet sauvignon" 這類部分命名。
 */
function matchesAny(signals: Set<string>, keywords: string[]): boolean {
  const signalList = Array.from(signals);

  return keywords.some((keyword) => {
    const normalized = normalizeText(keyword);
    if (!normalized) {
      return false;
    }

    return signalList.some((signal) => {
      if (signal === normalized) {
        return true;
      }
      // 包含關係：以詞邊界為界，例如 "cabernet sauvignon" 對 "cabernet"。
      return (
        signal.includes(normalized) ||
        normalized.includes(signal)
      );
    });
  });
}

/**
 * 依既有紅酒品飲筆記自動計算 WSET 修煉進度。
 *
 * 規則：
 * 1. 只計入 type === "Red" 的筆記，Guide / White / Sparkling / Champagne 一律排除。
 * 2. 以產區、國家、品種、標籤與 WSET 中繼資料自動比對紅葡萄、六大產區群與四大釀造工藝。
 * 3. 回傳的 value 為去重後的品飲筆記 slug 陣列，供前端顯示「已品飲解鎖」與筆記連結。
 */
export function computeWsetRedProgress(wines: WineNote[]): WsetProgressSummary {
  const redNotes = wines.filter((note) => note.type === "Red");

  const unlockedGrapeSlugs: Record<string, string[]> = {};
  const unlockedRegionIds: Record<string, string[]> = {};
  const unlockedWinemakingIds: Record<string, string[]> = {};

  const redGrapes = grapeVarieties.filter(
    (item) => item.category === "紅葡萄",
  );

  const append = (
    target: Record<string, string[]>,
    key: string,
    slug: string,
  ) => {
    const bucket = target[key] ?? [];
    if (!bucket.includes(slug)) {
      bucket.push(slug);
    }
    target[key] = bucket;
  };

  for (const note of redNotes) {
    const signals = collectNoteSignals(note);

    for (const grape of redGrapes) {
      const grapeSignals = [
        grape.slug,
        grape.name,
        ...grape.name.split("/").map((part) => part.trim()),
        ...grape.aliases,
      ];
      if (matchesAny(signals, grapeSignals)) {
        append(unlockedGrapeSlugs, grape.slug, note.slug);
      }
    }

    // 產區解鎖：若筆記已明確指定 region_id，則只解鎖該產區，
    // 避免單支南義酒因關鍵字重疊而跨區點亮托斯卡尼或法國產區。
    if (note.wset?.region_id) {
      const matchedExplicit = wsetRedRegions.find(
        (region) => region.id === note.wset?.region_id,
      );
      if (matchedExplicit) {
        append(unlockedRegionIds, matchedExplicit.id, note.slug);
      }
    } else {
      for (const region of wsetRedRegions) {
        const keywords = [...region.matchKeywords, region.id];
        if (matchesAny(signals, keywords)) {
          append(unlockedRegionIds, region.id, note.slug);
        }
      }
    }

    // 釀造工藝解鎖：同理，已明確指定 winemaking_ids 時只解鎖指定工藝。
    if (note.wset?.winemaking_ids?.length) {
      for (const explicitId of note.wset.winemaking_ids) {
        if (wsetWinemakingTopics.some((topic) => topic.id === explicitId)) {
          append(unlockedWinemakingIds, explicitId, note.slug);
        }
      }
    } else {
      for (const topic of wsetWinemakingTopics) {
        const keywords = [...topic.matchKeywords, topic.id];
        if (matchesAny(signals, keywords)) {
          append(unlockedWinemakingIds, topic.id, note.slug);
        }
      }
    }
  }

  return {
    totalRedNotes: redNotes.length,
    unlockedGrapeSlugs,
    unlockedRegionIds,
    unlockedWinemakingIds,
  };
}
