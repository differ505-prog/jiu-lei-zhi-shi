import Link from "next/link";
import type { Metadata } from "next";

import { ArrowRight, BookOpen, Grape, MapPin } from "lucide-react";

import { CategoryHero } from "@/components/category-hero";
import { SectionHeading } from "@/components/section-heading";
import { WsetDualExplorer } from "@/components/wset-dual-explorer";
import { WsetFlashcardDeck } from "@/components/wset-flashcard-deck";
import { getGroupedGrapeVarieties } from "@/data/grape-varieties";
import {
  businessScenarios,
  sommelierEtiquetteSteps,
  wsetRedFlashcards,
  wsetRedRegions,
  wsetWinemakingTopics,
} from "@/data/wset-red-wine";
import { getAllWines } from "@/lib/mdx";
import { computeWsetRedProgress } from "@/lib/wset-progress";
import { getWineCatalogFacets } from "@/lib/wine-catalog";

export const metadata: Metadata = {
  title: "紅酒商務實戰 × WSET 修煉地圖 | Amber Archive",
  description:
    "結合商務飯局點酒速查、侍酒禮儀、一句內行話術與 WSET L2 紅酒產區、釀造與 SAT 結構考點的雙視角修煉地圖。",
};

export default async function WsetRedWinePage() {
  const wines = await getAllWines();
  const progress = computeWsetRedProgress(wines);
  const { reds } = getGroupedGrapeVarieties();

  const wineTitlesBySlug = wines.reduce<Record<string, string>>(
    (accumulator, note) => {
      accumulator[note.slug] = note.title;
      return accumulator;
    },
    {},
  );

  const unlockedRegionCount = Object.keys(progress.unlockedRegionIds).length;
  const unlockedWinemakingCount = Object.keys(
    progress.unlockedWinemakingIds,
  ).length;

  // 通路入口直接由酒窖的真實價格紀錄推導，只列出真的買過的通路。
  const facets = getWineCatalogFacets(wines);
  const cellarChannelHrefs = Object.fromEntries(
    facets.channels.map((item) => [
      item.value,
      `/wines?channel=${encodeURIComponent(item.value)}#cellar-index`,
    ]),
  );

  // 產區群入口只連到「酒窖裡真的有這批酒」的產區，其餘產區群維持純知識卡。
  // 同一產區群命中多個產區時，取比對關鍵字最貼近的那個（例如南義與里奧哈優先 Rioja）。
  const cellarRegionHrefs = Object.fromEntries(
    wsetRedRegions.flatMap((region) => {
      const matched = facets.regions
        .flatMap((facet) => {
          const hit = region.matchKeywords.find((keyword) =>
            facet.value.toLowerCase().includes(keyword.toLowerCase()),
          );

          return hit ? [{ facet, rank: region.matchKeywords.indexOf(hit) }] : [];
        })
        .sort((left, right) => left.rank - right.rank);

      if (matched.length === 0) {
        return [];
      }

      const [first] = matched;

      return [
        [
          region.id,
          `/wines?region=${encodeURIComponent(first.facet.value)}#cellar-index`,
        ],
      ];
    }),
  );

  const dashboardStats = [
    {
      icon: BookOpen,
      label: "已記錄紅酒筆記",
      value: `${progress.totalRedNotes}`,
      suffix: "篇",
      description: "只計入紅酒品飲筆記，指南與白酒不列入紅酒修煉進度。",
    },
    {
      icon: MapPin,
      label: "已點亮經典產區",
      value: `${unlockedRegionCount}`,
      suffix: `/ ${wsetRedRegions.length}`,
      description: "依產區、國家、品種與標籤自動比對六大紅酒產區群。",
    },
    {
      icon: Grape,
      label: "已點亮釀造考點",
      value: `${unlockedWinemakingCount}`,
      suffix: `/ ${wsetWinemakingTopics.length}`,
      description: "浸皮、橡木桶、風乾法與瓶陳四大工藝的解鎖狀態。",
    },
    {
      icon: Grape,
      label: "已點亮核心紅葡萄",
      value: `${Object.keys(progress.unlockedGrapeSlugs).length}`,
      suffix: `/ ${reds.length}`,
      description: "依品飲筆記的葡萄品種自動比對 WSET 必考紅葡萄清單。",
    },
  ];

  return (
    <div className="space-y-12 pb-10">
      <CategoryHero
        eyebrow="WSET RED WINE × BUSINESS"
        title="紅酒商務實戰 × WSET 修煉地圖"
        description="飯局點酒、侍酒禮儀與 WSET SAT 考點連動。"
        hint="飯局點酒、一句話術、SAT 考點連動"
        tone="wine"
      />

      <section className="space-y-6">
        <SectionHeading eyebrow="Progress Dashboard" title="你的紅酒修煉進度" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardStats.map((stat) => (
            <div
              key={stat.label}
              className="relative overflow-hidden rounded-xl border border-stone-200/10 bg-[#13151a] p-6"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
                    {stat.label}
                  </p>
                  <stat.icon className="h-4 w-4 text-amber-300" />
                </div>
                <p className="font-serif text-4xl text-stone-100">
                  {stat.value}
                  <span className="ml-1 font-sans text-sm text-slate-400">
                    {stat.suffix}
                  </span>
                </p>
                <p className="text-sm leading-6 text-slate-400">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {progress.totalRedNotes === 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-dashed border-amber-400/30 bg-amber-400/6 p-6">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.3em] text-amber-200/80">
                Start Your Journey
              </p>
              <p className="font-serif text-2xl text-stone-100">
                這張地圖還沒被點亮
              </p>
              <p className="max-w-2xl text-sm leading-7 text-slate-300">
                前往葡萄酒窖新增第一篇{" "}
                <code className="rounded-md bg-black/30 px-1.5 py-0.5 text-xs text-amber-100">
                  type: &quot;Red&quot;
                </code>{" "}
                的品飲筆記，記錄它的產區、品種與釀造法，
                對應的產區群、核心紅葡萄與釀造考點就會自動解鎖。
              </p>
            </div>
            <Link
              href="/wines"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-amber-300/22 bg-amber-400/8 px-5 py-2.5 text-sm text-amber-100 transition duration-200 hover:bg-amber-500/18 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
            >
              前往葡萄酒窖
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : null}
      </section>

      <WsetDualExplorer
        scenarios={businessScenarios}
        etiquetteSteps={sommelierEtiquetteSteps}
        regions={wsetRedRegions}
        winemakingTopics={wsetWinemakingTopics}
        progress={progress}
        wineTitlesBySlug={wineTitlesBySlug}
        cellarRegionHrefs={cellarRegionHrefs}
        cellarChannelHrefs={cellarChannelHrefs}
      />

      <WsetFlashcardDeck cards={wsetRedFlashcards} />

      <section className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/wines/picker"
          className="group rounded-xl border border-stone-200/10 bg-[#13151a] p-6 transition duration-200 hover:border-rose-400/20 hover:bg-rose-500/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
        >
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.3em] text-rose-200/80">
              Supermarket Shelf Picker
            </p>
            <h3 className="font-serif text-2xl text-stone-100">
              3 步超市貨架選酒器
            </h3>
            <p className="text-sm leading-7 text-slate-300">
              走進超市前先問三個問題，10 秒鎖定該看的酒標字樣與避雷清單。
            </p>
            <span className="inline-flex min-h-[44px] items-center gap-2 text-sm text-rose-100">
              開始選酒
              <ArrowRight className="h-4 w-4 transition duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>

        <Link
          href="/wines/grapes"
          className="group rounded-xl border border-stone-200/10 bg-[#13151a] p-6 transition duration-200 hover:border-rose-400/20 hover:bg-rose-500/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
        >
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.3em] text-rose-200/80">
              Grape Atlas
            </p>
            <h3 className="font-serif text-2xl text-stone-100">
              紅白葡萄口感圖鑑
            </h3>
            <p className="text-sm leading-7 text-slate-300">
              回到品種層級，查看各葡萄的酒體、酸度、單寧與香氣基準線。
            </p>
            <span className="inline-flex min-h-[44px] items-center gap-2 text-sm text-rose-100">
              前往葡萄指南
              <ArrowRight className="h-4 w-4 transition duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>

        <Link
          href="/wines#cellar-index"
          className="group rounded-xl border border-stone-200/10 bg-[#13151a] p-6 transition duration-200 hover:border-amber-400/20 hover:bg-amber-500/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
        >
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.3em] text-amber-200/80">
              Wine Cellar
            </p>
            <h3 className="font-serif text-2xl text-stone-100">
              回到葡萄酒窖
            </h3>
            <p className="text-sm leading-7 text-slate-300">
              查看全部品飲筆記與選酒指南，並讓新的紅酒筆記繼續點亮這張地圖。
            </p>
            <span className="inline-flex min-h-[44px] items-center gap-2 text-sm text-amber-100">
              回到葡萄酒窖
              <ArrowRight className="h-4 w-4 transition duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}
