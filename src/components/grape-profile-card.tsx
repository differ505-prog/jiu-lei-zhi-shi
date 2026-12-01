import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { Tag } from "@/components/tag";
import type { GrapeVarietyProfile } from "@/types/content";

interface GrapeProfileCardProps {
  profile: GrapeVarietyProfile;
  /** 該品種在酒窖中實際對應的酒款筆數；為 0 時不輸出跨頁連結。 */
  cellarCount: number;
}

export function GrapeProfileCard({ profile, cellarCount }: GrapeProfileCardProps) {
  const hasBusinessBlock = Boolean(
    profile.businessPitch || profile.bestOccasions?.length,
  );
  const hasExamBlock = Boolean(
    profile.classicRegions?.length || profile.examTip,
  );
  const cellarHref = buildCellarHref(profile);

  return (
    <article
      id={profile.slug}
      className="rounded-xl border border-stone-200/10 bg-[#13151a] p-6"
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
            {cellarHref && cellarCount > 0 ? (
              <Link
                href={cellarHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-stone-200/20 text-sm text-stone-200 transition duration-150 hover:border-stone-200/45 hover:text-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                在酒窖查看此品種（{cellarCount}）
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : null}
          </div>
        </div>

        <div className="grid gap-3 rounded-lg border border-stone-200/10 bg-[#181b21] p-4 sm:grid-cols-2">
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
          <section className="space-y-4 rounded-xl border border-amber-300/20 bg-amber-400/6 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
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
          <section className="space-y-4 rounded-lg border border-stone-200/10 bg-[#181b21] p-5">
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
              <div className="space-y-2 rounded-lg border border-stone-200/10 bg-[#181b21] p-4">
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

/**
 * 產生連往葡萄酒窖品種篩選的網址。
 *
 * 品種名若同時列出兩個寫法（例如 `Syrah / Shiraz`），只取第一個，
 * 因為酒窖的品種篩選是單選，切成兩顆按鈕會讓讀者以為要挑一個名字。
 */
function buildCellarHref(profile: GrapeVarietyProfile): string | null {
  const primaryName = profile.name.split("/")[0].trim();

  if (!primaryName) {
    return null;
  }

  return `/wines?grape=${encodeURIComponent(primaryName)}#cellar-index`;
}
