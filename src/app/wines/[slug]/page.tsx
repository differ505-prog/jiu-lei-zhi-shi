import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { ContentMetaGrid } from "@/components/content-meta-grid";
import { MarkdownArticle } from "@/components/markdown-article";
import { Tag } from "@/components/tag";
import { WineSatCard } from "@/components/wine-sat-card";
import { getAllWines, getWineBySlug } from "@/lib/mdx";

interface WineDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const wines = await getAllWines();
  return wines.map((note) => ({ slug: note.slug }));
}

export default async function WineDetailPage({ params }: WineDetailPageProps) {
  const { slug } = await params;
  const note = await getWineBySlug(slug);

  if (!note) {
    notFound();
  }

  const isGuide = note.type === "Guide";

  const metaItems = isGuide
    ? [
        { label: "類型", value: "Wine Guide" },
        { label: "框架", value: note.vintage },
        { label: "資料來源", value: note.region },
        { label: "適用範圍", value: note.country },
        { label: "主題焦點", value: note.grape_variety.join("、") },
        { label: "使用情境", value: note.sweetness },
        { label: "閱讀重點", value: note.body },
        { label: "編輯評分", value: note.my_rating },
        { label: "收錄日期", value: note.tasting_date },
      ]
    : [
        { label: "類型", value: note.type },
        { label: "年份", value: note.vintage },
        { label: "產區", value: note.region },
        { label: "國家", value: note.country },
        { label: "葡萄品種", value: note.grape_variety.join("、") },
        { label: "甜度", value: note.sweetness },
        { label: "酒體", value: note.body },
        { label: "個人評分", value: note.my_rating },
        { label: "品飲日期", value: note.tasting_date },
      ];

  return (
    <div className="space-y-10 pb-10">
      <section className="space-y-5 border-b border-stone-200/12 pb-8">
        <Tag tone="wine">{isGuide ? "Wine Guide" : note.type}</Tag>
        <div className="space-y-3">
          <h1 className="font-serif text-4xl tracking-[-0.01em] text-stone-100 sm:text-5xl">
            {note.title}
          </h1>
          <p className="max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
            {isGuide
              ? `${note.region} 數據視角，聚焦 ${note.country} 的消費者評分邏輯，主軸涵蓋 ${note.grape_variety.join("、")}，閱讀重點包括 ${note.flavor_profile.join("、")}。`
              : `${note.region}，${note.country}。年份 ${note.vintage}，以 ${note.grape_variety.join("、")} 為主軸，風味輪廓為 ${note.flavor_profile.join("、")}。`}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {note.tags.map((item) => (
            <Tag key={item} tone="wine">
              {item}
            </Tag>
          ))}
        </div>
      </section>

      {note.cover_image ? (
        <section className="grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
          <div className="mx-auto w-full max-w-[240px] overflow-hidden rounded-lg border border-stone-200/10 bg-[#13151a] sm:max-w-[280px]">
            <Image
              src={note.cover_image}
              alt={note.cover_image_alt ?? note.title}
              width={900}
              height={1200}
              className="h-auto w-full object-cover"
              priority
            />
          </div>

          <ContentMetaGrid items={metaItems} />
        </section>
      ) : (
        <ContentMetaGrid items={metaItems} />
      )}

      <WineSatCard note={note} />

      <section className="space-y-5 border-t border-stone-200/10 pt-8">
        <p className="font-mono text-[11px] tracking-[0.24em] text-stone-500 uppercase">
          延伸閱讀
        </p>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/wines/grapes"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-rose-300/25 bg-rose-400/8 px-4 py-2.5 text-sm text-rose-100 transition duration-150 hover:border-rose-300/45 hover:bg-rose-400/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            前往葡萄指南
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/wines/picker"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-stone-200/18 bg-[#13151a] px-4 py-2.5 text-sm text-stone-200 transition duration-150 hover:border-stone-200/35 hover:bg-[#171a21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            3 步超市貨架選酒器
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/wines/wset"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-stone-200/18 bg-[#13151a] px-4 py-2.5 text-sm text-stone-200 transition duration-150 hover:border-stone-200/35 hover:bg-[#171a21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            商務實戰 × WSET 紅酒地圖
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <MarkdownArticle content={note.content} />
    </div>
  );
}
