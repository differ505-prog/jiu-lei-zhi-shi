---

## 1. 反 AI 禁令（Impeccable Rules）

以下寫法一律禁止出現在本專案任何檔案：

| 禁令 | 禁用寫法 | 正確做法 |
| :--- | :--- | :--- |
| 彩色發光球 | `blur-3xl` 搭配 `bg-rose-500/10`、`bg-amber-500/10` 等光暈 div | 純色底 `#0c0d10` + 單一極低飽和暖光 |
| 漸層覆蓋 | `from-rose-500/18 via-fuchsia-300/6` | 霧面實底 `bg-[#13151a]` |
| 巨大玻璃泡泡 | `rounded-[2rem]` 以上 + `backdrop-blur-xl` + `shadow-[0_32px_120px]` | `rounded-xl` + `border border-stone-200/10` + 極輕陰影 |
| 三層卡片嵌套 | 外層玻璃卡包內層玻璃卡包內層玻璃卡 | 單層卡片 + 內嵌區塊改用 `bg-[#181b21]` |
| 浮動彈跳 | `hover:-translate-y-1.5`、`hover:-translate-y-0.5` | 邊框顯影 `hover:border-stone-200/28` |
| AI 自言自語 | `Markdown`、`MDX`、`深色閱讀優先`、`偏精品雜誌感`、`足夠性感` | 具體描述酒款、產區與使用情境 |
| 假數據卡 | 寫死的 `Archive: 4`、`Reading: Dark`、`Focus: MDX` | 從資料層即時計算的真實統計 |
| 萬用圓膠囊標籤 | 所有標籤都用 `rounded-full` | 報刊分類細籤 `rounded-sm` |

---

## 2. 色彩系統（暖黑紙感 60 / 30 / 10）

| 角色 | Token / 類別 | 說明 |
| :--- | :--- | :--- |
| 主背景（60%） | `--background: #0c0d10` | 暖黑紙感底色 |
| 霧面卡片（30%） | `--surface-card: #13151a` / `bg-[#13151a]` | 實底卡片，不再使用玻璃透明 |
| 內嵌細線區 | `--surface-elevated: #181b21` / `bg-[#181b21]` | 資料格與量尺容器 |
| 帳冊表格 | `bg-[#111318]` | 規格帳冊外層 |
| 印刷細線 | `border-stone-200/10`（一般）/ `border-stone-200/12`（強調） | 1px Hairline Rules |
| 酒紅點綴 | `--accent-wine: #b84a5e` / `#9f3548` | 佔比 < 10% |
| 琥珀金點綴 | `--accent-amber: #c89b54` | 佔比 < 10% |
| 主要文字 | `text-stone-100` | 暖象牙白 |
| 次要文字 | `text-slate-300` / `text-slate-400` | 內文與副標 |

---

## 3. 字體排印（真中文襯線 + 等寬酒標數字）

- **中文主標（`font-serif`）**：`Noto Serif TC` 搭配 `Playfair Display`
  - `--font-serif: var(--font-playfair), var(--font-noto-serif-tc), Georgia, serif;`
  - Hero 主標：`font-serif text-4xl sm:text-5xl text-stone-100`
  - 章節標題：`font-serif tracking-[-0.01em] text-stone-100`
- **內文（`font-sans`）**：`Noto Sans TC`
- **等寬酒標數字（`font-mono`）**：`JetBrains Mono`
  - `--font-mono: var(--font-jetbrains-mono), ui-monospace, monospace;`
  - 年份、ABV、評分、溫度、價位帶、步驟編號（`01`–`04`）與 SAT 刻度一律 `font-mono tabular-nums`
- **眉標（Eyebrow）**：`font-mono text-[11px] tracking-[0.22em] text-stone-400`

---

## 4. 間距、圓角與表面

- **版心寬度**：`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **垂直節奏**：`space-y-8` / `space-y-10` / `space-y-12`（32 / 40 / 48px）；卡片內距 `p-5` / `p-6` / `sm:p-8`
- **圓角收斂**：
  - 分類細籤：`rounded-sm`
  - 卡片：`rounded-lg` / `rounded-xl`
  - 內嵌資料框：`rounded-lg`
  - 按鈕：`rounded-md` / `rounded-lg`
- **表面**：一律霧面實底，禁止 `backdrop-blur` 玻璃泡泡
- **陰影**：極輕 `shadow-[0_1px_0_rgba(255,255,255,0.03)]` 或不使用
- **分欄**：以 1px 細線（`border-stone-200/10`）分隔，取代卡片套卡片

---

## 5. 互動與微互動

- **觸控目標**：所有可點擊項目至少 `min-h-[44px]`
- **過渡時長**：一律 `< 200ms` 的克制 `ease-out`，禁止彈跳與大幅位移
- **回饋方式**：邊框顯影 `hover:border-stone-200/28`、按壓縮放 `active:scale-[0.98]`
- **焦點**：`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60`
- **禁用**：`hover:-translate-y-1.5` 等浮動彈跳

---

## 6. 通知與指令盤

- **Toast**：統一使用 `sonner` 的 `toast.success()` / `toast.error()`，禁止自製按鈕文字閃爍
- **指令盤**：統一使用 `cmdk`，`⌘K` / `Ctrl+K` 開啟，`Esc` 關閉

---

## 7. 可複用元件

`CategoryHero`、`SectionHeading`、`Tag`、`ContentMetaGrid`、`DrinkCard`、`CommandSearch`。
新增頁面一律優先複用既有元件，不得另建同類卡片。
