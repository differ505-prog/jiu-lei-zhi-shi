import { CategoryHero } from "@/components/category-hero";
import { DrinkCard } from "@/components/drink-card";
import { SectionHeading } from "@/components/section-heading";
import { getAllWines } from "@/lib/mdx";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function WinesPage() {
  const wines = await getAllWines();
  const featuredWine = wines[0];
  const featuredIsGuide = featuredWine?.type === "Guide";

  const redCount = wines.filter((note) => note.type === "Red").length;
  const guideCount = wines.filter((note) => note.type === "Guide").length;
  const wineToolCount = 3;

  const cellarStats = [
    {
      label: "收錄篇數",
      value: String(wines.length).padStart(2, "0"),
      description: "紅酒、白酒、氣泡酒與選酒指南並存的完整清單。",
    },
    {
      label: "紅酒篇數",
      value: String(redCount).padStart(2, "0"),
      description: "每一篇都帶產區、品種與酒體結構欄位。",
    },
    {
      label: "紅酒工具",
      value: String(wineToolCount).padStart(2, "0"),
      description: "貨架選酒器、WSET 紅酒地圖與葡萄口感圖鑑。",
    },
    {
      label: "指南篇數",
      value: String(guideCount).padStart(2, "0"),
      description: "方法論層面的選酒框架，協助判讀評分與年份。",
    },
  ];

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
        description="從年份、國家、產區到葡萄品種與酒體結構，把每一瓶酒的風格輪廓整理成可回看、可比較的知識筆記。"
        hint="年份、國家、酒體結構"
        tone="wine"
      />

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Wine Knowledge"
          title="三條路線，一個酒窖"
          description="還在超市貨架前猶豫不決？用 3 步選酒器 10 秒鎖定不踩雷的酒款與酒標關鍵字；想快速上手點酒與飯局話術，走商務實戰地圖；想從品種結構打底，回到葡萄口感圖鑑。三條路線共用同一份品飲筆記與進度。"
        />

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
                用結構、酸度、單寧、香氣與搭餐方式，快速建立葡萄品種的辨識力。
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
                      ? "這篇目前作為葡萄酒區的主打閱讀，適合先建立評分門檻、樣本數與紅白酒評分差異的基本判讀框架，再回頭挑酒。"
                      : "這篇目前作為葡萄酒區的主打專題，適合讓讀者從單一酒款切入，理解南義風格、風乾葡萄法與餐搭邏輯如何一起成立。"}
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

          <div className="space-y-5">
            <dl className="grid gap-px overflow-hidden rounded-xl border border-stone-200/10 bg-stone-200/10 sm:grid-cols-2">
              {cellarStats.map((item) => (
                <div key={item.label} className="bg-[#13151a] px-5 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 font-mono text-2xl tabular-nums text-stone-100">
                    {item.value}
                  </dd>
                  <dd className="mt-1.5 text-xs leading-6 text-stone-500">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>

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
          </div>
        </section>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {wines.map((note) => (
          <DrinkCard key={note.slug} kind="wines" note={note} />
        ))}
      </div>
    </div>
  );
}
