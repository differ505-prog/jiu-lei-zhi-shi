import { CategoryHero } from "@/components/category-hero";
import { GrapeProfileCard } from "@/components/grape-profile-card";
import { SectionHeading } from "@/components/section-heading";
import { getGroupedGrapeVarieties } from "@/data/grape-varieties";
import { getAllWines } from "@/lib/mdx";
import { getWineCatalogFacets } from "@/lib/wine-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "紅白葡萄品種口感圖鑑 | Amber Archive",
  description:
    "整理常見紅白葡萄的酒體、酸度、單寧、香氣方向與餐搭建議，並串聯酒窖實飲酒款。",
};

export default async function WineGrapesPage() {
  const { reds, whites } = getGroupedGrapeVarieties();
  const wines = await getAllWines();
  const facets = getWineCatalogFacets(wines);

  /**
   * 每一種葡萄在酒窖中實際對應的酒款筆數。
   *
   * 葡萄圖鑑收錄 14 個品種，但酒窖只收錄部分品種。若直接對所有品種都輸出
   * 「在酒窖查看此品種」連結，讀者點下去只會看到空結果，因此這裡先比對實際數量，
   * 只有真的有酒款的品種才輸出連結。
   */
  const cellarCountByGrape = new Map<string, number>();

  for (const facet of facets.grapes) {
    cellarCountByGrape.set(facet.value.toLowerCase(), facet.count);
  }

  const getCellarCount = (profileName: string) => {
    const primaryName = profileName.split("/")[0].trim().toLowerCase();

    return cellarCountByGrape.get(primaryName) ?? 0;
  };

  return (
    <div className="space-y-12 pb-10">
      <CategoryHero
        eyebrow="葡萄品種指南"
        title="各種葡萄的口感知識"
        description="常見紅白葡萄拆成喝得出來的語言：酒體、酸度、單寧、香氣方向與餐搭建議。"
        hint="風味、結構、搭餐"
        tone="wine"
      />

      <section className="space-y-8">
        <SectionHeading eyebrow="Red Grapes" title={`紅葡萄（${reds.length}）`} />
        <div className="grid gap-5 xl:grid-cols-2">
          {reds.map((profile) => (
            <GrapeProfileCard
              key={profile.slug}
              profile={profile}
              cellarCount={getCellarCount(profile.name)}
            />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading eyebrow="White Grapes" title={`白葡萄（${whites.length}）`} />
        <div className="grid gap-5 xl:grid-cols-2">
          {whites.map((profile) => (
            <GrapeProfileCard
              key={profile.slug}
              profile={profile}
              cellarCount={getCellarCount(profile.name)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
