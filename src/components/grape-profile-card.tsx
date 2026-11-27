import { Tag } from "@/components/tag";
import type { GrapeVarietyProfile } from "@/types/content";

interface GrapeProfileCardProps {
  profile: GrapeVarietyProfile;
}

export function GrapeProfileCard({ profile }: GrapeProfileCardProps) {
  const hasBusinessBlock = Boolean(
    profile.businessPitch || profile.bestOccasions?.length,
  );
  const hasExamBlock = Boolean(
    profile.classicRegions?.length || profile.examTip,
  );

  return (
    <article
      id={profile.slug}
      className="rounded-[1.85rem] border border-white/10 bg-white/6 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.26)] backdrop-blur-xl"
    >
      <div className="space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="wine">{profile.category}</Tag>
            {profile.wsetLevel ? (
              <Tag tone="amber">WSET {profile.wsetLevel}</Tag>
            ) : null}
            {profile.climate ? (
              <Tag tone="slate">{profile.climate}</Tag>
            ) : null}
            {profile.aliases.map((alias) => (
              <Tag key={alias} tone="slate">
                {alias}
              </Tag>
            ))}
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-3xl text-stone-100">{profile.name}</h3>
            <p className="text-sm leading-7 text-rose-100/80">
              常見中文／別名：{profile.aliases.join("、")}
            </p>
            <p className="text-sm leading-7 text-slate-300">{profile.summary}</p>
          </div>
        </div>

        <div className="grid gap-3 rounded-[1.4rem] border border-white/8 bg-black/20 p-4 sm:grid-cols-2">
          <Stat label="酒體" value={profile.body} />
          <Stat label="酸度" value={profile.acidity} />
          {profile.tannin ? <Stat label="單寧" value={profile.tannin} /> : null}
          <Stat label="香氣強度" value={profile.aromaticIntensity} />
        </div>

        <section className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
            代表風味
          </p>
          <div className="flex flex-wrap gap-2">
            {profile.signatureFlavors.map((flavor) => (
              <Tag key={flavor} tone="wine">
                {flavor}
              </Tag>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
            口感印象
          </p>
          <p className="text-sm leading-7 text-slate-300">{profile.texture}</p>
        </section>

        <section className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
            風格辨識
          </p>
          <ul className="space-y-2 text-sm leading-7 text-slate-300">
            {profile.styleNotes.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
            適合搭配
          </p>
          <div className="flex flex-wrap gap-2">
            {profile.bestFor.map((item) => (
              <Tag key={item} tone="rice">
                {item}
              </Tag>
            ))}
          </div>
        </section>

        {hasBusinessBlock ? (
          <section className="space-y-4 rounded-[1.4rem] border border-amber-400/20 bg-amber-500/8 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <p className="text-[11px] uppercase tracking-[0.3em] text-amber-300/80">
              商場一句話
            </p>
            {profile.businessPitch ? (
              <p className="text-sm leading-7 text-amber-50/90">
                「{profile.businessPitch}」
              </p>
            ) : null}
            {profile.bestOccasions?.length ? (
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.25em] text-slate-400">
                  適用商務情境
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.bestOccasions.map((occasion) => (
                    <Tag key={occasion} tone="amber">
                      {occasion}
                    </Tag>
                  ))}
                </div>
              </div>
            ) : null}
          </section>
        ) : null}

        {hasExamBlock ? (
          <section className="space-y-4 rounded-[1.4rem] border border-white/8 bg-black/20 p-5">
            <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
              WSET 經典產區與考點
            </p>
            {profile.classicRegions?.length ? (
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                  經典產區
                </p>
                <ul className="space-y-2 text-sm leading-7 text-slate-300">
                  {profile.classicRegions.map((region) => (
                    <li key={region}>- {region}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {profile.examTip ? (
              <div className="space-y-2 rounded-2xl border border-white/8 bg-white/4 p-4">
                <p className="text-[11px] uppercase tracking-[0.25em] text-amber-300/80">
                  考點提示
                </p>
                <p className="text-sm leading-7 text-slate-300">
                  {profile.examTip}
                </p>
              </div>
            ) : null}
          </section>
        ) : null}
      </div>
    </article>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
        {label}
      </p>
      <p className="text-sm text-stone-100">{value}</p>
    </div>
  );
}
