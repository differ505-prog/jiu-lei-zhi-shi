# 上市產品成熟度驗收儀表板

| 項目 | 狀態 |
| :--- | :--- |
| **當前輪次** | Round 3（🎉 **正式通過上市成熟度驗收**） |
| **最新總分** | **9.5 / 10.0**（達標門檻：`>= 9.0` 且五維度皆 `>= 1.7` 且零上市紅線） |
| **上市紅線狀態** | ✅ 零紅線（0 死連結、0 假數據、81/81 測試與 27/27 靜態路由全過、0 UTF-8 亂碼） |
| **核心價值與業務閉環 (2.0)** | 2.0 / 2.0（通路 × 產區 × 葡萄多維篩選、實測價目帳冊、跨頁 `#cellar-index` 零死路） |
| **視覺工藝與品牌信任感 (2.0)** | 1.9 / 2.0（Editorial Cellar 霧面細線一致、動態分面降權、日期由新到舊） |
| **微互動與多端適配體驗 (2.0)** | 1.9 / 2.0（`>= 44px` 熱區、`aria-pressed`/`aria-live`、可逐項清除條件、大小寫深連結同步） |
| **極端邊界與防呆韌性 (2.0)** | 1.9 / 2.0（`<Suspense>` 骨架屏、同酒款多紀錄去重、選中通路比價、無價不藏評分） |
| **商業細節與上市合規度 (2.0)** | 1.8 / 2.0（去 AI 味繁中 CI 零違規、5 條 `/wines` 路由專屬 `metadata`/`generateMetadata`） |

---

# 最終上市成熟度驗收報告（方案 A）

- [x] **Step 1**：擴充 `WineNote.purchase_records` 型別並補齊 6 支酒款真實通路與入手價紀錄（`src/types/content.ts`, `content/wines/*.md`）
- [x] **Step 2**：建立酒窖多維篩選／排序與交叉分面引擎，覆蓋 38 筆 Vitest 單元測試（`src/lib/wine-catalog.ts`, `src/lib/wine-catalog.test.ts`）
- [x] **Step 3**：實作 `WineCatalog` URL Query 雙向同步、交叉分面降權、可移除條件標籤與友善 Empty State（`src/components/wine-catalog.tsx`）
- [x] **Step 4**：升級 `DrinkCard`（同筆紀錄通路價與評分）與 `/wines/[slug]` 日期排序可點選通路價格帳冊（`src/components/drink-card.tsx`, `src/app/wines/[slug]/page.tsx`）
- [x] **Step 5**：接入 `/wines#cellar-index` 骨架屏、修正 `/wines/grapes` 僅對有庫存品種輸出連結、打通 `/wines/wset` 雙模式入口並補齊全套 SEO `metadata`
- [x] **Step 6**：通過 `npx tsc --noEmit && npm run check`（ESLint 0 誤、81/81 測試通過、27/27 靜態路由編譯成功）

> 本輪驗收紀錄已歸檔至 `docs/task-archive.md`。
