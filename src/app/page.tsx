import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { DrinkCard } from "@/components/drink-card";
import { HomeHero } from "@/components/home-hero";
import { SectionHeading } from "@/components/section-heading";
import { getLatestNotesByCategory } from "@/lib/mdx";

const editorialHighlights = [
  {
    number: "01",
    href: "/wines/picker",
    eyebrow: "Wine Tool",
    title: "3 步超市貨架選酒器",
    description:
      "依餐點、預算與口感三題，10 秒鎖定不踩雷的酒款與酒標關鍵字。",
  },
  {
    number: "02",
    href: "/wines/wset",
    eyebrow: "Business × WSET",
    title: "商務實戰 × WSET 紅酒地圖",
    description:
      "飯局點酒情境、侍酒禮儀與 SAT 考點，依品飲筆記自動累積進度。",
  },
  {
    number: "03",
    href: "/wines/rocca-parelli-appassimento",
    eyebrow: "Wine Story",
    title: "南義 Appassimento 酒款解析",
    description: "從風乾葡萄工藝切入，理解高 CP 值日常酒為何迷人。",
  },
] as const;

export default async function Home() {
  const latest = await getLatestNotesByCategory(2);

  return (
    <div className="space-y-16 pb-12">
      <HomeHero />

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Editorial Selection"
          title="實戰精選索引"
          description="三條最常被使用的動線：從超市選酒、到商務餐桌、再到單一瓶酒的完整解析。"
        />

        <ul className="divide-y divide-stone-200/10 border-y border-stone-200/10">
          {editorialHighlights.map((item) => (
            <li key={item.number}>
              <Link
                href={item.href}
                className="group flex min-h-[44px] items-start gap-4 py-5 transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                <span className="mt-1 font-mono text-[11px] tabular-nums tracking-[0.14em] text-stone-600">
                  {item.number}
                </span>
                <span className="min-w-0 flex-1 space-y-1.5">
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                    {item.eyebrow}
                  </span>
                  <span className="block font-serif text-xl leading-snug text-stone-100 transition duration-150 group-hover:text-amber-100">
                    {item.title}
                  </span>
                  <span className="block text-sm leading-7 text-stone-500">
                    {item.description}
                  </span>
                </span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-stone-700 transition duration-150 group-hover:text-amber-200" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="最新筆記"
          title="各分類最新筆記"
          description="四條內容主線同步更新，讓你從首頁就能快速切入最新的品飲紀錄與知識整理。"
        />

        <div className="space-y-12">
          <div className="space-y-5">
            <div className="flex items-end justify-between gap-4 border-b border-stone-200/10 pb-3">
              <h3 className="font-serif text-2xl text-stone-100">烈酒圖鑑</h3>
              <Link
                href="/spirits"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-amber-200 transition duration-150 hover:text-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                查看全部
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {latest.spirits.map((note) => (
                <DrinkCard key={note.slug} kind="spirits" note={note} />
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-end justify-between gap-4 border-b border-stone-200/10 pb-3">
              <h3 className="font-serif text-2xl text-stone-100">葡萄酒窖</h3>
              <Link
                href="/wines"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-amber-200 transition duration-150 hover:text-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                查看全部
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {latest.wines.map((note) => (
                <DrinkCard key={note.slug} kind="wines" note={note} />
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-end justify-between gap-4 border-b border-stone-200/10 pb-3">
              <h3 className="font-serif text-2xl text-stone-100">清酒紀行</h3>
              <Link
                href="/sakes"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-amber-200 transition duration-150 hover:text-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                查看全部
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {latest.sakes.map((note) => (
                <DrinkCard key={note.slug} kind="sakes" note={note} />
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-end justify-between gap-4 border-b border-stone-200/10 pb-3">
              <h3 className="font-serif text-2xl text-stone-100">調酒實驗室</h3>
              <Link
                href="/mixology"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-amber-200 transition duration-150 hover:text-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                查看全部
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {latest.mixology.map((note) => (
                <DrinkCard key={note.slug} kind="mixology" note={note} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
