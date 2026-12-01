# Task Archive：方案 A+「商務實戰 × WSET 紅酒雙視角架構」

- **結案日期**：2026-11-28
- **最終驗收輪次**：Round 2
- **最終成熟度總分**：**9.4 / 10.0**（五維度：1.9 / 1.9 / 1.9 / 1.8 / 1.9，零上市紅線）
- **靜態建置驗證**：`npx tsc --noEmit`、`npm run lint`、`npm run test -- --run`（15/15 通過）、`npm run build`（23/23 靜態頁生成）全數通過。

## 已完成並驗收通過之任務紀錄

- [x] **Step 1：擴充紅酒與 WSET 核心型別定義**（`src/types/content.ts`）
  - 新增 `WsetScaleLevel`, `WsetBodyLevel`, `WsetFinishLevel`, `WsetSatProfile`, `WineWsetMetadata` 與 6 組課程／進度模型型別，並以可選欄位擴充 `WineNote` 與 `GrapeVarietyProfile`。
- [x] **Step 2：補齊 WSET 8 大紅葡萄資料與卡片商務／考點區塊**（`src/data/grape-varieties.ts`, `src/components/grape-profile-card.tsx`）
  - 補齊 7 支既有紅葡萄並新增 `Grenache / Garnacha` 湊齊 WSET L2 8 大核心紅葡萄；Round 2 修正全部 WSET 產區、氣候、香氣與商場情境準確性。
- [x] **Step 3：建立 WSET 紅酒與商務實戰靜態知識庫**（`src/data/wset-red-wine.ts`）
  - 建立 4 種商務場景、4 步侍酒禮儀、6 大紅酒產區群、4 大釀造工藝與 12 題雙視角翻卡；Round 2 修正 SAT/TCA 定義、移除寬鬆國家比對詞與錯別字。
- [x] **Step 4：實作品飲筆記與 WSET 進度自動連動邏輯與單元測試**（`src/lib/wset-progress.ts`, `src/lib/wset-progress.test.ts`）
  - 實作 `getSatLevelIndex()` 與 `computeWsetRedProgress()`，Round 2 補強顯式 `region_id` / `winemaking_ids` 精準隔離與 12 條 Vitest 測試（全專案共 15/15 通過）。
- [x] **Step 5：升級紅酒筆記 frontmatter 並整合 SAT × 商務介紹卡元件**（`content/wines/rocca-parelli-appassimento.md`, `src/components/wine-sat-card.tsx`, `src/app/wines/[slug]/page.tsx`）
  - 補齊南義風乾紅酒之商務話術、SAT 五維量尺與正確一／二／三級香氣歸類，並支援單側缺資料版面自適應。
- [x] **Step 6：建立「雙視角探索器」與「30 秒翻卡複習」互動元件**（`src/components/wset-dual-explorer.tsx`, `src/components/wset-flashcard-deck.tsx`）
  - 完成商務速查 Tab、一鍵複製話術、商場／WSET 考照雙視角切換、已解鎖筆記連動、空狀態防呆、>= 44px 觸控標準與無衝突鍵盤快捷鍵（←/→/Space/Enter/Esc）。
- [x] **Step 7：建立 `/wines/wset` 專屬頁面並串接葡萄酒窖首頁入口**（`src/app/wines/wset/page.tsx`, `src/app/wines/page.tsx`）
  - 完成 `/wines/wset` SEO `metadata`、4 格修煉進度儀表板（含核心紅葡萄解鎖統計）、零筆記引導橫幅，並於 `/wines` 建立雙入口知識卡片組。
- [x] **Step 8：全專案靜態總檢、離線建置驗證與遠端 Git 推送交付**
  - 完成全套靜態檢查與安全推送至遠端分支。

---

# Task Archive：方案 1「3 步單手超市貨架選酒器（`/wines/picker`）」

- **結案日期**：2026-11-28
- **最終驗收輪次**：Round 2
- **最終成熟度總分**：**9.5 / 10.0**（五維度：1.9 / 1.9 / 1.9 / 1.9 / 1.9，零上市紅線）
- **靜態建置驗證**：`npx tsc --noEmit`、`npm run lint`、`npm run test -- --run`（29/29 通過）、`npm run build`（24/24 靜態頁生成）全數通過。

## 已完成並驗收通過之任務紀錄

- [x] **Step 1：定義貨架選酒器核心型別**（`src/types/content.ts`）
  - 新增 `ShelfOccasionId`, `ShelfBudgetId`, `ShelfPalateId`, `ShelfOption`, `ShelfPickerProfile`, `ShelfWineMatch`, `ShelfBudgetRule`, `ShelfPickerResult`。
- [x] **Step 2：建立台灣超市紅酒貨架決策資料集**（`src/data/shelf-picker.ts`）
  - 建立 4 場景 × 3 預算通路 × 3 口感選項、3 檔避雷與 Vivino 門檻規則及 12 組 WSET 紅酒原型；Round 2 清除簡體字與語病、修正 Barolo 適用情境與老年份醒酒、移除低價酒標詞與寬鬆國家比對字。
- [x] **Step 3：實作貨架選酒決策引擎與單元測試**（`src/lib/shelf-picker.ts`, `src/lib/shelf-picker.test.ts`）
  - 實作 `resolveShelfRecommendation()` 預算優先穩定評分引擎與 14 條 Vitest 測試（含 36 組合窮舉、Chianti 不誤連南義筆記與怕澀安全牌絕不推 Barolo 回歸測試）。
- [x] **Step 4：建立 3 步單手貨架選酒器互動元件**（`src/components/shelf-wine-picker.tsx`）
  - 實作大字酒標關鍵字帶、首選／備案獨立複製回饋、非遮擋摘要列與 `#shelf-scan-result` 一鍵跳轉、3/4 欄對齊 `StepGroup`、避雷卡、Vivino 門檻與酒窖相近酒款連動。
- [x] **Step 5：建立 `/wines/picker` 頁面並串接 `/wines` 與 `/wines/wset` 入口**（`src/app/wines/picker/page.tsx`, `src/app/wines/page.tsx`, `src/app/wines/wset/page.tsx`）
  - 完成 `/wines/picker` SEO `metadata` 與完整三路線入口頁（`md:grid-cols-3` 全幅版面），打通 `/wines` ↔ `/wines/picker` ↔ `/wines/wset` ↔ `/wines/grapes`。
- [x] **Step 6：全專案靜態總檢、離線建置驗證與遠端 Git 推送交付**
  - 完成全套靜態檢查與安全推送至遠端分支。

---

# Task Archive：全站去 AI 感升級（Editorial Cellar v2.0）

- **結案日期**：2026-11-28
- **最終驗收輪次**：Round 2
- **最終成熟度總分**：**9.5 / 10.0**（五維度：1.9 / 1.9 / 1.9 / 1.9 / 1.9，零上市紅線）
- **搭配 GitHub 開源專案**：`emilkowalski/sonner`、`pacocoursey/cmdk`、`pbakaus/impeccable`、`emilkowalski/skills`、`Liftof/editorial-ui`
- **靜態建置驗證**：`npx tsc --noEmit`、`npm run lint`、`npm run test -- --run`（29/29 通過）、`npm run build`（24/24 靜態頁生成）全數通過。

## 已完成並驗收通過之任務紀錄

- [x] **Step 1：安裝 `sonner` 與 `cmdk` 並升級 Anti-AI 設計系統文件**（`package.json`, `docs/DESIGN_SYSTEM.md`）
- [x] **Step 2：升級全站字體排印（`Noto Serif TC` + `JetBrains Mono`）、紙感底紋、`Sonner` Toast 與 SEO Meta**（`src/app/layout.tsx`, `src/app/globals.css`）
- [x] **Step 3：建立 `cmdk` 全站快速檢索指令盤（`⌘K`，含中文葡萄別名、遮罩點擊關閉與 44px ESC）並改造 `SiteHeader` 刊頭**（`src/components/command-search.tsx`, `src/components/site-header.tsx`, `src/app/layout.tsx`）
- [x] **Step 4：重塑核心共用視覺元件（去玻璃光球、改 1px 報刊細線）**（`src/components/tag.tsx`, `src/components/section-heading.tsx`, `src/components/category-hero.tsx`）
- [x] **Step 5：重塑卡片與長文閱讀器（去漸層格紋、改印刷帳冊與 70ch 紙本排印）**（`src/components/drink-card.tsx`, `src/components/content-meta-grid.tsx`, `src/components/markdown-article.tsx`）
- [x] **Step 6：重塑首頁雜誌封面版面（四館典藏索引＋實戰精選索引零重複，消除 AI 自述與假數據卡）**（`src/components/home-hero.tsx`, `src/app/page.tsx`）
- [x] **Step 7：葡萄酒窖與酒款頁深度去 AI 化（動態酒款速覽卡、移除硬編碼版面解說與多餘外框）**（`src/app/wines/page.tsx`, `src/app/wines/[slug]/page.tsx`）
- [x] **Step 8：整合 `Sonner` 質感通知並統一紅酒工具頁的霧面細線風格**（`src/components/shelf-wine-picker.tsx`, `src/components/wset-dual-explorer.tsx`, `src/components/wine-sat-card.tsx`）
- [x] **Step 9：全專案靜態總檢、離線建置驗證與遠端 Git 推送交付**

---

# Task Archive：全站文案去 AI 味（台灣繁中 Humanizer＋自動化品管防線）

- **結案日期**：2026-11-28
- **最終驗收輪次**：Round 2
- **最終成熟度總分**：**9.6 / 10.0**（五維度：1.9 / 1.9 / 1.9 / 1.9 / 2.0，零上市紅線）
- **搭配 GitHub 開源專案**：`nagameTW/formosa-humanizer`、`kevintsai1202/Humanizer-zh-TW`、`op7418/Humanizer-zh`、`blader/humanizer`、`fengxingxuerong/quaiwei`、`seyedehsanhadi/sloptrim`
- **靜態建置驗證**：`npx tsc --noEmit`、`npm run lint`、`npm run test -- --run`（42/42 通過，含 13 條 `copy-humanizer` 防線）、`npm run build`（24/24 靜態頁生成）全數通過。

## 已完成並驗收通過之任務紀錄

- [x] **Step 1：建立台灣繁中去 AI 味寫作憲章**（`docs/COPYWRITING_HUMANIZER.md`, `.cursor/rules/ui-executor.mdc`）
- [x] **Step 2：去 AI 化首頁與烈酒館藏首頁文案**（`src/components/home-hero.tsx`, `src/app/page.tsx`, `src/app/spirits/page.tsx`）
- [x] **Step 3：去 AI 化清酒、調酒與葡萄酒總覽頁文案**（`src/app/sakes/page.tsx`, `src/app/mixology/page.tsx`, `src/app/wines/page.tsx`）
- [x] **Step 4：去 AI 化紅酒三大工具頁導言與葡萄頁樣式對齊**（`src/app/wines/picker/page.tsx`, `src/app/wines/grapes/page.tsx`, `src/app/wines/wset/page.tsx`）
- [x] **Step 5：去 AI 化商務餐桌話術與紅酒資料集**（`src/data/wset-red-wine.ts`, `src/data/shelf-picker.ts`, `src/data/grape-varieties.ts`）
- [x] **Step 6：去 AI 化互動元件文案與紅酒／烈酒／調酒正文筆記**（`src/components/shelf-wine-picker.tsx`, `src/components/wset-dual-explorer.tsx`, `content/wines/rocca-parelli-appassimento.md`, `content/spirits/nikka-frontier.md`, `content/mixology/modern-highball-heavy-guide.md`）
- [x] **Step 7：建立離線 AI 腔調品管測試（`src/lib/copy-humanizer.test.ts`）並完成全站靜態總檢與推送**

---

# Task Archive：極簡減法改造（Subtractive Minimalism）

- **結案日期**：2026-11-29
- **最終驗收輪次**：Round 1（一次達標結案）
- **最終成熟度總分**：**9.5 / 10.0**（五維度：1.9 / 1.9 / 1.9 / 1.9 / 1.9，零上市紅線）
- **搭配 GitHub 開源減法規範**：`pbakaus/impeccable`（`distill` + `quieter`）、`Leonxlnx/taste-skill`（`minimalist-ui`）、`holger1411/minimal-design-system-skill`、`VoltAgent/awesome-design-md`
- **靜態建置驗證**：`npx tsc --noEmit`、`npm run lint`、`npm run test -- --run`（42/42 通過）、`npm run build`（24/24 靜態頁生成）全數通過。

## 已完成並驗收通過之任務紀錄

- [x] **Step 1：補入減法設計守則並瘦身共用標頭元件**（`docs/DESIGN_SYSTEM.md`, `src/components/category-hero.tsx`, `src/components/section-heading.tsx`）
- [x] **Step 2：極簡化選酒器與葡萄圖鑑首屏**（`src/app/wines/picker/page.tsx`, `src/components/shelf-wine-picker.tsx`, `src/app/wines/grapes/page.tsx`）
- [x] **Step 3：極簡化葡萄酒窖首頁與酒款詳情頁**（`src/app/wines/page.tsx`, `src/app/wines/[slug]/page.tsx`）
- [x] **Step 4：極簡化 WSET 修煉地圖與首頁節奏**（`src/app/wines/wset/page.tsx`, `src/app/page.tsx`, `src/components/home-hero.tsx`）
- [x] **Step 5：極簡化烈酒頁並刪減紅酒筆記結尾贅段**（`src/app/spirits/page.tsx`, `content/wines/rocca-parelli-appassimento.md`）
- [x] **Step 6：全專案靜態總檢、離線建置驗證與遠端 Git 推送交付**
## 2026-12-01 — 方案 A：`/wines` 通路 × 產區 × 葡萄多維篩選與價格紀錄帳冊（Round 3 通過，9.5 / 10.0）

- 輪次演進：Round 1 `7.8/10`（1 項上市紅線：`/wines/grapes` 8 處空結果死連結）→ Round 2 `8.8/10`（紅線清零、補齊交叉動態分面與同筆紀錄價格）→ Round 3 `9.5/10`（補齊全套 SEO `metadata`/`generateMetadata`、大小寫深連結同步、清除 `\ufffd`）。
- 驗證結果：`npx tsc --noEmit && npm run check` 全過（ESLint 0 錯誤、5 檔 81/81 Vitest 測試通過、27/27 Next.js 16 靜態路由通過）。
- [x] Step 1：擴充 `WinePurchaseRecord` 與 6 支酒款 frontmatter 通路／價格紀錄
- [x] Step 2：`src/lib/wine-catalog.ts` 純函式引擎與 38 筆單元測試（`src/lib/wine-catalog.test.ts`）
- [x] Step 3：`src/components/wine-catalog.tsx` URL Query 雙向同步、交叉剩餘筆數降權、無障礙 `aria-live` 與 Empty State
- [x] Step 4：`src/components/drink-card.tsx` 通路限定價格顯示與 `src/app/wines/[slug]/page.tsx` 日期排序通路帳冊
- [x] Step 5：`/wines#cellar-index`、`/wines/grapes` 庫存連動連結、`/wines/wset` 雙視角入口與全套 SEO `metadata`
- [x] Step 6：全專案 Build Gate 靜態總檢與正式發版上線

