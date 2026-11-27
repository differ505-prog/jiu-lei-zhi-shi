import Link from "next/link";

import { ArrowUpRight, Award, Briefcase, Quote } from "lucide-react";

import { Tag } from "@/components/tag";
import { getSatLevelIndex } from "@/lib/wset-progress";
import type { WineNote, WsetSatProfile } from "@/types/content";

interface WineSatCardProps {
  note: WineNote;
}

const SAT_DIMENSIONS: Array<{
  key: keyof Pick<
    WsetSatProfile,
    "acidity" | "tannin" | "alcohol" | "body" | "finish"
  >;
  label: string;
}> = [
  { key: "acidity", label: "酸度 Acidity" },
  { key: "tannin", label: "單寧 Tannin" },
  { key: "alcohol", label: "酒精度 Alcohol" },
  { key: "body", label: "酒體 Body" },
  { key: "finish", label: "尾韻 Finish" },
];

export function WineSatCard({ note }: WineSatCardProps) {
  const { business_pitch: businessPitch, occasion, wset } = note;

  if (!businessPitch && !occasion?.length && !wset) {
    return null;
  }

  const sat = wset?.sat;
  const hasBusinessPanel = Boolean(
    businessPitch || occasion?.length || wset?.exam_keywords?.length,
  );
  const hasSatPanel = Boolean(sat);
  const isSplitLayout = hasBusinessPanel && hasSatPanel;

  return (
    <section
      className={`grid gap-5 ${
        isSplitLayout ? "lg:grid-cols-[0.92fr_1.08fr]" : ""
      }`}
    >
      {hasBusinessPanel ? (
        <div className="relative overflow-hidden rounded-[1.85rem] border border-amber-400/20 bg-amber-500/8 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.26)] backdrop-blur-xl">
          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-amber-500/12 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-200/30 to-transparent" />

          <div className="relative space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Tag tone="amber">商務飯局介紹卡</Tag>
              {wset?.level ? <Tag tone="slate">WSET {wset.level}</Tag> : null}
            </div>

            {businessPitch ? (
              <blockquote className="space-y-3">
                <Quote className="h-5 w-5 text-amber-300/70" />
                <p className="font-serif text-xl leading-9 text-amber-50/95">
                  {businessPitch}
                </p>
              </blockquote>
            ) : null}

            {occasion?.length ? (
              <div className="space-y-3">
                <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-amber-200/80">
                  <Briefcase className="h-3.5 w-3.5" />
                  適用商務情境
                </p>
                <div className="flex flex-wrap gap-2">
                  {occasion.map((item) => (
                    <Tag key={item} tone="amber">
                      {item}
                    </Tag>
                  ))}
                </div>
              </div>
            ) : null}

            {wset?.exam_keywords?.length ? (
              <div className="space-y-3 rounded-2xl border border-white/8 bg-black/20 p-4">
                <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
                  考點關鍵字
                </p>
                <div className="flex flex-wrap gap-2">
                  {wset.exam_keywords.map((keyword) => (
                    <Tag key={keyword} tone="rice">
                      {keyword}
                    </Tag>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {hasSatPanel && sat ? (
        <div className="rounded-[1.85rem] border border-white/10 bg-white/6 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.26)] backdrop-blur-xl">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Tag tone="wine">WSET SAT 結構量尺</Tag>
              {sat.quality_level ? (
                <Tag tone="slate">{sat.quality_level}</Tag>
              ) : null}
            </div>

            <div className="space-y-4">
              {SAT_DIMENSIONS.map((dimension) => {
                const level = sat[dimension.key];
                const index = getSatLevelIndex(level);

                return (
                  <div key={dimension.key} className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[11px] uppercase tracking-[0.25em] text-slate-400">
                        {dimension.label}
                      </p>
                      <p className="text-xs text-stone-100">{level}</p>
                    </div>
                    <SatScale index={index} />
                  </div>
                );
              })}
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <AromaGroup
                label="一級香氣"
                tone="wine"
                items={sat.primary_aromas}
              />
              <AromaGroup
                label="二級香氣"
                tone="amber"
                items={sat.secondary_aromas ?? []}
              />
              <AromaGroup
                label="三級香氣"
                tone="slate"
                items={sat.tertiary_aromas ?? []}
              />
            </div>

            <Link
              href="/wines/wset"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-5 py-2.5 text-sm text-rose-100 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-500/15 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
            >
              <Award className="h-4 w-4" />
              前往 WSET 紅酒修煉地圖
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function SatScale({ index }: { index: number }) {
  return (
    <div
      className="flex gap-1.5"
      role="img"
      aria-label={`量尺等級 ${index}，共 5 格`}
    >
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className={`h-2 flex-1 rounded-full transition duration-200 ${
            step <= index
              ? "bg-rose-400/70 shadow-[0_0_12px_rgba(251,113,133,0.35)]"
              : "bg-white/10"
          }`}
        />
      ))}
    </div>
  );
}

function AromaGroup({
  label,
  items,
  tone,
}: {
  label: string;
  items: string[];
  tone: "wine" | "amber" | "slate";
}) {
  if (!items.length) {
    return null;
  }

  return (
    <div className="space-y-2 rounded-2xl border border-white/8 bg-black/20 p-4">
      <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <Tag key={item} tone={tone}>
            {item}
          </Tag>
        ))}
      </div>
    </div>
  );
}
