# 上市產品成熟度驗收儀表板

| 項目 | 狀態 |
| :--- | :--- |
| **當前輪次** | **Round 2 正式結案（已達標上版）** |
| **最新總分** | **9.5 / 10.0**（達標門檻：`>= 9.0` 且五維度皆 `>= 1.7` 且零上市紅線） |
| **上市紅線狀態** | **0 項紅線**（`tsc`、`eslint`、`29/29 tests`、`next build 24/24 routes` 全數通過） |
| **核心價值與業務閉環 (2.0)** | **1.9 / 2.0**（3 步 10 秒出大字酒標關鍵字、避雷與 Vivino 門檻；修正 Barolo 適用場合／醒酒與跨產區筆記精準隔離） |
| **視覺工藝與品牌信任感 (2.0)** | **1.9 / 2.0**（`/wines` 全幅三欄入口卡、`StepGroup` 3/4 欄動態對齊、嚴格遵守 `docs/DESIGN_SYSTEM.md`） |
| **微互動與多端適配體驗 (2.0)** | **1.9 / 2.0**（移除 Sticky 導覽列遮擋並補 `#shelf-scan-result` 跳轉、雙卡獨立複製回饋、全熱區 `>= 44px`） |
| **極端邊界與防呆韌性 (2.0)** | **1.9 / 2.0**（36 組合窮舉與 14 條回歸測試全過、剪貼簿降級提示、空酒窖引導與錨點完整性驗證） |
| **商業細節與上市合規度 (2.0)** | **1.9 / 2.0**（補齊 `/wines/picker` SEO `metadata`、零簡體字與零語病、台灣超市通路語境自然精準） |

---

# 最終上市成熟度驗收報告（方案 1：`/wines/picker`）

- **交付範疇**：方案 1「3 步單手超市貨架選酒器（`/wines/picker`）」已全數實作、通過 2 輪嚴格審查並歸檔至 `docs/task-archive.md`。
- **關鍵修補回顧（Round 1 7.5 → Round 2 9.5）**：
  1. 修正 Barolo 誤入怕澀安全牌與老年份醒酒邏輯、移除全聯低預算高價酒標詞與寬鬆國家比對字，並新增回歸測試鎖定。
  2. 修復雙卡共用 `copyState` 互染、移除與 `SiteHeader` 重疊的 `sticky top-4` 並新增一鍵跳看結果錨點。
  3. 調整 `/wines` 為全幅 `md:grid-cols-3` 入口與 `StepGroup` 動態 3/4 欄排版，清除簡體字與語病。

## 本期結案清單（詳見 `docs/task-archive.md`）

- [x] **Step 1**：定義貨架選酒器核心型別（`src/types/content.ts`）
- [x] **Step 2**：建立台灣超市紅酒貨架決策資料集（`src/data/shelf-picker.ts`）
- [x] **Step 3**：實作貨架選酒決策引擎與單元測試（`src/lib/shelf-picker.ts`, `src/lib/shelf-picker.test.ts`）
- [x] **Step 4**：建立 3 步單手貨架選酒器互動元件（`src/components/shelf-wine-picker.tsx`）
- [x] **Step 5**：建立 `/wines/picker` 頁面並串接 `/wines` 與 `/wines/wset` 入口（`src/app/wines/picker/page.tsx`, `src/app/wines/page.tsx`, `src/app/wines/wset/page.tsx`）
- [x] **Step 6**：全專案靜態總檢、離線建置驗證與遠端 Git 推送交付
