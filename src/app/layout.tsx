import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Noto_Sans_TC,
  Noto_Serif_TC,
  Playfair_Display,
} from "next/font/google";
import { Toaster } from "sonner";

import { SiteHeader } from "@/components/site-header";
import type { SearchIndexItem } from "@/components/command-search";
import { grapeVarieties } from "@/data/grape-varieties";
import {
  getAllMixology,
  getAllSakes,
  getAllSpirits,
  getAllWines,
} from "@/lib/mdx";

import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const notoSansTc = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  subsets: ["latin"],
  display: "swap",
});

const notoSerifTc = Noto_Serif_TC({
  variable: "--font-noto-serif-tc",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amber Archive | 私人品飲檔案與選酒實務索引",
  description:
    "收錄烈酒、葡萄酒、清酒與調酒的私人品飲檔案，結合台灣超市貨架選酒器與 WSET 商務紅酒實戰地圖。",
};

/**
 * 組裝全站檢索索引。
 *
 * 內容全部來自實際資料層（品飲筆記、葡萄品種檔）與既有工具路由，
 * 不寫死任何假數據或展示用條目。
 */
async function buildSearchIndex(): Promise<SearchIndexItem[]> {
  const [wines, spirits, sakes, mixology] = await Promise.all([
    getAllWines(),
    getAllSpirits(),
    getAllSakes(),
    getAllMixology(),
  ]);

  const toolItems: SearchIndexItem[] = [
    {
      id: "tool-picker",
      title: "3 步超市貨架選酒器",
      subtitle: "依餐點、預算與口感 10 秒鎖定不踩雷酒款",
      href: "/wines/picker",
      group: "快速工具",
      keywords: "選酒 超市 全聯 好市多 貨架 picker",
    },
    {
      id: "tool-wset",
      title: "商務實戰 × WSET 紅酒地圖",
      subtitle: "飯局點酒情境、侍酒禮儀與 SAT 考點",
      href: "/wines/wset",
      group: "快速工具",
      keywords: "wset sat 考照 侍酒 商務 餐桌",
    },
    {
      id: "tool-grapes",
      title: "紅白葡萄口感圖鑑",
      subtitle: "品種結構、酸度、單寧與香氣基準線",
      href: "/wines/grapes",
      group: "快速工具",
      keywords: "葡萄 品種 圖鑑 grapes 結構",
    },
  ];

  const wineItems: SearchIndexItem[] = wines.map((note) => ({
    id: `wine-${note.slug}`,
    title: note.title,
    subtitle: [note.region, note.country, note.vintage].filter(Boolean).join(" · "),
    href: `/wines/${note.slug}`,
    group: "葡萄酒",
    keywords: [...note.grape_variety, ...note.tags].join(" "),
  }));

  const grapeItems: SearchIndexItem[] = grapeVarieties.map((grape) => ({
    id: `grape-${grape.slug}`,
    title: `${grape.name}（${grape.aliases[0] ?? grape.category}）`,
    subtitle: grape.classicRegions?.length
      ? grape.classicRegions.slice(0, 2).join(" · ")
      : `${grape.category} · ${grape.signatureFlavors.slice(0, 3).join("、")}`,
    href: `/wines/grapes#${grape.slug}`,
    group: "葡萄品種",
    keywords: [
      grape.category,
      ...grape.aliases,
      ...grape.signatureFlavors,
      grape.climate ?? "",
      ...(grape.classicRegions ?? []),
    ].join(" "),
  }));

  const spiritItems: SearchIndexItem[] = spirits.map((note) => ({
    id: `spirit-${note.slug}`,
    title: note.title,
    subtitle: [note.category, note.region, note.abv].filter(Boolean).join(" · "),
    href: `/spirits/${note.slug}`,
    group: "烈酒",
    keywords: [...note.cask_type, ...note.flavor_profile, ...note.tags].join(" "),
  }));

  const sakeItems: SearchIndexItem[] = sakes.map((note) => ({
    id: `sake-${note.slug}`,
    title: note.title,
    subtitle: [note.prefecture, note.seimaibuai, note.abv]
      .filter(Boolean)
      .join(" · "),
    href: `/sakes/${note.slug}`,
    group: "清酒",
    keywords: [note.brewery, note.rice_variety, ...note.tags].join(" "),
  }));

  const mixologyItems: SearchIndexItem[] = mixology.map((note) => ({
    id: `mixology-${note.slug}`,
    title: note.title,
    subtitle: [note.category, note.difficulty].filter(Boolean).join(" · "),
    href: `/mixology/${note.slug}`,
    group: "調酒",
    keywords: [...note.equipment_needed, ...note.tags].join(" "),
  }));

  return [
    ...toolItems,
    ...wineItems,
    ...grapeItems,
    ...spiritItems,
    ...sakeItems,
    ...mixologyItems,
  ];
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchItems = await buildSearchIndex();

  return (
    <html
      lang="zh-Hant"
      className={`${playfair.variable} ${notoSansTc.variable} ${notoSerifTc.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)]">
        <div className="flex min-h-screen flex-col">
          <SiteHeader searchItems={searchItems} />
          <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            {children}
          </main>
          <footer className="border-t border-stone-200/10">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-stone-500 sm:px-6 lg:px-8">
              <p className="font-serif text-base text-stone-200">
                Amber Archive
              </p>
              <p>私人品飲檔案與選酒實務索引</p>
            </div>
          </footer>
        </div>

        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            className:
              "border border-stone-200/15 bg-[#16181e] text-stone-100 font-sans",
          }}
        />
      </body>
    </html>
  );
}
