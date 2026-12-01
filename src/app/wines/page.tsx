import { CategoryHero } from "@/components/category-hero";
import { SectionHeading } from "@/components/section-heading";
import { WineCatalog } from "@/components/wine-catalog";
import { getAllWines } from "@/lib/mdx";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "葡萄酒窖｜通路價格紀錄與產區品種索引 | Amber Archive",
  description:
    "依好市多、量販與酒專通路、產區與葡萄品種交叉篩選高評分葡萄酒筆記，附實測入手價與紀錄日期。",
};

export default async function WinesPage() {
  const wines = await getAllWines();
  const featuredWine = wines[0];
  const featuredIsGuide = featuredWine?.type === "Guide";

  const vivinoThresholds = [
    ["紅酒", "3.8+ / 500 評"],
    ["白酒", "3.6+ / 300 評"],
    ["香檳", "4.0+ / 1000 評"],
  ];

  return (
    <div className="space-y-14 pb-10">
      <CategoryHero
        eyebrow="葡萄酒酒窖"
        title="葡萄酒窖"
        description="收錄品飲筆記、超市選酒工具與 WSET 紅酒整理。"
        hint="年份、國家、酒體結構"
        tone="wine"
      />

      <section className="space-y-6">
        <SectionHeading eyebrow="Wine Knowledge" title="三條路線" />

        <div className="grid gap-4 md:grid-cols-3">
          <Link
            href="/wines/picker"
            className="group relative flex flex-col overflow-hidden rounded-xl border border-stone-200/10 bg-[#13151a] p-6 transition duration-150 hover:border-stone-200/28 hover:bg-[#171a21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            <span className="absolute inset-x-0 top-0 h-0.5 w-full bg-rose-400/60" />
            <div className="space-y-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                Supermarket Shelf Picker
              </p>
              <h2 className="font-serif text-2xl text-stone-100">
                3 步超市貨架選酒器
              </h2>
              <p className="text-sm leading-7 text-stone-400">
                依餐點、預算與口感三題，10 秒鎖定該看的酒標字樣與避雷清單。
              </p>
            </div>
            <span className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-rose-100">
              開始選酒
              <ArrowRight className="h-4 w-4 transition duration-150 group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            href="/wines/wset"
            className="group relative flex flex-col overflow-hidden rounded-xl border border-stone-200/10 bg-[#13151a] p-6 transition duration-150 hover:border-stone-200/28 hover:bg-[#171a21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            <span className="absolute inset-x-0 top-0 h-0.5 w-full bg-amber-300/60" />
            <div className="space-y-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                Business × WSET
              </p>
              <h2 className="font-serif text-2xl text-stone-100">
                商務實戰 × WSET 紅酒地圖
              </h2>
              <p className="text-sm leading-7 text-stone-400">
                飯局點酒情境、一句話術與 SAT 考點連動，並依你的品飲筆記自動累積進度。
              </p>
            </div>
            <span className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-amber-100">
              進入 WSET 紅酒地圖
              <ArrowRight className="h-4 w-4 transition duration-150 group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            href="/wines/grapes"
            className="group relative flex flex-col overflow-hidden rounded-xl border border-stone-200/10 bg-[#13151a] p-6 transition duration-150 hover:border-stone-200/28 hover:bg-[#171a21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            <span className="absolute inset-x-0 top-0 h-0.5 w-full bg-stone-300/50" />
            <div className="space-y-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                Explore Grapes
              </p>
              <h2 className="font-serif text-2xl text-stone-100">
                各種葡萄的口感知識
              </h2>
              <p className="text-sm leading-7 text-stone-400">
                用結構、酸度、單寧、香氣與搭餐方式，認出每一種葡萄的個性。
              </p>
            </div>
            <span className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-stone-100">
              進入葡萄指南
              <ArrowRight className="h-4 w-4 transition duration-150 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      {featuredWine ? (
        <section className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative overflow-hidden rounded-xl border border-stone-200/10 bg-[#13151a] p-6 sm:p-8">
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                  {featuredIsGuide ? "Featured Reading" : "Featured Bottle Story"}
                </p>
                <div className="space-y-3">
                  <h2 className="font-serif text-3xl tracking-[-0.01em] text-stone-100 sm:text-4xl">
                    {featuredWine.title}
                  </h2>
                  <p className="text-sm leading-8 text-slate-300 sm:text-base">
                    {featuredIsGuide
                      ? "先看評分門檻、樣本數跟紅白酒的評分差，再回頭挑酒會準很多。"
                      : "從一瓶南義風乾紅酒開始，看風乾葡萄法怎麼影響甜度、酒體跟搭餐。"}
                  </p>
                </div>
              </div>

              <Link
                href={`/wines/${featuredWine.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-stone-200/18 bg-[#181b21] px-4 py-2.5 text-sm text-stone-100 transition duration-150 hover:border-stone-200/35 hover:bg-[#1e2128] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                進入主打專題
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-stone-200/10 bg-[#111318]">
            <div className="border-b border-stone-200/10 px-5 py-3">
              <p className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                Vivino 紅白酒黃金門檻
              </p>
            </div>
            <dl className="divide-y divide-stone-200/10">
              {vivinoThresholds.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between px-5 py-4"
                >
                  <dt className="text-sm text-stone-400">{label}</dt>
                  <dd className="font-mono tabular-nums text-stone-100">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-stone-200/10 px-5 py-3">
              <Link
                href="/wines/vivino-selection-golden-thresholds"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-amber-200 transition duration-150 hover:text-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                查看門檻完整說明
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section id="cellar-index" className="scroll-mt-24 space-y-6">
        <SectionHeading eyebrow="Cellar Index" title="酒窖索引" />

        <Suspense fallback={<WineCatalogSkeleton />}>
          <WineCatalog wines={wines} />
        </Suspense>
      </section>
    </div>
  );
}

function WineCatalogSkeleton() {
  return (
    <div className="space-y-6" aria-hidden="true">
      <div className="space-y-5 rounded-xl border border-stone-200/10 bg-[#13151a] p-5 sm:p-6">
        {[0, 1, 2].map((row) => (
          <div key={row} className="space-y-3">
            <div className="h-3 w-16 rounded-sm bg-[#181b21]" />
            <div className="flex flex-wrap gap-2">
              {[0, 1, 2, 3].map((chip) => (
                <div
                  key={chip}
                  className="h-11 w-28 rounded-md bg-[#181b21]"
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((card) => (
          <div
            key={card}
            className="h-72 rounded-xl border border-stone-200/10 bg-[#13151a]"
          />
        ))}
      </div>
    </div>
  );
}
