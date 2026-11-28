import Link from "next/link";

import { ArrowRight } from "lucide-react";

const coverIndex = [
  {
    number: "01",
    title: "葡萄酒窖",
    description: "產區、年份、超市選酒器與 WSET 紅酒實戰地圖。",
    href: "/wines",
  },
  {
    number: "02",
    title: "烈酒圖鑑",
    description: "威士忌、泥煤、桶陳風味與酒廠筆記。",
    href: "/spirits",
  },
  {
    number: "03",
    title: "清酒紀行",
    description: "酒造、酒米、精米步合與日本酒度對照。",
    href: "/sakes",
  },
  {
    number: "04",
    title: "調酒實驗室",
    description: "比例、冰塊稀釋度、溫度控制與經典架構。",
    href: "/mixology",
  },
] as const;

export function HomeHero() {
  return (
    <section className="border-b border-stone-200/12 pb-10">
      <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        <div className="space-y-7">
          <p className="font-mono text-[11px] tracking-[0.3em] text-stone-500 uppercase">
            Amber Archive — Issue No. 01
          </p>

          <h1 className="max-w-3xl font-serif text-4xl leading-[1.14] tracking-[-0.01em] text-stone-50 sm:text-5xl lg:text-6xl">
            喝懂每一瓶酒，
            <br />
            從超市貨架到商務餐桌
          </h1>

          <p className="max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
            一份以產區、品種與結構為主軸的私人品飲檔案。
            收錄烈酒、葡萄酒、清酒與調酒筆記，並把常見的選酒判斷拆成可回查的實務工具。
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/wines/picker"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-rose-300/30 bg-rose-400/12 px-5 py-2.5 text-sm text-rose-50 transition duration-150 hover:border-rose-300/50 hover:bg-rose-400/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
            >
              3 步超市選酒器
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/wines/wset"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-stone-200/18 bg-[#13151a] px-5 py-2.5 text-sm text-stone-200 transition duration-150 hover:border-stone-200/35 hover:bg-[#171a21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
            >
              商務紅酒地圖
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="space-y-5">
          <p className="font-mono text-[11px] tracking-[0.24em] text-stone-500 uppercase">
            Archive Sections
          </p>

          <ul className="divide-y divide-stone-200/10 border-y border-stone-200/10">
            {coverIndex.map((item) => (
              <li key={item.number}>
                <Link
                  href={item.href}
                  className="group flex min-h-[44px] items-start gap-4 py-4 transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
                >
                  <span className="mt-0.5 font-mono text-[11px] tabular-nums tracking-[0.14em] text-stone-600">
                    {item.number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-lg leading-snug text-stone-100 transition duration-150 group-hover:text-amber-100">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs leading-6 text-stone-500">
                      {item.description}
                    </span>
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-stone-700 transition duration-150 group-hover:text-amber-200" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
