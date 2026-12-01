"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  GraduationCap,
  Lock,
  Sparkles,
  Utensils,
  Wine,
} from "lucide-react";
import { toast } from "sonner";

import { Tag } from "@/components/tag";
import type {
  BusinessScenarioCard,
  WsetEtiquetteStep,
  WsetProgressSummary,
  WsetRedRegionCard,
  WsetWinemakingCard,
} from "@/types/content";

interface WsetDualExplorerProps {
  scenarios: BusinessScenarioCard[];
  etiquetteSteps: WsetEtiquetteStep[];
  regions: WsetRedRegionCard[];
  winemakingTopics: WsetWinemakingCard[];
  progress: WsetProgressSummary;
  wineTitlesBySlug: Record<string, string>;
  /** 各產區群對應的酒窖通路篩選入口，點擊後直接跳到對應酒款。 */
  cellarRegionHrefs?: Record<string, string>;
  /** 通路篩選入口，例如 `{ "好市多": "/wines?channel=好市多" }`。 */
  cellarChannelHrefs?: Record<string, string>;
}

type ExplorerMode = "business" | "exam";

export function WsetDualExplorer({
  scenarios,
  etiquetteSteps,
  regions,
  winemakingTopics,
  progress,
  wineTitlesBySlug,
  cellarRegionHrefs = {},
  cellarChannelHrefs = {},
}: WsetDualExplorerProps) {
  const [activeScenarioId, setActiveScenarioId] = useState(
    scenarios[0]?.id ?? "",
  );
  const [mode, setMode] = useState<ExplorerMode>("business");
  const [copyState, setCopyState] = useState<
    "idle" | "copied" | "unsupported"
  >("idle");

  const activeScenario =
    scenarios.find((item) => item.id === activeScenarioId) ?? scenarios[0];

  const unlockedRegionCount = Object.keys(progress.unlockedRegionIds).length;
  const unlockedWinemakingCount = Object.keys(
    progress.unlockedWinemakingIds,
  ).length;

  // 酒窖的通路入口只列出「真的有價格紀錄」的通路，避免點進去空蕩蕩。
  const channelEntries = Object.entries(cellarChannelHrefs).map(
    ([label, href]) => ({ label: `${label}通路酒款`, href }),
  );

  // 複製狀態需在 2 秒後自動復原，避免按鈕文字長時間停在「已複製」。
  useEffect(() => {
    if (copyState === "idle") {
      return;
    }
    const timer = window.setTimeout(() => setCopyState("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const handleCopyScript = async () => {
    if (!activeScenario) {
      return;
    }
    try {
      if (
        typeof navigator === "undefined" ||
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== "function"
      ) {
        setCopyState("unsupported");
        toast.error("無法自動複製，請長按文字選取");
        return;
      }
      await navigator.clipboard.writeText(activeScenario.tableScript);
      setCopyState("copied");
      toast.success("已複製話術");
    } catch {
      setCopyState("unsupported");
      toast.error("無法自動複製，請長按文字選取");
    }
  };

  return (
    <div className="space-y-10">
      {/* 區塊 A：30 秒商務飯局速查 */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.35em] text-amber-300/80">
              30-Second Briefing
            </p>
            <h3 className="font-serif text-3xl text-stone-50 sm:text-4xl">
              30 秒商務飯局速查
            </h3>
            <p className="max-w-2xl text-sm leading-7 text-slate-300">
              先選場景，直接拿走「點什麼、怎麼說、怎麼倒酒」的最短路徑；
              每一場景都附上對應的 WSET 專業理由，臨場不必臨時組織語言。
            </p>
          </div>
          <Tag tone="wine">{scenarios.length} 種常見場景</Tag>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="商務場景切換">
          {scenarios.map((scenario) => {
            const isActive = scenario.id === activeScenario?.id;
            return (
              <button
                key={scenario.id}
                type="button"
                role="tab"
                id={`scenario-tab-${scenario.id}`}
                aria-controls={`scenario-panel-${scenario.id}`}
                aria-selected={isActive}
                onClick={() => setActiveScenarioId(scenario.id)}
                className={`min-h-[44px] rounded-full border px-4 py-2.5 text-sm transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 ${
                  isActive
                    ? "border-rose-400/40 bg-rose-500/15 text-rose-50"
                    : "border-white/10 bg-white/6 text-slate-300 hover:border-white/20 hover:bg-white/10"
                }`}
              >
                {scenario.title}
              </button>
            );
          })}
        </div>

        {activeScenario ? (
          <div
            id={`scenario-panel-${activeScenario.id}`}
            role="tabpanel"
            aria-labelledby={`scenario-tab-${activeScenario.id}`}
            tabIndex={0}
            className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            <div className="space-y-5 rounded-xl border border-stone-200/10 bg-[#13151a] p-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag tone="amber">{activeScenario.subtitle}</Tag>
                </div>
                <h4 className="font-serif text-2xl text-stone-100">
                  {activeScenario.title}
                </h4>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <InfoBlock
                  icon={Wine}
                  label="推薦葡萄"
                  items={activeScenario.recommendedGrapes}
                  tone="wine"
                />
                <InfoBlock
                  icon={BookOpen}
                  label="酒單關鍵字"
                  items={activeScenario.menuKeywords}
                  tone="slate"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2 rounded-lg border border-stone-200/10 bg-[#181b21] p-4">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                    適飲溫度
                  </p>
                  <p className="font-serif text-xl text-stone-100">
                    {activeScenario.servingTemp}
                  </p>
                </div>
                <div className="space-y-2 rounded-lg border border-stone-200/10 bg-[#181b21] p-4">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                    醒酒建議
                  </p>
                  <p className="text-sm leading-7 text-slate-300">
                    {activeScenario.decantingGuide}
                  </p>
                </div>
              </div>

              <div className="space-y-3 rounded-lg border border-amber-300/18 bg-amber-400/6 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-amber-200/80">
                    可直接照唸的話術
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyScript}
                    aria-live="polite"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-amber-300/22 bg-amber-400/8 px-4 py-2.5 text-xs tracking-[0.16em] text-amber-100 uppercase transition duration-150 hover:bg-amber-500/18 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
                  >
                    {copyState === "copied" ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copyState === "copied"
                      ? "已複製"
                      : copyState === "unsupported"
                        ? "請長按選取"
                        : "複製話術"}
                  </button>
                </div>
                <p className="text-sm leading-7 text-amber-50/90">
                  「{activeScenario.tableScript}」
                </p>
              </div>

              <div className="space-y-2 rounded-2xl border border-rose-400/20 bg-rose-500/8 p-4">
                <p className="text-[11px] uppercase tracking-[0.25em] text-rose-200/80">
                  避雷提醒
                </p>
                <p className="text-sm leading-7 text-rose-50/85">
                  {activeScenario.avoidNote}
                </p>
              </div>

              {channelEntries.length ? (
                <div className="space-y-3 border-t border-stone-200/10 pt-5">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                    照這場景去酒窖挑
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {channelEntries.map((entry) => (
                      <Link
                        key={entry.label}
                        href={entry.href}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-stone-200/15 bg-[#181b21] px-4 py-2 text-sm text-stone-200 transition duration-150 hover:border-stone-200/35 hover:text-stone-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
                      >
                        {entry.label}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="space-y-4">
              <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-slate-500">
                <Utensils className="h-3.5 w-3.5" />
                侍酒與試酒禮儀速查
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {etiquetteSteps.map((step) => (
                  <div
                    key={step.step}
                    className="space-y-3 rounded-lg border border-stone-200/10 bg-[#181b21] p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-lg text-amber-300">
                        {step.step}
                      </span>
                      <p className="text-sm text-stone-100">{step.title}</p>
                    </div>
                    <p className="text-sm leading-7 text-slate-300">
                      {step.businessAction}
                    </p>
                    <p className="text-xs leading-6 text-slate-500">
                      <span className="text-slate-400">WSET 理由：</span>
                      {step.wsetReason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <EmptyState
            title="尚無商務場景資料"
            description="目前尚未建立商務飯局速查場景，請先回到葡萄酒窖瀏覽其他紅酒知識。"
            href="/wines"
            cta="回到葡萄酒窖"
          />
        )}
      </section>

      {/* 區塊 B：WSET 紅酒雙視角圖譜 */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.35em] text-rose-200/80">
              Dual Perspective Map
            </p>
            <h3 className="font-serif text-3xl text-stone-50 sm:text-4xl">
              WSET 紅酒雙視角圖譜
            </h3>
            <p className="max-w-2xl text-sm leading-7 text-slate-300">
              同一份知識庫的兩種讀法：切到「商場實戰」看怎麼點、怎麼說、怎麼搭；
              切到「WSET 考照」看因果機制與考點關鍵字。
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-full border border-stone-200/10 bg-[#181b21] p-1"
            role="group"
            aria-label="視角切換"
          >
            <ModeButton
              active={mode === "business"}
              onClick={() => setMode("business")}
              label="商場實戰"
            />
            <ModeButton
              active={mode === "exam"}
              onClick={() => setMode("exam")}
              label="WSET 考照"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Tag tone="wine">
            已點亮產區 {unlockedRegionCount} / {regions.length}
          </Tag>
          <Tag tone="amber">
            已點亮釀造 {unlockedWinemakingCount} / {winemakingTopics.length}
          </Tag>
          <Tag tone="slate">已記錄紅酒 {progress.totalRedNotes} 篇</Tag>
        </div>

        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
            六大經典紅酒產區群
          </p>
          {regions.length ? (
            <div className="grid gap-5 xl:grid-cols-2">
              {regions.map((region) => {
                const unlocked = progress.unlockedRegionIds[region.id] ?? [];
                return (
                  <RegionCard
                    key={region.id}
                    region={region}
                    mode={mode}
                    unlockedSlugs={unlocked}
                    wineTitlesBySlug={wineTitlesBySlug}
                    cellarHref={cellarRegionHrefs[region.id]}
                  />
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="尚未建立經典產區資料"
              description="產區卡資料尚未匯入，目前無法顯示六大紅酒產區群的商場訊號與 WSET 因果鏈。"
              href="/wines"
              cta="回到葡萄酒窖"
            />
          )}
        </div>

        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
            WSET L2 四大核心釀造工藝
          </p>
          {winemakingTopics.length ? (
            <div className="grid gap-5 xl:grid-cols-2">
              {winemakingTopics.map((topic) => {
                const unlocked = progress.unlockedWinemakingIds[topic.id] ?? [];
                return (
                  <WinemakingCard
                    key={topic.id}
                    topic={topic}
                    mode={mode}
                    unlockedSlugs={unlocked}
                    wineTitlesBySlug={wineTitlesBySlug}
                  />
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="尚未建立釀造工藝資料"
              description="釀造卡資料尚未匯入，目前無法顯示浸皮、橡木桶、風乾法與瓶陳四大工藝的機制說明。"
              href="/wines"
              cta="回到葡萄酒窖"
            />
          )}
        </div>
      </section>
    </div>
  );
}

function ModeButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-[44px] rounded-full px-4 py-2.5 text-xs tracking-[0.18em] uppercase transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 ${
        active
          ? "bg-rose-500/20 text-rose-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          : "text-slate-400 hover:text-stone-100"
      } active:scale-[0.98]`}
    >
      {label}
    </button>
  );
}

function InfoBlock({
  icon: Icon,
  label,
  items,
  tone,
}: {
  icon: typeof Wine;
  label: string;
  items: string[];
  tone: "wine" | "slate";
}) {
  return (
    <div className="space-y-2 rounded-lg border border-stone-200/10 bg-[#181b21] p-4">
      <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-slate-500">
        <Icon className="h-3.5 w-3.5" />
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

function UnlockBadge({ count }: { count: number }) {
  if (count > 0) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/22 bg-amber-400/8 px-3 py-1 text-[11px] tracking-[0.18em] text-amber-200 uppercase">
        <CheckCircle2 className="h-3.5 w-3.5" />
        已品飲解鎖 {count}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200/10 bg-[#13151a] px-3 py-1 text-[11px] tracking-[0.18em] text-slate-500 uppercase">
      <Lock className="h-3.5 w-3.5" />
      尚未解鎖
    </span>
  );
}

function RegionCard({
  region,
  mode,
  unlockedSlugs,
  wineTitlesBySlug,
  cellarHref,
}: {
  region: WsetRedRegionCard;
  mode: ExplorerMode;
  unlockedSlugs: string[];
  wineTitlesBySlug: Record<string, string>;
  cellarHref?: string;
}) {
  const isBusiness = mode === "business";

  return (
    <article className="space-y-4 rounded-xl border border-stone-200/10 bg-[#13151a] p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Tag tone="wine">{region.country}</Tag>
            <Tag tone="slate">{region.climate}</Tag>
          </div>
          <h4 className="font-serif text-2xl text-stone-100">{region.name}</h4>
        </div>
        <UnlockBadge count={unlockedSlugs.length} />
      </div>

      <div className="space-y-2">
        <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
          關鍵品種
        </p>
        <div className="flex flex-wrap gap-1.5">
          {region.keyGrapes.map((grape) => (
            <Tag key={grape} tone="wine">
              {grape}
            </Tag>
          ))}
        </div>
      </div>

      {isBusiness ? (
        <div className="space-y-3">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
              菜單訊號
            </p>
            <div className="flex flex-wrap gap-1.5">
              {region.menuSignals.map((signal) => (
                <Tag key={signal} tone="amber">
                  {signal}
                </Tag>
              ))}
            </div>
          </div>
          <div className="space-y-2 rounded-lg border border-amber-300/18 bg-amber-400/6 p-4">
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-amber-200/80">
              <Sparkles className="h-3.5 w-3.5" />
              商場話術
            </p>
            <p className="text-sm leading-7 text-amber-50/90">
              {region.businessPitch}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
              最佳場合
            </p>
            <p className="text-sm leading-7 text-slate-300">
              {region.bestOccasions.join("・")}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="space-y-2 rounded-lg border border-stone-200/10 bg-[#181b21] p-4">
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-slate-500">
              <GraduationCap className="h-3.5 w-3.5" />
              考點因果鏈
            </p>
            <p className="text-sm leading-7 text-slate-300">
              {region.examCausality}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
              考點關鍵字
            </p>
            <div className="flex flex-wrap gap-1.5">
              {region.examKeywords.map((keyword) => (
                <Tag key={keyword} tone="amber">
                  {keyword}
                </Tag>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 產區入口在兩種視角下都顯示，WSET 考點模式也能直接回到對應酒款。 */}
      {cellarHref ? (
        <Link
          href={cellarHref}
          className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-stone-200/20 text-sm text-stone-200 transition duration-150 hover:border-stone-200/45 hover:text-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
        >
          在酒窖查看這個產區群的酒款
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      ) : null}

      {unlockedSlugs.length ? (
        <div className="space-y-2 border-t border-white/8 pt-4">
          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
            對應品飲筆記
          </p>
          <div className="flex flex-wrap gap-2">
            {unlockedSlugs.map((slug) => (
              <Link
                key={slug}
                href={`/wines/${slug}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-rose-300/22 bg-rose-400/8 px-4 py-2 text-xs text-rose-100 transition duration-150 hover:bg-rose-500/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                {wineTitlesBySlug[slug] ?? slug}
                <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}

function WinemakingCard({
  topic,
  mode,
  unlockedSlugs,
  wineTitlesBySlug,
}: {
  topic: WsetWinemakingCard;
  mode: ExplorerMode;
  unlockedSlugs: string[];
  wineTitlesBySlug: Record<string, string>;
}) {
  const isBusiness = mode === "business";

  return (
    <article className="space-y-4 rounded-xl border border-stone-200/10 bg-[#13151a] p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Tag tone="amber">{topic.englishTerm}</Tag>
          </div>
          <h4 className="font-serif text-2xl text-stone-100">{topic.title}</h4>
        </div>
        <UnlockBadge count={unlockedSlugs.length} />
      </div>

      {isBusiness ? (
        <div className="space-y-3">
          <div className="space-y-2 rounded-lg border border-amber-300/18 bg-amber-400/6 p-4">
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-amber-200/80">
              <Sparkles className="h-3.5 w-3.5" />
              業務記憶點
            </p>
            <p className="text-sm leading-7 text-amber-50/90">
              {topic.businessTakeaway}
            </p>
          </div>
          <div className="space-y-2 rounded-lg border border-stone-200/10 bg-[#181b21] p-4">
            <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
              桌上怎麼說
            </p>
            <p className="text-sm leading-7 text-slate-300">
              「{topic.tableScript}」
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="space-y-2 rounded-lg border border-stone-200/10 bg-[#181b21] p-4">
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-slate-500">
              <GraduationCap className="h-3.5 w-3.5" />
              釀造機制
            </p>
            <p className="text-sm leading-7 text-slate-300">
              {topic.examMechanism}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
              對香氣的影響
            </p>
            <div className="flex flex-wrap gap-1.5">
              {topic.aromaImpact.map((impact) => (
                <Tag key={impact} tone="amber">
                  {impact}
                </Tag>
              ))}
            </div>
          </div>
        </div>
      )}

      {unlockedSlugs.length ? (
        <div className="space-y-2 border-t border-white/8 pt-4">
          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
            對應品飲筆記
          </p>
          <div className="flex flex-wrap gap-2">
            {unlockedSlugs.map((slug) => (
              <Link
                key={slug}
                href={`/wines/${slug}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-rose-300/22 bg-rose-400/8 px-4 py-2 text-xs text-rose-100 transition duration-150 hover:bg-rose-500/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
              >
                {wineTitlesBySlug[slug] ?? slug}
                <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}

function EmptyState({
  title,
  description,
  href,
  cta,
}: {
  title: string;
  description: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="space-y-4 rounded-xl border border-dashed border-stone-200/20 bg-[#181b21] p-8 text-center">
      <p className="font-serif text-2xl text-stone-100">{title}</p>
      <p className="mx-auto max-w-md text-sm leading-7 text-slate-400">
        {description}
      </p>
      <Link
        href={href}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rose-300/22 bg-rose-400/8 px-5 py-2.5 text-sm text-rose-100 transition duration-150 hover:bg-rose-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
      >
        {cta}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
