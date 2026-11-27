"use client";

import { useMemo, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  RotateCcw,
} from "lucide-react";

import { Tag } from "@/components/tag";
import type { WsetFlashcard } from "@/types/content";

const CATEGORIES = ["全部", "商場應對", "品種與產區", "釀造與 SAT"] as const;

type FlashcardCategory = (typeof CATEGORIES)[number];

export function WsetFlashcardDeck({ cards }: { cards: WsetFlashcard[] }) {
  const [category, setCategory] = useState<FlashcardCategory>("全部");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [mastered, setMastered] = useState<string[]>([]);

  const filteredCards = useMemo(() => {
    if (category === "全部") {
      return cards;
    }
    return cards.filter((card) => card.category === category);
  }, [cards, category]);

  const activeCard = filteredCards[currentIndex];
  const isMastered = activeCard ? mastered.includes(activeCard.id) : false;

  const handleCategoryChange = (next: FlashcardCategory) => {
    setCategory(next);
    setCurrentIndex(0);
    setRevealed(false);
  };

  const handleMastered = () => {
    if (!activeCard) {
      return;
    }
    // 支援反選：已掌握的卡片再次點擊即取消掌握狀態。
    setMastered((previous) =>
      previous.includes(activeCard.id)
        ? previous.filter((id) => id !== activeCard.id)
        : [...previous, activeCard.id],
    );
  };

  const goTo = (direction: 1 | -1) => {
    if (!filteredCards.length) {
      return;
    }
    setRevealed(false);
    setCurrentIndex((previous) => {
      const next = previous + direction;
      if (next < 0) {
        return filteredCards.length - 1;
      }
      if (next >= filteredCards.length) {
        return 0;
      }
      return next;
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const target = event.target;
    const isInteractiveChild =
      target instanceof HTMLElement &&
      Boolean(target.closest("button, a, input, textarea, select"));

    // Esc 永遠收合解析，不受焦點位置影響。
    if (event.key === "Escape") {
      event.preventDefault();
      setRevealed(false);
      return;
    }

    // 焦點在可互動元件上時，交由該元件自行處理 Enter／Space，避免重複觸發。
    if (isInteractiveChild) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(-1);
    } else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      setRevealed((previous) => !previous);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.35em] text-amber-300/80">
            Flashcard Review
          </p>
          <h3 className="font-serif text-3xl text-stone-50 sm:text-4xl">
            30 秒翻卡複習
          </h3>
          <p className="max-w-2xl text-sm leading-7 text-slate-300">
            每張卡片一題，展開後同時得到「商場怎麼說」與「WSET 考點關鍵」。
            答完可以標記為已掌握，系統會替你累計本次複習進度。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Tag tone="amber">已掌握 {mastered.length}</Tag>
          <Tag tone="wine">
            {filteredCards.length ? currentIndex + 1 : 0} / {filteredCards.length}
          </Tag>
        </div>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="卡片分類篩選"
      >
        {CATEGORIES.map((item) => {
          const isActive = item === category;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleCategoryChange(item)}
              className={`min-h-[44px] rounded-full border px-4 py-2.5 text-sm transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 ${
                isActive
                  ? "border-amber-400/40 bg-amber-500/15 text-amber-100"
                  : "border-white/10 bg-white/6 text-slate-300 hover:border-white/20 hover:bg-white/10"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {activeCard ? (
        <div
          className="space-y-5"
          onKeyDown={handleKeyDown}
          role="group"
          aria-label="翻卡區"
          tabIndex={0}
        >
          <article className="space-y-5 rounded-[1.85rem] border border-white/10 bg-white/6 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.26)] backdrop-blur-xl sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <Tag tone="amber">{activeCard.category}</Tag>
              {mastered.includes(activeCard.id) ? (
                <Tag tone="wine">已掌握</Tag>
              ) : null}
            </div>

            <h4 className="font-serif text-2xl leading-snug text-stone-100 sm:text-3xl">
              {activeCard.prompt}
            </h4>

            {revealed ? (
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="space-y-2 rounded-2xl border border-amber-400/20 bg-amber-500/8 p-5">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-amber-200/80">
                    商場怎麼說
                  </p>
                  <p className="text-sm leading-7 text-amber-50/90">
                    {activeCard.businessAnswer}
                  </p>
                </div>
                <div className="space-y-2 rounded-2xl border border-white/8 bg-black/20 p-5">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                    WSET 考點關鍵
                  </p>
                  <p className="text-sm leading-7 text-slate-300">
                    {activeCard.examKeypoint}
                  </p>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-5 py-2.5 text-sm text-rose-100 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                <Eye className="h-4 w-4" />
                翻看解析
              </button>
            )}
          </article>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => goTo(-1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                <ArrowLeft className="h-4 w-4" />
                上一題
              </button>
              <button
                type="button"
                onClick={() => goTo(1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                下一題
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setRevealed(false)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                <RotateCcw className="h-4 w-4" />
                重新收合
              </button>
              <button
                type="button"
                onClick={handleMastered}
                aria-pressed={isMastered}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 ${
                  isMastered
                    ? "border-amber-400/40 bg-amber-500/20 text-amber-100"
                    : "border-amber-400/25 bg-amber-500/12 text-amber-200 hover:bg-amber-500/18"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isMastered ? "已掌握（點擊取消）" : "標記為已掌握"}
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            快捷鍵：← → 切換題目，空白鍵或 Enter 翻開／收合解析，Esc 收合解析。
          </p>
        </div>
      ) : (
        <div className="space-y-4 rounded-[1.85rem] border border-dashed border-white/15 bg-white/4 p-8 text-center">
          <p className="font-serif text-2xl text-stone-100">
            這個分類目前沒有卡片
          </p>
          <p className="mx-auto max-w-md text-sm leading-7 text-slate-400">
            切換到「全部」分類即可瀏覽完整的商務應對、品種與產區、釀造與 SAT 題庫。
          </p>
          <button
            type="button"
            onClick={() => handleCategoryChange("全部")}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-5 py-2.5 text-sm text-rose-100 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            查看全部題庫
          </button>
        </div>
      )}
    </section>
  );
}
