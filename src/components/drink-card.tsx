import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { Tag } from "@/components/tag";
import { getLatestWinePurchase } from "@/lib/wine-catalog";
import type { MixologyNote, SakeNote, SpiritNote, WineNote } from "@/types/content";

type DrinkCardProps =
  | {
      kind: "spirits";
      note: SpiritNote;
    }
  | {
      kind: "wines";
      note: WineNote;
      /** 目前篩選中的通路；指定後卡片只顯示該通路的價格紀錄。 */
      activeChannel?: string;
    }
  | {
      kind: "sakes";
      note: SakeNote;
    }
  | {
      kind: "mixology";
      note: MixologyNote;
    };

const toneMap = {
  spirits: "amber" as const,
  wines: "wine" as const,
  sakes: "rice" as const,
  mixology: "slate" as const,
};

const accentBarMap = {
  spirits: "bg-amber-300/60",
  wines: "bg-rose-400/60",
  sakes: "bg-stone-300/50",
  mixology: "bg-slate-300/50",
} as const;

interface CardConfig {
  href: string;
  eyebrow: string;
  title: string;
  subline: string;
  meta: Array<{
    label: string;
    value: string;
  }>;
  tags: string[];
  /** 酒款卡上的評分與通路價摘要，任一項皆可能缺席。 */
  priceLine?: {
    rating?: string;
    price?: string;
  };
  media?:
    | {
        kind: "image";
        src: string;
        alt: string;
        eyebrow: string;
        title: string;
      }
    | {
        kind: "panel";
        eyebrow: string;
        title: string;
        description: string;
      };
}

export function DrinkCard(props: DrinkCardProps) {
  const config = buildCardContent(props);

  return (
    <Link
      href={config.href}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone-200/10 bg-[#13151a] transition duration-150 hover:border-stone-200/28 hover:bg-[#171a21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
    >
      <div className={`h-0.5 w-full ${accentBarMap[props.kind]}`} />

      <div className="flex flex-1 flex-col space-y-4 p-5">
        {config.media ? (
          <div className="overflow-hidden rounded-lg border border-stone-200/10 bg-[#181b21]">
            {config.media.kind === "image" ? (
              <div className="relative aspect-[4/5]">
                <Image
                  src={config.media.src}
                  alt={config.media.alt}
                  fill
                  sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-500 group-hover:saturate-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d10] via-[#0c0d10]/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-stone-400 uppercase">
                    {config.media.eyebrow}
                  </p>
                  <p className="mt-1.5 font-serif text-xl leading-snug text-stone-50">
                    {config.media.title}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 px-5 py-6">
                <p className="font-mono text-[10px] tracking-[0.2em] text-stone-400 uppercase">
                  {config.media.eyebrow}
                </p>
                <p className="font-serif text-xl leading-snug text-stone-100">
                  {config.media.title}
                </p>
                <p className="text-sm leading-7 text-slate-300">
                  {config.media.description}
                </p>
              </div>
            )}
          </div>
        ) : null}

        <div className="flex items-start justify-between gap-4">
          <Tag tone={toneMap[props.kind]}>{config.eyebrow}</Tag>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-stone-600 transition duration-150 group-hover:text-amber-200" />
        </div>

        <div className="space-y-2">
          <h3 className="font-serif text-2xl leading-tight text-stone-100">
            {config.title}
          </h3>
          <p className="text-sm leading-7 text-slate-300">{config.subline}</p>
        </div>

        {config.priceLine?.rating || config.priceLine?.price ? (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-stone-200/10 py-2.5">
            {config.priceLine.rating ? (
              <span className="font-mono text-sm tabular-nums text-amber-200">
                {config.priceLine.rating}
              </span>
            ) : null}
            {config.priceLine.price ? (
              <span className="font-mono text-sm tabular-nums text-stone-300">
                {config.priceLine.price}
              </span>
            ) : null}
          </div>
        ) : null}

        <dl className="grid gap-px overflow-hidden rounded-lg border border-stone-200/10 bg-stone-200/10 sm:grid-cols-2">
          {config.meta.map((item) => (
            <div
              key={`${item.label}-${item.value}`}
              className="bg-[#13151a] px-4 py-3"
            >
              <dt className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                {item.label}
              </dt>
              <dd className="mt-1 font-mono tabular-nums text-sm text-stone-100">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-1.5">
          {config.tags.map((item) => (
            <Tag key={item} tone={toneMap[props.kind]}>
              {item}
            </Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}

function buildCardContent(props: DrinkCardProps): CardConfig {
  if (props.kind === "spirits") {
    return {
      href: `/spirits/${props.note.slug}`,
      eyebrow: props.note.type,
      title: props.note.title,
      subline: `${props.note.category}・${props.note.region}`,
      meta: [
        { label: "地區", value: props.note.region },
        { label: "酒精度", value: props.note.abv },
      ],
      tags: props.note.flavor_profile.slice(0, 3),
    };
  }

  if (props.kind === "wines") {
    const isGuide = props.note.type === "Guide";

    return {
      href: `/wines/${props.note.slug}`,
      eyebrow: isGuide ? "Wine Guide" : props.note.type,
      title: props.note.title,
      subline: isGuide
        ? `${props.note.vintage}・${props.note.region}`
        : `${props.note.region}・${props.note.country}`,
      meta: [
        isGuide
          ? { label: "主題", value: props.note.body }
          : { label: "年份", value: props.note.vintage },
        isGuide
          ? { label: "範圍", value: props.note.country }
          : { label: "國家", value: props.note.country },
      ],
      priceLine: isGuide
        ? undefined
        : buildWinePriceLine(props.note, props.activeChannel),
      tags: isGuide
        ? props.note.flavor_profile.slice(0, 3)
        : props.note.grape_variety.slice(0, 3),
      media: props.note.cover_image
        ? {
            kind: "image",
            src: props.note.cover_image,
            alt: props.note.cover_image_alt ?? props.note.title,
            eyebrow: isGuide ? "Wine Guide" : props.note.region,
            title: props.note.title,
          }
        : isGuide
          ? {
              kind: "panel",
              eyebrow: "Selection Framework",
              title: "從評分讀出真正的購買價值",
              description:
                "把樣本數、酒種偏誤與年份波動拆開來看，讓高分不再只是情緒指標。",
            }
          : undefined,
    };
  }

  if (props.kind === "sakes") {
    return {
      href: `/sakes/${props.note.slug}`,
      eyebrow: props.note.category,
      title: props.note.title,
      subline: `${props.note.brewery}・${props.note.prefecture}`,
      meta: [
        { label: "精米步合", value: props.note.seimaibuai },
        { label: "產地", value: props.note.prefecture },
      ],
      tags: props.note.tags.slice(0, 3),
    };
  }

  return {
    href: `/mixology/${props.note.slug}`,
    eyebrow: props.note.category,
    title: props.note.title,
    subline: `${props.note.difficulty} 難度，聚焦結構與手法節奏。`,
    meta: [
      { label: "難度", value: props.note.difficulty },
      { label: "器材", value: `${props.note.equipment_needed.length} 項` },
    ],
    tags: props.note.tags.slice(0, 3),
  };
}

/**
 * 組出酒款卡上的評分與通路價摘要。
 *
 * 價格必須取「同一筆紀錄」的通路與價位，不可混用不同通路的資料，
 * 否則會出現「酒專 NT$1150」配上「好市多」這種張冠李戴的標示。
 * 沒有價格紀錄時仍保留評分，只省略價格欄位。
 */
function buildWinePriceLine(
  note: WineNote,
  activeChannel?: string,
): { rating?: string; price?: string } | undefined {
  const purchase = getLatestWinePurchase(note, activeChannel);

  const priceText = purchase
    ? `${purchase.channel} NT$${purchase.price.toLocaleString("en-US")}`
    : undefined;

  const ratingText = note.my_rating ? `評分 ${note.my_rating}` : undefined;

  if (!ratingText && !priceText) {
    return undefined;
  }

  return { rating: ratingText, price: priceText };
}
