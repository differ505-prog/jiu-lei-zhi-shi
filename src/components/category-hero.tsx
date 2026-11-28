import { ArrowUpRight } from "lucide-react";

import { Tag } from "@/components/tag";

interface CategoryHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  hint: string;
  tone?: "amber" | "wine" | "rice" | "slate";
}

const accentMap = {
  amber: "bg-amber-300/70",
  wine: "bg-rose-400/70",
  rice: "bg-stone-300/60",
  slate: "bg-slate-300/60",
} as const;

export function CategoryHero({
  eyebrow,
  title,
  description,
  hint,
  tone = "amber",
}: CategoryHeroProps) {
  return (
    <section className="border-b border-stone-200/12 pb-8">
      <div className={`h-px w-16 ${accentMap[tone]}`} />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
        <div className="space-y-5">
          <Tag tone={tone}>{eyebrow}</Tag>
          <h1 className="max-w-3xl font-serif text-4xl leading-[1.15] tracking-[-0.01em] text-stone-100 sm:text-5xl">
            {title}
          </h1>
          <p className="max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
            {description}
          </p>
        </div>

        <div className="flex items-end border-t border-stone-200/10 pt-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <p className="font-mono text-[11px] leading-6 tracking-[0.18em] text-stone-500 uppercase">
            {hint}
          </p>
        </div>
      </div>
      <div className="mt-8 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-stone-600">
        <ArrowUpRight className="h-3.5 w-3.5" />
        <span>Amber Archive</span>
      </div>
    </section>
  );
}
