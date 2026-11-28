"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  RotateCcw,
  ScanLine,
  ShieldAlert,
  Sparkles,
  Thermometer,
  Timer,
  Wine,
} from "lucide-react";

import { Tag } from "@/components/tag";
import {
  shelfBudgetOptions,
  shelfOccasionOptions,
  shelfPalateOptions,
} from "@/data/shelf-picker";
import { resolveShelfRecommendation } from "@/lib/shelf-picker";
import type {
  ShelfBudgetId,
  ShelfOccasionId,
  ShelfOption,
  ShelfPalateId,
  ShelfWineMatch,
  WineNote,
} from "@/types/content";

interface ShelfWinePickerProps {
  wines: WineNote[];
  wineTitlesBySlug: Record<string, string>;
}

type CopyStatus = "idle" | "copied" | "unsupported";

/**
 * 複製回饋狀態。
 *
 * 刻意追蹤「是哪一張卡」而非單一全域旗標：
 * 若只記錄 copied / unsupported，按下首選卡的複製時，
 * 備案卡會同步顯示「已複製」，造成使用者誤判已複製到哪一段話術。
 */
type CopyFeedback = {
  id: string;
  status: Exclude<CopyStatus, "idle">;
} | null;

const DEFAULT_OCCASION: ShelfOccasionId = "steak-bbq";
const DEFAULT_BUDGET: ShelfBudgetId = "px-mart-daily";
const DEFAULT_PALATE: ShelfPalateId = "soft-fruity";

export function ShelfWinePicker({
  wines,
  wineTitlesBySlug,
}: ShelfWinePickerProps) {
  const [occasion, setOccasion] = useState<ShelfOccasionId>(DEFAULT_OCCASION);
  const [budget, setBudget] = useState<ShelfBudgetId>(DEFAULT_BUDGET);
  const [palate, setPalate] = useState<ShelfPalateId>(DEFAULT_PALATE);
  const [copyFeedback, setCopyFeedback] = useState<CopyFeedback>(null);

  const result = useMemo(
    () => resolveShelfRecommendation({ occasion, budget, palate }, wines),
    [occasion, budget, palate, wines],
  );

  // 複製狀態需在 2 秒後自動復原，避免按鈕文字長時間停在「已複製」。
  useEffect(() => {
    if (!copyFeedback) {
      return;
    }
    const timer = window.setTimeout(() => setCopyFeedback(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copyFeedback]);

  const handleCopy = async (id: string, script: string) => {
    try {
      if (
        typeof navigator === "undefined" ||
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== "function"
      ) {
        setCopyFeedback({ id, status: "unsupported" });
        return;
      }
      await navigator.clipboard.writeText(script);
      setCopyFeedback({ id, status: "copied" });
    } catch {
      setCopyFeedback({ id, status: "unsupported" });
    }
  };

  const handleReset = () => {
    setOccasion(DEFAULT_OCCASION);
    setBudget(DEFAULT_BUDGET);
    setPalate(DEFAULT_PALATE);
  };

  const selectedOccasion = shelfOccasionOptions.find(
    (item) => item.id === occasion,
  );
  const selectedBudget = shelfBudgetOptions.find((item) => item.id === budget);
  const selectedPalate = shelfPalateOptions.find((item) => item.id === palate);

  return (
    <div className="space-y-8">
      {/* 頂部 3 步摘要卡
          刻意不使用 sticky：全域 SiteHeader 為 sticky top-0 z-40，
          摘要列若再疊 sticky top-4 z-20 會被遮住，且在手機版吃掉過多垂直空間。 */}
      <div className="flex flex-wrap items-center gap-2 rounded-[1.4rem] border border-white/10 bg-white/6 p-3 backdrop-blur-xl">
        <span className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
          你的選擇
        </span>
        <SummaryPill step="1 場景" value={selectedOccasion?.label ?? ""} />
        <ArrowRight className="h-3.5 w-3.5 text-slate-600" />
        <SummaryPill step="2 預算" value={selectedBudget?.label ?? ""} />
        <ArrowRight className="h-3.5 w-3.5 text-slate-600" />
        <SummaryPill step="3 口感" value={selectedPalate?.label ?? ""} />

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <a
            href="#shelf-scan-result"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-100 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-500/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            <ArrowDown className="h-3.5 w-3.5" />
            跳看掃描結果
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-xs text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            重設為全聯日常
          </button>
        </div>
      </div>

      {/* 三個步驟選擇區 */}
      <div className="space-y-6">
        <StepGroup
          step="1"
          title="今天要配什麼菜？"
          hint="先決定場景，後面的預算與口感才有意義。"
          columns={4}
        >
          {shelfOccasionOptions.map((option) => (
            <OptionButton
              key={option.id}
              option={option}
              active={option.id === occasion}
              onClick={() => setOccasion(option.id)}
            />
          ))}
        </StepGroup>

        <StepGroup
          step="2"
          title="今天在什麼通路買？"
          hint="預算帶決定了該看哪些酒標分級，也決定了該避開什麼雷。"
        >
          {shelfBudgetOptions.map((option) => (
            <OptionButton
              key={option.id}
              option={option}
              active={option.id === budget}
              onClick={() => setBudget(option.id)}
            />
          ))}
        </StepGroup>

        <StepGroup
          step="3"
          title="你想要什麼口感？"
          hint="同一支酒在不同人嘴裡是不同角色，這題決定單寧與果香的比重。"
        >
          {shelfPalateOptions.map((option) => (
            <OptionButton
              key={option.id}
              option={option}
              active={option.id === palate}
              onClick={() => setPalate(option.id)}
            />
          ))}
        </StepGroup>
      </div>

      {/* 貨架掃描卡 */}
      <section
        id="shelf-scan-result"
        className="scroll-mt-28 space-y-6 rounded-[1.85rem] border border-white/10 bg-white/6 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.26)] backdrop-blur-xl"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone="wine">
            <ScanLine className="mr-1.5 h-3.5 w-3.5" />
            貨架掃描結果
          </Tag>
          <Tag tone="slate">{result.budgetRule.priceRange}</Tag>
          <Tag tone="amber">{result.budgetRule.channelHint}</Tag>
        </div>

        {/* 大字酒標關鍵字帶 */}
        <div className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
            站在貨架前，只看酒標這幾個字
          </p>
          <div className="flex flex-wrap gap-2">
            {result.primary.labelKeywords.map((keyword) => (
              <span
                key={keyword}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-rose-400/30 bg-rose-500/12 px-3 py-2 font-serif text-base text-rose-50 shadow-[0_0_24px_rgba(251,113,133,0.14)] sm:text-lg"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

        {/* 首選與備案雙卡 */}
        <div className="grid gap-5 lg:grid-cols-2">
          <MatchCard
            match={result.primary}
            copyState={
              copyFeedback?.id === result.primary.id
                ? copyFeedback.status
                : "idle"
            }
            onCopy={handleCopy}
          />
          <MatchCard
            match={result.backup}
            copyState={
              copyFeedback?.id === result.backup.id
                ? copyFeedback.status
                : "idle"
            }
            onCopy={handleCopy}
          />
        </div>

        {/* 預算避雷警報 + Vivino 驗明正身卡 */}
        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-3 rounded-[1.4rem] border border-rose-400/25 bg-rose-500/8 p-5">
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-rose-200/80">
              <ShieldAlert className="h-3.5 w-3.5" />
              這個預算帶的避雷清單
            </p>
            <ul className="space-y-2.5">
              {result.budgetRule.avoidList.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 text-sm leading-7 text-rose-50/85"
                >
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-300/70" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 rounded-[1.4rem] border border-white/8 bg-black/20 p-5">
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-slate-500">
              <Sparkles className="h-3.5 w-3.5" />
              Vivino 驗明正身門檻
            </p>
            <p className="font-serif text-2xl text-stone-100">
              {result.budgetRule.vivinoThreshold}
            </p>
            <p className="text-sm leading-7 text-slate-300">
              {result.budgetRule.shelfTip}
            </p>
            <Link
              href="/wines/vivino-selection-golden-thresholds"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-100 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-500/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
            >
              查看 Vivino 選酒門檻
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 你酒窖裡喝過的相近酒款 */}
        <div className="space-y-3 border-t border-white/8 pt-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
            你酒窖裡喝過的相近酒款
          </p>

          {result.matchedNoteSlugs.length ? (
            <div className="flex flex-wrap gap-2">
              {result.matchedNoteSlugs.map((slug) => (
                <Link
                  key={slug}
                  href={`/wines/${slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-4 py-2.5 text-sm text-amber-100 transition duration-200 hover:-translate-y-0.5 hover:bg-amber-500/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
                >
                  <Wine className="h-4 w-4" />
                  {wineTitlesBySlug[slug] ?? slug}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          ) : (
            <div className="space-y-3 rounded-[1.4rem] border border-dashed border-white/15 bg-white/4 p-5">
              <p className="text-sm leading-7 text-slate-400">
                你的酒窖還沒有符合這個組合的紅酒筆記。
                逛一趟葡萄酒窖、或新增一篇紅酒品飲紀錄，下次就能在這裡直接對照。
              </p>
              <Link
                href="/wines"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-100 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-500/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                前往葡萄酒窖
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function SummaryPill({ step, value }: { step: string; value: string }) {
  return (
    <span className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-xs">
      <span className="text-slate-500">{step}</span>
      <span className="text-stone-100">{value}</span>
    </span>
  );
}

function StepGroup({
  step,
  title,
  hint,
  columns = 3,
  children,
}: {
  step: string;
  title: string;
  hint: string;
  columns?: 3 | 4;
  children: React.ReactNode;
}) {
  return (
    <section
      role="group"
      aria-label={`步驟 ${step}：${title}`}
      className="space-y-4 rounded-[1.85rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl"
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-rose-400/30 bg-rose-500/12 font-serif text-sm text-rose-100">
            {step}
          </span>
          <h3 className="font-serif text-xl text-stone-100">{title}</h3>
        </div>
        <p className="text-sm leading-7 text-slate-400">{hint}</p>
      </div>
      {/* 欄數依選項數量決定，避免 3 個選項排 4 欄時右側留下空洞。 */}
      <div
        className={`grid gap-3 ${
          columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
        }`}
      >
        {children}
      </div>
    </section>
  );
}

function OptionButton({
  option,
  active,
  onClick,
}: {
  option: ShelfOption<string>;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex min-h-[48px] flex-col items-start justify-center gap-1 rounded-[1.1rem] border px-4 py-3 text-left transition duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 ${
        active
          ? "border-rose-400/45 bg-rose-500/15 shadow-[0_10px_36px_rgba(0,0,0,0.28)]"
          : "border-white/10 bg-black/20 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/8"
      }`}
    >
      <span className="flex w-full items-center justify-between gap-2">
        <span
          className={`text-sm ${active ? "text-rose-50" : "text-stone-100"}`}
        >
          {option.label}
        </span>
        {active ? (
          <Check className="h-4 w-4 shrink-0 text-rose-200" />
        ) : (
          <span className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-slate-500">
            {option.badge}
          </span>
        )}
      </span>
      <span className="text-xs leading-6 text-slate-400">{option.subtitle}</span>
    </button>
  );
}

function MatchCard({
  match,
  copyState,
  onCopy,
}: {
  match: ShelfWineMatch;
  copyState: CopyStatus;
  onCopy: (id: string, script: string) => void;
}) {
  const isPrimary = match.rank === "首選";

  return (
    <article
      className={`space-y-4 rounded-[1.4rem] border p-5 ${
        isPrimary
          ? "border-rose-400/25 bg-rose-500/8"
          : "border-white/10 bg-black/20"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone={isPrimary ? "wine" : "slate"}>{match.rank}</Tag>
        <Tag tone="slate">{match.country}</Tag>
      </div>

      <div className="space-y-2">
        <h4 className="font-serif text-2xl leading-snug text-stone-100">
          {match.grapeName}
        </h4>
        <p className="text-sm text-slate-400">{match.regionLabel}</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {match.labelKeywords.map((keyword) => (
          <Tag key={keyword} tone={isPrimary ? "wine" : "slate"}>
            {keyword}
          </Tag>
        ))}
      </div>

      <p className="text-sm leading-7 text-slate-300">{match.whyItWorks}</p>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5 rounded-2xl border border-white/8 bg-black/20 p-3">
          <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-slate-500">
            <Thermometer className="h-3.5 w-3.5" />
            適飲溫度
          </p>
          <p className="text-sm text-stone-100">{match.servingTemp}</p>
        </div>
        <div className="space-y-1.5 rounded-2xl border border-white/8 bg-black/20 p-3">
          <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-slate-500">
            <Timer className="h-3.5 w-3.5" />
            醒酒建議
          </p>
          <p className="text-sm leading-6 text-slate-300">
            {match.decantingTip}
          </p>
        </div>
      </div>

      <div className="space-y-2 rounded-2xl border border-amber-400/20 bg-amber-500/8 p-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-amber-200/80">
          WSET 考點
        </p>
        <p className="text-sm leading-7 text-amber-50/85">{match.wsetHook}</p>
      </div>

      <div className="space-y-2 rounded-2xl border border-white/8 bg-black/20 p-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">
          桌上怎麼說
        </p>
        <p className="text-sm leading-7 text-slate-300">
          「{match.tableScript}」
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onCopy(match.id, match.tableScript)}
          aria-live="polite"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-100 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-500/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
        >
          {copyState === "copied" ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          {copyState === "copied"
            ? "已複製"
            : copyState === "unsupported"
              ? "請長按文字複製"
              : "一鍵複製話術"}
        </button>

        {match.grapeSlug ? (
          <Link
            href={`/wines/grapes#${match.grapeSlug}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            查看葡萄結構
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
