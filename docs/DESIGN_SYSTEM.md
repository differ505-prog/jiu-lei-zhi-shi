# Amber Archive 設計系統規範（Design System）

本文件自動整理自 `src/app/globals.css`、`src/app/layout.tsx` 與 `src/components/*`，所有新頁面與元件必須嚴格遵守本規範以維持「深色夜讀策展酒窖」品牌一致性。

---

## 1. 色彩系統（60 / 30 / 10 原則）

| 角色 | Token / Tailwind 類別 | 數值 / 說明 |
| :--- | :--- | :--- |
| **主背景（60%）** | `--background` | `#0f1115`（極深冷炭黑，搭配低飽和徑向酒紅與琥珀光暈） |
| **主要文字** | `--foreground` / `text-stone-100` | `#f5f1ea`（溫潤暖象牙白，避免純白刺眼） |
| **次要文字** | `--muted-foreground` / `text-slate-300` / `text-slate-400` | `#98a2b3`（內文與副標，確保高可讀性） |
| **靜態標籤 / 眉標** | `text-slate-500` / `text-rose-200/80` / `text-amber-300/80` | 大寫 `tracking-[0.25em] ~ [0.35em]` |
| **卡片容器（30%）** | `bg-white/6` + `border-white/10` + `backdrop-blur-xl` | 霧面玻璃主容器 |
| **次級內嵌區塊** | `bg-black/20` + `border-white/8` | 資料格、量尺容器、提示框 |
| **葡萄酒主題強調（10%）** | `border-rose-400/20 bg-rose-500/10 text-rose-100 / text-rose-200` | 葡萄酒窖、WSET 紅酒與互動 CTA |
| **品牌金琥珀強調** | `border-amber-400/25 bg-amber-500/10 text-amber-200` | 商場亮點、WSET 級數與已解鎖徽章 |
| **清酒 / 餐搭中性強調** | `border-stone-300/20 bg-stone-200/10 text-stone-200` | `Tag tone="rice"` |

---

## 2. 字體排印（Typography）

- **襯線標題字體（`font-serif`）**：`Playfair Display`（`--font-playfair`），用於主標、頁面標題、卡片標題、數據強調。
  - Hero 主標：`font-serif text-4xl sm:text-5xl text-stone-100`
  - 區塊標題：`font-serif text-3xl sm:text-4xl text-stone-50 tracking-[0.02em]`
  - 卡片標題：`font-serif text-2xl sm:text-3xl text-stone-100`
- **內文字體（`font-sans`）**：`Noto Sans TC`（`--font-noto-sans-tc`）。
  - 正文：`text-sm leading-7 text-slate-300 sm:text-base`
  - 眉標（Eyebrow）：`text-[11px] uppercase tracking-[0.28em] ~ [0.35em]`

---

## 3. 間距網格、圓角與陰影（4px / 8px 網格）

- **版心寬度**：`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **垂直節奏**：區塊間距 `space-y-8` / `space-y-10` / `space-y-12`（32px / 40px / 48px）；卡片內距 `p-5` / `p-6` / `sm:p-8`（20px / 24px / 32px）。
- **圓角規範**：
  - Hero / 主專題卡：`rounded-[2rem]`
  - 標準卡片：`rounded-[1.75rem]` 或 `rounded-[1.85rem]`
  - 內嵌資料框：`rounded-[1.4rem]` 或 `rounded-2xl`
  - 按鈕與標籤：`rounded-full`
- **陰影與光澤**：深色柔和陰影 `shadow-[0_20px_80px_rgba(0,0,0,0.26)]`，頂部可加細微高光線 `h-px bg-gradient-to-r from-transparent via-white/25 to-transparent`。

---

## 4. 互動與無障礙標準（商業上市級）

- **觸控目標**：所有可點擊按鈕、切換 Tab、翻卡控制項高度至少 `min-h-[44px]`（或 `py-2.5 px-4` 以上），確保手機版單手操作不誤觸。
- **焦點與狀態回饋**：所有互動元件必須提供 `hover:`、`active:` 與 `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60`。
- **鍵盤操作**：Tab 切換、翻卡與篩選支援標準 `<button type="button">` 與 `aria-pressed` / `aria-expanded` / `aria-selected`。
- **空狀態與邊界**：無符合筆記或無進度時，提供明確中文引導文案與導向 CTA（如連往 `/wines` 或切換篩選），禁止白屏或死連結。
- **可複用現有元件**：優先複用 `CategoryHero`、`SectionHeading`、`Tag`、`ContentMetaGrid`、`DrinkCard`。
