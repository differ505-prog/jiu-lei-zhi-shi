import Link from "next/link";
import type { Metadata } from "next";

import { ArrowRight } from "lucide-react";

import { CategoryHero } from "@/components/category-hero";
import { SectionHeading } from "@/components/section-heading";
import { ShelfWinePicker } from "@/components/shelf-wine-picker";
import { getAllWines } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "3 步超市貨架選酒器 | Amber Archive",
  description:
    "走進全聯、家樂福或好市多時，10 秒依餐點、預算與口感鎖定不踩雷紅酒品種、產區、酒標英文字與 Vivino 驗證門檻。",
};

export default async function WinePickerPage() {
  const wines = await getAllWines();

  const wineTitlesBySlug = wines.reduce<Record<string, string>>(
    (accumulator, note) => {
      accumulator[note.slug] = note.title;
      return accumulator;
    },
    {},
  );

  return (
    <div className="space-y-12 pb-10">
      <CategoryHero
        tone="wine"
        eyebrow="SUPERMARKET SHELF PICKER"
        title="3 步超市貨架選酒器"
        description="走進全聯、家樂福或好市多，貨架上一整排紅酒，多數人只認得「Cabernet」三個字。這支選酒器用三個問題——今天配什麼菜、在哪個通路買、想要什麼口感——10 秒內告訴你該看酒標上的哪幾個字、該避開哪些雷，以及怎麼用 Vivino 驗明正身。"
        hint="10 秒單手挑酒、酒標關鍵字、預算避雷"
      />

      <section className="space-y-6">
        <SectionHeading
          eyebrow="How It Works"
          title="點三下，馬上出答案"
          description="不需要送出鈕，每選一步結果就即時更新。預設就站在「全聯日常」的情境，點下去就能直接看到最常見的答案。"
        />

        <ShelfWinePicker wines={wines} wineTitlesBySlug={wineTitlesBySlug} />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Link
          href="/wines/wset"
          className="group rounded-[1.85rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl transition duration-200 hover:-translate-y-1 hover:border-amber-400/20 hover:bg-amber-500/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
        >
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.3em] text-amber-200/80">
              Business × WSET
            </p>
            <h3 className="font-serif text-2xl text-stone-100">
              商務實戰 × WSET 紅酒地圖
            </h3>
            <p className="text-sm leading-7 text-slate-300">
              已經知道要買什麼了？這邊教你飯局點酒、侍酒禮儀與 SAT 考點連動。
            </p>
            <span className="inline-flex min-h-[44px] items-center gap-2 text-sm text-amber-100">
              前往 WSET 紅酒地圖
              <ArrowRight className="h-4 w-4 transition duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>

        <Link
          href="/wines/grapes"
          className="group rounded-[1.85rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl transition duration-200 hover:-translate-y-1 hover:border-rose-400/20 hover:bg-rose-500/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
        >
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.3em] text-rose-200/80">
              Grape Atlas
            </p>
            <h3 className="font-serif text-2xl text-stone-100">
              紅白葡萄口感圖鑑
            </h3>
            <p className="text-sm leading-7 text-slate-300">
              想知道為什麼剛才那支會這樣推薦？回到品種層級看結構、酸度、單寧與香氣基準線。
            </p>
            <span className="inline-flex min-h-[44px] items-center gap-2 text-sm text-rose-100">
              前往葡萄指南
              <ArrowRight className="h-4 w-4 transition duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}
