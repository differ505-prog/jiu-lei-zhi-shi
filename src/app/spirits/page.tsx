import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { CategoryHero } from "@/components/category-hero";
import { DrinkCard } from "@/components/drink-card";
import { getAllSpirits } from "@/lib/mdx";

export default async function SpiritsPage() {
  const spirits = await getAllSpirits();
  const featuredSpirit = spirits[0];

  return (
    <div className="space-y-10 pb-10">
      <CategoryHero
        eyebrow="烈酒檔案"
        title="烈酒圖鑑"
        description="聚焦威士忌、琴酒與其他烈酒的產區、桶型、酒精結構與個人品飲評分，收藏的酒跟著喝過的經驗一起累積。"
        hint="產區、桶型、風味輪廓"
        tone="amber"
      />

      {featuredSpirit ? (
        <section className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-xl border border-stone-200/10 bg-[#13151a] p-6 sm:p-8">
            <div className="space-y-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                Featured Archive
              </p>
              <div className="space-y-3">
                <h2 className="font-serif text-4xl text-stone-100">
                  {featuredSpirit.title}
                </h2>
                <p className="text-sm leading-7 text-slate-300 sm:text-base">
                  產區、桶型與喝過的記憶都寫在這頁，之後回頭看能對上當下的感覺。
                </p>
              </div>
              <Link
                href={`/spirits/${featuredSpirit.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-amber-300/20 bg-amber-400/8 px-4 py-2.5 text-sm text-amber-100 transition duration-150 hover:border-amber-300/40 hover:bg-amber-400/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                進入主打筆記
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <dl className="grid gap-px overflow-hidden rounded-xl border border-stone-200/10 bg-stone-200/10">
              <div className="bg-[#111318] px-5 py-4">
                <dt className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                  產區與酒精度
                </dt>
                <dd className="mt-1.5 font-mono tabular-nums text-sm text-stone-100">
                  {featuredSpirit.region} · {featuredSpirit.abv}
                </dd>
              </div>
              <div className="bg-[#111318] px-5 py-4">
                <dt className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                  桶型與風味關鍵字
                </dt>
                <dd className="mt-1.5 font-mono tabular-nums text-sm text-stone-100">
                  {featuredSpirit.cask_type.join(" · ")}
                </dd>
                <dd className="mt-1 text-xs leading-6 text-stone-500">
                  {featuredSpirit.flavor_profile.slice(0, 3).join("、")}
                </dd>
              </div>
            </dl>

            <div className="rounded-xl border border-stone-200/10 bg-[#111318] p-5">
              <p className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                酒廠與類型
              </p>
              <p className="mt-2 font-serif text-2xl text-stone-100">
                {featuredSpirit.type}
              </p>
              <p className="mt-2 text-sm leading-7 text-stone-400">
                {featuredSpirit.category}
              </p>
            </div>
          </div>
        </section>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {spirits.map((note) => (
          <DrinkCard key={note.slug} kind="spirits" note={note} />
        ))}
      </div>
    </div>
  );
}
