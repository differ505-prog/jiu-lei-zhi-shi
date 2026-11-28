import { CategoryHero } from "@/components/category-hero";
import { GrapeProfileCard } from "@/components/grape-profile-card";
import { SectionHeading } from "@/components/section-heading";
import { getGroupedGrapeVarieties } from "@/data/grape-varieties";

export default function WineGrapesPage() {
  const { reds, whites } = getGroupedGrapeVarieties();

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
            <GrapeProfileCard key={profile.slug} profile={profile} />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading eyebrow="White Grapes" title={`白葡萄（${whites.length}）`} />
        <div className="grid gap-5 xl:grid-cols-2">
          {whites.map((profile) => (
            <GrapeProfileCard key={profile.slug} profile={profile} />
          ))}
        </div>
      </section>
    </div>
  );
}
