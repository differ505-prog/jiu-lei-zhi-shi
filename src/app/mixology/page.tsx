import { CategoryHero } from "@/components/category-hero";
import { DrinkCard } from "@/components/drink-card";
import { getAllMixology } from "@/lib/mdx";

export default async function MixologyPage() {
  const notes = await getAllMixology();

  return (
    <div className="space-y-10 pb-10">
      <CategoryHero
        eyebrow="調酒實驗室"
        title="調酒實驗室"
        description="記錄比例、器材、冰塊融水與出杯節奏，照著做就能調出穩定風味。"
        hint="技巧、平衡與出杯"
        tone="slate"
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {notes.map((note) => (
          <DrinkCard key={note.slug} kind="mixology" note={note} />
        ))}
      </div>
    </div>
  );
}
