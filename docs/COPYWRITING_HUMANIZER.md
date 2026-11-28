# 台灣繁中去 AI 味寫作憲章

本規範適用於本專案所有**使用者可見文案**：頁面導言、區塊說明、元件提示、Toast 訊息、資料集內的話術與筆記正文。

參考來源：[nagameTW/formosa-humanizer](https://github.com/nagameTW/formosa-humanizer)、[kevintsai1202/Humanizer-zh-TW](https://github.com/kevintsai1202/Humanizer-zh-TW)、[op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh)、[blader/humanizer](https://github.com/blader/humanizer)、[seyedehsanhadi/sloptrim](https://github.com/seyedehsanhadi/sloptrim)、[fengxingxuerong/quaiwei](https://github.com/fengxingxuerong/quaiwei)。

核心原則：**保留全部事實與專業準確度，只刪空話、膨脹修辭與公式句型。**

---

## 1. 禁絕元敘事／設計自述

文案不描述「這個網站是怎麼設計的」，只描述內容本身。

| 禁止 | 改寫方向 |
| :--- | :--- |
| 不只是卡片清單 | 直接說這裡有什麼、怎麼用 |
| 更像收藏館 | 省略，直接寫品項 |
| 夜色檔案 / 夜色收藏館 | 省略，或寫成具體場景（例：下班後自己喝一杯） |
| 升級成閱讀索引 | 直接寫「把 X 整理成 Y」以外的白話版本 |
| 提供 category 篩選器 | 寫成中文功能語（「依等級篩選」） |
| 方法論層面 | 寫成「判讀評分與年份的框架」之類白話 |
| 保留知識庫式的查找效率 | 省略 |

## 2. 禁絕膨脹修辭與旅遊稿套話

| 禁止 | 改寫方向 |
| :--- | :--- |
| 在探索…的旅程中 | 直接寫主題 |
| 得天獨厚 | 寫具體條件（例：白天日照足、晚上海風降溫） |
| 物超所值…寶庫 | 寫價格帶與 CP 值 |
| 完美詮釋 / 完美展現 | 刪掉修飾，只留判斷 |
| 意想不到的共鳴 | 刪掉 |
| 深受大眾喜愛的日常佳釀 | 寫具體接受度原因 |

## 3. 禁絕否定排比與模板連接

大量「不是 A，而是 B」「不只是 X，更是 Y」「從 A 到 B，把 X 整理成 Y」會讓整站讀起來像同一個模板生出來的。

- 一次講一件事，不要用否定排比開頭
- 避免「快速建立…辨識力」「建立你自己的…地圖」這類承諾式語句
- 避免「把 X 翻譯成 Y」這類解釋自身價值的句型

## 4. 禁絕破折號夾心與 SaaS 行銷語

- 非必要不使用 `——…——` 夾心句
- 「一鍵複製話術」→「複製話術」
- 「立即體驗」「馬上開始」「無需註冊」等 SaaS 語一律不用

## 5. 台灣品飲者自然口吻

- **短句優先**，一句講一件事
- **先講具體風味與判斷**，再講背景
- **話術要變化開頭**：不要每一句都用「這支…」起手，輪替「配今天的…」「桌上有…」「怕澀的話…」「這瓶放過一夜…」等
- **用台灣常見說法**：台灣、通道、超商、餐酒館、老闆、點菜
- **數字照寫**：酒精度、售價、評分、溫度、年份不模糊化
- **不要自我標榜**：「最」「唯一」「首創」「極致」這類形容詞不寫

## 6. 事實零失真

改寫文案時**不得**更動任何：

- WSET 考點事實、級數對應
- 產區／品種／酒廠名稱
- 酒精度、適飲溫度、售價、評分
- YAML frontmatter 結構欄位
- 既有測試相依的 `id` / `slug` / `grapeSlug` / `occasions` / `budgets` / `palates` / `matchKeywords` / `matchRegions` / `matchGrapes`

## 7. 自動化防線

`src/lib/copy-humanizer.test.ts` 會在每次 `npm run check` 時掃描 `src/app`、`src/components`、`src/data` 與 `content/`，命中第 1–4 節任何一條即失敗。新增文案前先跑一次測試，避免套話回流。
