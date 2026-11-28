import { CategoryHero } from "@/components/category-hero";
import { SakeCatalog } from "@/components/sake-catalog";
import { getAllSakes } from "@/lib/mdx";

export default async function SakesPage() {
  const sakes = await getAllSakes();

  return (
    <div className="space-y-10 pb-10">
      <CategoryHero
        eyebrow="清酒紀行"
        title="清酒紀行"
        description="按酒造、酒米、精米步合與日本酒度整理清酒筆記，可直接依類型篩選。"
        hint="支援類型篩選"
        tone="rice"
      />

      <SakeCatalog notes={sakes} />
    </div>
  );
}
