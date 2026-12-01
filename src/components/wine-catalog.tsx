"use client";

import { useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { RotateCcw, X } from "lucide-react";

import { DrinkCard } from "@/components/drink-card";
import {
  filterAndSortWines,
  getContextualWineFacets,
  WINE_SORT_OPTIONS,
  type WineFacetItem,
  type WineSortKey,
} from "@/lib/wine-catalog";
import type { WineNote } from "@/types/content";

interface WineCatalogProps {
  wines: WineNote[];
}

const FILTER_KEYS = ["channel", "region", "grape"] as const;

type FilterKey = (typeof FILTER_KEYS)[number];

export function WineCatalog({ wines }: WineCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const channel = searchParams.get("channel") ?? "";
  const region = searchParams.get("region") ?? "";
  const grape = searchParams.get("grape") ?? "";
  const sortParam = searchParams.get("sort") ?? "";
  const sort: WineSortKey = isSortKey(sortParam) ? sortParam : "rating";

  /**
   * 交叉分面：每個維度的剩餘筆數都會「排除自身維度的篩選條件」計算，
   * 讓 UI 能保留所有既有選項，同時精準標示哪些組合會導向空結果。
   */
  const facets = useMemo(
    () => getContextualWineFacets(wines, { channel, region, grape }),
    [wines, channel, region, grape],
  );

  const results = useMemo(
    () => filterAndSortWines(wines, { channel, region, grape, sort }),
    [wines, channel, region, grape, sort],
  );

  /** 把目前篩選與排序寫回 URL Query，讓其他頁面可以直接深連結過來。 */
  const applyFilters = useCallback(
    (next: {
      channel?: string;
      region?: string;
      grape?: string;
      sort?: string;
    }) => {
      const params = new URLSearchParams(searchParams.toString());

      for (const key of FILTER_KEYS) {
        const value = next[key];

        if (value === undefined) {
          continue;
        }

        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      }

      if (next.sort !== undefined) {
        if (next.sort && next.sort !== "rating") {
          params.set("sort", next.sort);
        } else {
          params.delete("sort");
        }
      }

      const query = params.toString();

      router.replace(query ? `/wines?${query}` : "/wines", { scroll: false });
    },
    [router, searchParams],
  );

  const resetFilters = useCallback(() => {
    router.replace("/wines", { scroll: false });
  }, [router]);

  const hasActiveFilter = Boolean(channel || region || grape);
  const activeConditions: Array<{ key: FilterKey; label: string; value: string }> = [
    channel ? { key: "channel", label: "通路", value: channel } : null,
    region ? { key: "region", label: "產區", value: region } : null,
    grape ? { key: "grape", label: "品種", value: grape } : null,
  ].filter((item): item is { key: FilterKey; label: string; value: string } =>
    Boolean(item),
  );

  return (
    <div className="space-y-6">
      <section className="space-y-5 rounded-xl border border-stone-200/10 bg-[#13151a] p-5 sm:p-6">
        <FacetRow
          label="通路"
          items={facets.channels}
          activeValue={channel}
          onSelect={(value) =>
            applyFilters({
              channel: isSameFacetValue(value, channel) ? "" : value,
            })
          }
        />
        <FacetRow
          label="產區"
          items={facets.regions}
          activeValue={region}
          onSelect={(value) =>
            applyFilters({
              region: isSameFacetValue(value, region) ? "" : value,
            })
          }
        />
        <FacetRow
          label="葡萄品種"
          items={facets.grapes}
          activeValue={grape}
          onSelect={(value) =>
            applyFilters({
              grape: isSameFacetValue(value, grape) ? "" : value,
            })
          }
        />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200/10 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] tracking-[0.22em] text-stone-500 uppercase">
              排序
            </span>
            {WINE_SORT_OPTIONS.map((option) => {
              const isActive = option.value === sort;

              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => applyFilters({ sort: option.value })}
                  className={`min-h-[44px] rounded-md border px-4 py-2 text-sm transition duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 ${
                    isActive
                      ? "border-rose-300/35 bg-rose-400/10 text-rose-50"
                      : "border-stone-200/12 bg-[#181b21] text-slate-300 hover:border-stone-200/28 hover:text-stone-100"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {hasActiveFilter ? (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-stone-200/18 bg-[#181b21] px-4 py-2 text-sm text-stone-200 transition duration-150 hover:border-stone-200/35 hover:text-stone-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
            >
              <RotateCcw className="h-4 w-4" />
              重設篩選
            </button>
          ) : null}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <p
          className="font-mono text-sm tabular-nums text-stone-300"
          aria-live="polite"
          aria-atomic="true"
        >
          符合
          <span className="px-1.5 text-lg text-stone-100">{results.length}</span>
          款酒款
        </p>
        {activeConditions.length ? (
          <ul className="flex flex-wrap items-center gap-2">
            {activeConditions.map((condition) => (
              <li key={condition.key}>
                <button
                  type="button"
                  onClick={() => applyFilters({ [condition.key]: "" })}
                  aria-label={`移除${condition.label}條件 ${condition.value}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-stone-200/18 bg-[#181b21] px-3 py-1.5 font-mono text-xs tabular-nums text-stone-300 transition duration-150 hover:border-stone-200/35 hover:text-stone-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
                >
                  {condition.label}：{condition.value}
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {results.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((note) => (
            <DrinkCard
              key={note.slug}
              kind="wines"
              note={note}
              activeChannel={channel || undefined}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-5 rounded-xl border border-dashed border-stone-200/20 bg-[#181b21] p-8 text-center">
          <p className="font-serif text-2xl text-stone-100">
            這個組合目前沒有酒款
          </p>
          <p className="mx-auto max-w-md text-sm leading-7 text-slate-400">
            通路、產區與品種同時套用後沒有符合的筆記，先放寬其中一個條件再試一次。
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-rose-300/22 bg-rose-400/8 px-5 py-2.5 text-sm text-rose-100 transition duration-150 hover:border-rose-300/45 hover:bg-rose-400/12 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            <RotateCcw className="h-4 w-4" />
            重設篩選
          </button>
        </div>
      )}
    </div>
  );
}

function FacetRow({
  label,
  items,
  activeValue,
  onSelect,
}: {
  label: string;
  items: WineFacetItem[];
  activeValue: string;
  onSelect: (value: string) => void;
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <p className="font-mono text-[11px] tracking-[0.22em] text-stone-500 uppercase">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isActive = isSameFacetValue(item.value, activeValue);
          // 非選中且在目前交叉條件下已無酒款時降權，避免使用者盲點進入空結果。
          const isEmpty = !isActive && item.count === 0;

          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect(item.value)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-sm transition duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 ${
                isActive
                  ? "border-rose-300/35 bg-rose-400/10 text-rose-50"
                  : isEmpty
                    ? "border-stone-200/8 bg-[#13151a] text-stone-500 opacity-60 hover:opacity-90"
                    : "border-stone-200/12 bg-[#181b21] text-slate-300 hover:border-stone-200/28 hover:text-stone-100"
              }`}
            >
              {item.value}
              <span className="font-mono text-[11px] tabular-nums text-stone-500">
                {item.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function isSortKey(value: string): value is WineSortKey {
  return WINE_SORT_OPTIONS.some((option) => option.value === value);
}

/**
 * 比較兩個分面值是否為同一個篩選條件。
 *
 * 深連結可能帶著大小寫或前後空白不同的 query（例如 `?grape=malbec`、
 * `?region=rioja`），若用嚴格相等比對，按鈕不會高亮，點一下也不會取消。
 */
function isSameFacetValue(left: string, right: string): boolean {
  return left.trim().toLowerCase() === right.trim().toLowerCase();
}
