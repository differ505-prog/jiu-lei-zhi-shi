import type {
  BusinessScenarioCard,
  WsetEtiquetteStep,
  WsetFlashcard,
  WsetRedRegionCard,
  WsetWinemakingCard,
} from "@/types/content";

/**
 * 商務飯局速查：每一種場景對應「推薦葡萄 → 酒單關鍵字 → 服務動作 → 可直接照唸的話術」。
 * 設計原則：先給可執行的最短路徑，再補 WSET 專業背書，避免臨場只想講理論。
 */
export const businessScenarios: BusinessScenarioCard[] = [
  {
    id: "steak-and-red-meat",
    title: "西餐牛排與紅肉應酬",
    subtitle: "油脂厚、單寧重的紅肉，需要骨架撐得住的紅酒。",
    recommendedGrapes: ["Cabernet Sauvignon", "Syrah / Shiraz", "Merlot"],
    menuKeywords: ["Cabernet Sauvignon", "Malbec", "Shiraz", "Super Tuscan"],
    servingTemp: "16–18°C",
    decantingGuide:
      "開瓶後倒進醒酒器 30–45 分鐘，讓緊密的單寧先鬆開；年份越新，醒酒越久。",
    tableScript:
      "配您的牛排，建議從這支開始。單寧結構清楚、黑醋栗與雪松的香氣會跟肉汁的油脂互相襯托，不會只剩腥味。",
    avoidNote:
      "避免選單寧過高、酒體過輕的紅酒；那會讓肉汁的油膩感留在口中，反而顯得單澀。",
  },
  {
    id: "chinese-banquet",
    title: "中菜桌菜與台式宴客",
    subtitle: "醬燒、糖燉與炸物的濃味，需要甜熟果香與柔順單寧接手。",
    recommendedGrapes: ["Grenache / Garnacha", "Merlot", "Appassimento 混釀"],
    menuKeywords: ["Appassimento", "Negroamaro", "Garnacha", "Off-dry"],
    servingTemp: "15–17°C",
    decantingGuide:
      "若酒體飽滿（Full-bodied）可醒 20 分鐘；若偏輕盈，則開瓶即飲、避免過度氧化讓果香流失。",
    tableScript:
      "桌上有紅燒跟滷味，開南義風乾紅酒大家接受度最高。果香熟、帶一點微甜，剛好接住醬燉的鹹甜，單寧也不咬口。",
    avoidNote:
      "避免高酸度、高單寧的紅酒搭配甜醬菜，容易放大澀感；也別選氣泡型搭配台式熱炒。",
  },
  {
    id: "afraid-of-tannin",
    title: "怕澀客戶安全牌",
    subtitle: "對方明確說「我不愛澀」，就把單寧與酸度都往下修。",
    recommendedGrapes: ["Merlot", "Grenache / Garnacha", "Pinot Noir"],
    menuKeywords: ["Merlot", "Pinot Noir", "Garnacha", "Off-dry", "Fruit-forward"],
    servingTemp: "15–16°C",
    decantingGuide:
      "不必長醒；這類風格重果香，過度醒酒反而會讓甜果香變平、開瓶即飲最俐落。",
    tableScript:
      "這支單寧比較柔、甜度高一點，入口是熟果香而不是澀感，會比一般紅酒更好喝。",
    avoidNote:
      "避免 Nebbiolo 與年輕 Cabernet Sauvignon；也避免在對方還沒喝第一口前反覆強調「單寧結構」，只會增加心理阻力。",
  },
  {
    id: "showcase-taste",
    title: "展現內行品味與話題感",
    subtitle: "要讓對方覺得你懂紅酒，但又不希望靠報年份與高分顯得刻意炫耀。",
    recommendedGrapes: ["Pinot Noir", "Sangiovese", "Nebbiolo", "Grenache / Garnacha"],
    menuKeywords: ["Chianti Classico", "Barolo", "Priorat", "Burgundy", "Etna Rosso"],
    servingTemp: "16–18°C",
    decantingGuide:
      "Pinot Noir 與 Sangiovese 醒 20–30 分鐘；Barolo 等 Nebbiolo 需更久，約 60 分鐘以上香氣與單寧才會完全展開。",
    tableScript:
      "義大利紅酒裡我最推 Sangiovese，酸度漂亮、有番茄葉與乾草本的香氣，餐桌上很能帶動話題。",
    avoidNote:
      "避免在第一次點酒就說「這是某某年份的某某款冠軍酒」；話術要留給點第二支時再收，否則第一杯就變成炫技。",
  },
];

export const sommelierEtiquetteSteps: WsetEtiquetteStep[] = [
  {
    step: "01",
    title: "點酒溝通公式",
    businessAction:
      "先問「今天想吃偏清爽還是偏濃郁的菜？」，再依答案給兩個價位帶的選項，並說明為何推薦。",
    wsetReason:
      "以「菜的結構」引導，而非直接問對方紅白酒偏好，是 WSET 餐酒搭配核心原則的實務轉譯。",
  },
  {
    step: "02",
    title: "試酒查 TCA 缺陷",
    businessAction:
      "侍酒師倒出試酒量後先搖杯聞香，確認沒有濕紙板、潮濕地下室等發悶霉味（TCA 軟木塞污染），並確認果香乾淨未氧化；試酒不是試喜不喜歡，而是確認酒質無缺陷。",
    wsetReason:
      "TCA（2,4,6-Trichloroanisole）會抑制嗅覺，造成「聞起來像濕紙板／地下室」，是紅酒最常見的缺陷，需即時更換。",
  },
  {
    step: "03",
    title: "紅酒適飲溫度 14–18°C",
    businessAction:
      "備一個冰桶，把酒瓶橫放降溫至 14–18°C 之間再開瓶；太冷會鎖住香氣，太暖會讓單寧變粗硬。",
    wsetReason:
      "WSET 建議紅酒服務溫度約 14–18°C。低於此區間香氣遲鈍，高於此區間則酒精感與單寧都會放大。",
  },
  {
    step: "04",
    title: "醒酒時機判讀",
    businessAction:
      "年輕、高單寧、酒體厚重的紅酒醒 30–60 分鐘；陳年老酒或 Pinot Noir 等細緻風格不需久醒，開瓶後在杯中慢慢醒開即可。",
    wsetReason:
      "醒酒的目的是「讓單寧與香氣重新整合」，過度暴露會使三級香氣流失；Nebbiolo 需時長，Pinot Noir 需時短。",
  },
];

/**
 * 六大紅酒產區群：同時提供「菜單訊號（menuSignals）」與「WSET 因果鏈（examCausality）」。
 * matchKeywords 用於與既有品飲筆記的 frontmatter（產區、國家、品種、標籤）做自動比對解鎖。
 */
export const wsetRedRegions: WsetRedRegionCard[] = [
  {
    id: "bordeaux-left-bank",
    name: "波爾多左岸：Médoc 與 Saint-Estèphe",
    country: "France",
    climate: "溫帶海洋性偏涼，黏土石灰岩土壤",
    keyGrapes: ["Cabernet Sauvignon", "Merlot", "Cabernet Franc", "Petit Verdot"],
    menuSignals: ["牛排", "肋排", "燉牛肉", "硬質熟成起司"],
    businessPitch:
      "左岸的結構感適合正式宴席，菜單上寫著「陳年波爾多左岸」時，通常就是安全的排場選擇。",
    bestOccasions: ["西餐牛排與紅肉應酬", "正式商務宴席", "收藏與陳年主題晚宴"],
    examCausality:
      "涼冷氣候使 Cabernet Sauvignon 得以在緩慢成熟的同時維持高酸與高單寧，因此左岸多為混釀（Cabernet 為主導，Merlot 補圓潤）；黏土石灰岩土壤進一步強化單寧與陳年潛力。",
    examKeywords: [
      "Left Bank",
      "Médoc",
      "Saint-Estèphe",
      "Pauillac",
      "Cabernet Sauvignon",
      "Clay",
    ],
    matchKeywords: [
      "bordeaux",
      "medoc",
      "médoc",
      "pauillac",
      "saint-estephe",
      "saint-estèphe",
      "cabernet",
      "cabernet sauvignon",
    ],
  },
  {
    id: "bordeaux-right-bank",
    name: "波爾多右岸：Saint-Émilion 與 Pomerol",
    country: "France",
    climate: "溫帶海洋性偏涼，黏土與砂質土壤",
    keyGrapes: ["Merlot", "Cabernet Franc", "Malbec"],
    menuSignals: ["烤雞", "燉肉", "菇類料理", "義大利麵"],
    businessPitch:
      "右岸以 Merlot 為主，圓潤好入口，適合怕澀的客戶，也很好搭帶醬汁的肉類料理。",
    bestOccasions: ["怕澀客戶安全牌", "中菜桌菜與台式宴客", "初學者推廣場合"],
    examCausality:
      "右岸較溫暖的黏土土壤讓 Merlot 成熟度更高、酸度略低而果味更豐滿，因此混釀中 Merlot 佔比提高，酒體更圓潤、單寧較柔。",
    examKeywords: [
      "Right Bank",
      "Saint-Émilion",
      "Pomerol",
      "Merlot",
      "Clay",
    ],
    matchKeywords: [
      "bordeaux",
      "saint-emilion",
      "saint-émilion",
      "pomerol",
      "merlot",
    ],
  },
  {
    id: "burgundy-pinot",
    name: "勃艮第：Pinot Noir 的冷涼王國",
    country: "France",
    climate: "冷涼石灰岩土壤，北緯 47 度左右",
    keyGrapes: ["Pinot Noir", "Chardonnay"],
    menuSignals: ["鴨胸", "烤菇", "鮭魚", "法式前菜", "松露料理"],
    businessPitch:
      "想要「顯得懂、又不必用力」時，勃艮第是最有品味感的選擇，鴨胸與法式前菜是它的主場。",
    bestOccasions: ["展現內行品味與話題感", "法式精緻料理", "輕食商務午餐"],
    examCausality:
      "冷涼氣候讓 Pinot Noir 緩慢成熟、酸度得以保留，因而能以低單寧、高酸與細緻香氣存在；石灰岩土壤則賦予其特有的土壤與礦感。",
    examKeywords: [
      "Burgundy",
      "Côte de Nuits",
      "Pinot Noir",
      "Limestone",
      "Cool climate",
    ],
    matchKeywords: [
      "burgundy",
      "bourgogne",
      "cote de nuits",
      "côte de nuits",
      "pinot",
      "pinot noir",
    ],
  },
  {
    id: "rhone-and-barossa",
    name: "法國隆河 × 澳洲 Barossa：辛香與成熟果味",
    country: "France / Australia",
    climate: "溫暖乾燥（隆河）／炎熱乾燥（Barossa）",
    keyGrapes: ["Syrah / Shiraz", "Grenache / Garnacha", "Mourvèdre", "Viognier"],
    menuSignals: ["烤肉", "BBQ", "香料燉菜", "炭烤羊排"],
    businessPitch:
      "滿桌煙燻與香料時，用 Syrah / Shiraz 或 Grenache 混釀最對味，能把肉的香氣往上推一層。",
    bestOccasions: ["西餐牛排與紅肉應酬", "BBQ 聚會", "展現內行品味與話題感"],
    examCausality:
      "法國隆河偏涼，Syrah 呈細緻胡椒與紫羅蘭；澳洲 Barossa 炎熱乾燥、成熟度極高，Shiraz 果味甜美、酒精度與單寧更高，形成同一品種兩種典型風貌的對照。",
    examKeywords: [
      "Northern Rhône",
      "Côtes du Rhône",
      "Châteauneuf-du-Pape",
      "Barossa Valley",
      "Shiraz",
      "Syrah",
      "Grenache",
    ],
    matchKeywords: [
      "rhone",
      "rhône",
      "cotes du rhone",
      "chateauneuf",
      "châteauneuf-du-pape",
      "barossa",
      "syrah",
      "shiraz",
      "grenache",
      "garnacha",
    ],
  },
  {
    id: "tuscany-and-piedmont",
    name: "托斯卡尼 × 皮埃蒙特：義大利的兩條主幹",
    country: "Italy",
    climate: "溫暖地中海（托斯卡尼）／冷涼霧氣（皮埃蒙特）",
    keyGrapes: ["Sangiovese", "Nebbiolo", "Barbera", "Trebbiano"],
    menuSignals: ["番茄肉醬義大利麵", "披薩", "松露料理", "伊比利火腿", "燉牛肉"],
    businessPitch:
      "義大利菜配義大利酒最不出錯：Chianti 配番茄醬，Barolo 配松露與燉肉，兩條線都很好講。",
    bestOccasions: ["中菜桌菜與台式宴客", "展現內行品味與話題感", "義式餐點聚會"],
    examCausality:
      "托斯卡尼溫暖地中海氣候使 Sangiovese 保持高酸而單寧適中，支撐番茄與香草調；皮埃蒙特冷涼霧氣則使 Nebbiolo 高酸高單寧，必須長期陳年才能發展香氣。",
    examKeywords: [
      "Chianti",
      "Brunello di Montalcino",
      "Barolo",
      "Barbera",
      "Sangiovese",
      "Nebbiolo",
      "Tuscany",
      "Piedmont",
    ],
    matchKeywords: [
      "tuscany",
      "toscana",
      "chianti",
      "brunello",
      "piedmont",
      "piemonte",
      "barolo",
      "barbera",
      "sangiovese",
      "nebbiolo",
    ],
  },
  {
    id: "rioja-and-southern-italy",
    name: "Rioja 與南義：橡木熟成與風乾葡萄法",
    country: "Spain / Italy",
    climate: "溫暖偏乾燥高原（Rioja）／炎熱地中海（南義 Puglia）",
    keyGrapes: ["Tempranillo", "Grenache / Garnacha", "Negroamaro", "Montepulciano"],
    menuSignals: ["伊比利火腿", "西班牙燉飯", "滷味", "東坡肉", "醬燉中菜", "熟成起司"],
    businessPitch:
      "中菜桌菜的救星是 Appassimento：微甜、圓潤、單寧柔，配滷燉與紅燒肉幾乎不會出錯。",
    bestOccasions: ["中菜桌菜與台式宴客", "怕澀客戶安全牌", "高 CP 值日常聚餐"],
    examCausality:
      "Rioja 的橡木桶熟成帶出香草、椰香與皮革調；南義 Puglia 炎熱乾燥使葡萄達到高糖高酒精度，Appassimento 風乾濃縮糖分與風味，釀出飽滿酒體與微甜尾韻。",
    examKeywords: [
      "Rioja",
      "Tempranillo",
      "Appassimento",
      "Puglia",
      "Negroamaro",
      "Amarone",
      "Oak ageing",
    ],
    matchKeywords: [
      "rioja",
      "tempranillo",
      "puglia",
      "negroamaro",
      "aglianico",
      "appassimento",
      "montepulciano",
      "sicily",
      "sardinia",
      "naples",
    ],
  },
];

export const wsetWinemakingTopics: WsetWinemakingCard[] = [
  {
    id: "maceration-tannin",
    title: "浸皮萃取與單寧來源",
    englishTerm: "Maceration & Tannin Extraction",
    businessTakeaway:
      "單寧來自葡萄皮與籽，浸皮時間越長，單寧與色素越多，這就是「紅酒比白酒澀」的來源。",
    tableScript:
      "葡萄皮跟汁液接觸的時間比較長，結構會更厚，也更能撐住牛排這種油脂重的菜。",
    examMechanism:
      "紅酒發酵後進行浸皮（maceration），酒精萃取出葡萄皮中的花青素與單寧。浸皮時間與溫度決定顏色、單寧與口感；過度萃取會帶出粗澀感與青味（pyrazine）。",
    aromaImpact: ["色素與單寧增加", "果皮香氣萃出", "過長會出現青草與生硬感"],
    matchKeywords: [
      "maceration",
      "浸皮",
      "萃取",
      "tannin",
      "單寧",
      "anthocyanin",
      "skin contact",
    ],
  },
  {
    id: "oak-maturation",
    title: "橡木桶熟成與香氣層次",
    englishTerm: "Oak Maturation",
    businessTakeaway:
      "橡木桶除了讓酒變香，還提供氧氣讓酒穩定、把單寧柔化，是紅酒結構的重要工程。",
    tableScript:
      "有經過橡木桶熟成，香氣裡就會有香草和烤吐司的調，層次比只用不鏽鋼桶發酵的更厚。",
    examMechanism:
      "橡木桶熟成讓酒液進行緩慢氧化，促進酯類與木質素香氣生成，並使單寧聚合而變得柔順。新桶（new oak）帶出香草、椰香、焦糖與丁香；老桶（used oak）則更中性。",
    aromaImpact: ["香草與椰香", "焦糖與丁香", "煙燻與皮革（三級香氣）"],
    matchKeywords: [
      "oak",
      "橡木",
      "橡木桶",
      "barrel",
      "oak ageing",
      "桶陳",
      "maturation",
      "熟成",
    ],
  },
  {
    id: "appassimento",
    title: "風乾葡萄法（Appassimento）",
    englishTerm: "Appassimento / Amarone Method",
    businessTakeaway:
      "把葡萄放在通風室裡風乾脫水再釀酒，糖分與風味被濃縮，酒體飽滿、單寧圓潤、尾韻帶微甜。",
    tableScript:
      "風乾葡萄法做出來的，酒體比較飽滿、甜度高一點但酒精也高，配滷燉或燒肉特別舒服。",
    examMechanism:
      "Appassimento 讓葡萄在採收後緩慢脫水（通常數週至數月），糖分、果酸與風味物質高度濃縮，酒精與殘糖上升，產生了果乾（葡萄乾、無花果乾）與甜香料的典型香氣，是 Amarone 風格的核心工法。",
    aromaImpact: ["葡萄乾與無花果乾", "黑巧克力", "肉桂與丁香（甜香料）", "熟糖"],
    matchKeywords: [
      "appassimento",
      "風乾",
      "風乾葡萄",
      "amarone",
      "passito",
      "半葡萄乾",
      "puglia",
      "negroamaro",
    ],
  },
  {
    id: "bottle-ageing-labels",
    title: "瓶陳與酒標分級判讀",
    englishTerm: "Bottle Ageing & Label Hierarchy",
    businessTakeaway:
      "同樣是波爾多，年份、產區等級與酒標上的關鍵字，會直接決定值不值得現在開。",
    tableScript:
      "年份與產區等級都不錯，現在正處在它最好的階段，建議現在開、喝完不必再留。",
    examMechanism:
      "紅酒多在裝瓶後才進入瓶陳階段，單寧與香氣需要時間整合。判讀酒標分級時切記法規差異：西班牙 Rioja Reserva 強制至少陳年 3 年（含至少 1 年橡木桶）；法國 Côtes du Rhône Villages 比基礎 Côtes du Rhône 有更高最低酒精度與更低產量限制；但波爾多或新世界酒標上的「Reserve」字樣並無統一法定陳年要求。",
    aromaImpact: ["瓶陳帶出皮革與菸草", "成熟水果香", "風乾香氣（陳年紅酒）"],
    matchKeywords: [
      "bottle ageing",
      "瓶陳",
      "vinification",
      "appellation",
      "酒標",
      "vintage",
      "年份",
      "grand cru",
      "特級園",
    ],
  },
];

export const wsetRedFlashcards: WsetFlashcard[] = [
  {
    id: "fc-01",
    category: "商場應對",
    prompt: "客戶說「我不愛喝澀的紅酒」，你會怎麼點？",
    businessAnswer:
      "改推單寧中低的 Merlot、Grenache 或 Pinot Noir，說明「成熟果香、單寧柔」，把重點放在好喝而不是年份。",
    examKeypoint:
      "Merlot 在波爾多右岸為主導品種，單寧較 Cabernet Sauvignon 低；Grenache 單寧中低但酒精度高。",
  },
  {
    id: "fc-02",
    category: "商場應對",
    prompt: "整桌都是中式滷燉與紅燒肉，紅酒怎麼搭才不會格格不入？",
    businessAnswer:
      "選果味甜熟、單寧圓潤的 Appassimento 或 Negroamaro 混釀，適溫 15–17°C，讓微甜感去接住醬汁的鹹甜。",
    examKeypoint:
      "Appassimento 因糖分濃縮使酒體飽滿、酒精高並帶殘糖（Off-dry），是搭配中式濃味菜型的結構原因。",
  },
  {
    id: "fc-03",
    category: "商場應對",
    prompt: "紅酒從冰箱拿出來直接開，會有什麼問題？",
    businessAnswer:
      "太冷會鎖住香氣，讓客人聞不到果香；應在室溫下自然回溫至 14–18°C 再上桌。",
    examKeypoint:
      "WSET 建議紅酒服務溫度 14–18°C；低於此區間香氣遲鈍，高於此區間酒精感與單寧都會放大。",
  },
  {
    id: "fc-04",
    category: "商場應對",
    prompt: "客人問「要醒多久」，你怎麼判斷？",
    businessAnswer:
      "年輕高單寧厚酒體醒 30–60 分鐘；Pinot Noir 等細緻風格不需久醒，開瓶即飲避免香氣流失。",
    examKeypoint:
      "醒酒目的是讓單寧與香氣重新整合；Nebbiolo 需時長，Pinot Noir 需時短。",
  },
  {
    id: "fc-05",
    category: "品種與產區",
    prompt: "Cabernet Sauvignon 與 Merlot 的結構差異在哪裡？",
    businessAnswer:
      "Cab 骨架更硬、單寧與酸度更高，撐得住牛排；Merlot 圓潤好入口，適合怕澀客戶與帶醬汁的菜。",
    examKeypoint:
      "波爾多左岸以 Cabernet Sauvignon 為主導（高單寧高酸），右岸以 Merlot 為主導（圓潤、單寧較低）。",
  },
  {
    id: "fc-06",
    category: "品種與產區",
    prompt: "Grenache 為什麼是 WSET L2 必考品種？",
    businessAnswer:
      "它是全球種植最廣的紅葡萄之一，暖產區（如 Priorat）酒精度可達 15%，且常與 Syrah、Mourvèdre 混釀。",
    examKeypoint:
      "Grenache 高酒精度、單寧中低，典型香氣為紅莓果與白胡椒；Châteauneuf-du-Pape 以 Grenache 為主，常與 Syrah、Mourvèdre 等法定輔助品種混釀。",
  },
  {
    id: "fc-07",
    category: "品種與產區",
    prompt: "Sangiovese 與 Nebbiolo 同為義大利紅葡萄，差在哪？",
    businessAnswer:
      "Sangiovese 高酸、單寧適中，配番茄與香草調；Nebbiolo 高酸高單寧，年輕時緊硬，需要長期陳年。",
    examKeypoint:
      "Sangiovese 支撐托斯卡尼；Nebbiolo 在冷涼霧氣的皮埃蒙特需長期陳年發展玫瑰、焦油與皮革等三級香氣。",
  },
  {
    id: "fc-08",
    category: "品種與產區",
    prompt: "Pinot Noir 為什麼一定要冷涼產區才釀得好？",
    businessAnswer:
      "低溫讓葡萄緩慢成熟同時保住酸度，才能釀出細緻香氣與低單寧；暖地會變得熟甜失衡。",
    examKeypoint:
      "Pinot Noir 高酸、低單寧、細長香氣，勃艮第與俄勒岡等冷涼產區最能表現其細緻度、明亮酸度與透明感。",
  },
  {
    id: "fc-09",
    category: "釀造與 SAT",
    prompt: "WSET 的 SAT 是什麼？紅酒口感必看哪五個結構維度？",
    businessAnswer:
      "SAT 是 WSET 的系統品飲法（Systematic Approach to Tasting）；紅酒進入口腔時快速抓住酸度、單寧、酒精度、酒體與尾韻五個維度，就能精準形容這杯酒的風格。",
    examKeypoint:
      "SAT = Systematic Approach to Tasting（外觀、香氣、口感、品質結論 BLIC）；口感核心結構涵蓋甜度、酸度、單寧、酒精度、酒體與尾韻長度。",
  },
  {
    id: "fc-10",
    category: "釀造與 SAT",
    prompt: "Appassimento 對 SAT 與香氣的影響是什麼？",
    businessAnswer:
      "糖分濃縮使酒精度與酒體升高、尾韻偏長且帶微甜，同時產生果乾與甜香料的獨特香氣。",
    examKeypoint:
      "Appassimento 脫水濃縮使酒精與殘糖上升，典型香氣為葡萄乾、無花果乾、黑巧克力與肉桂丁香。",
  },
  {
    id: "fc-11",
    category: "釀造與 SAT",
    prompt: "橡木桶熟成帶來哪些香氣？年輕酒與陳年酒的桶差在哪？",
    businessAnswer:
      "新桶香氣外放（香草、椰香、焦糖）；老桶中性，讓酒自己發展皮革、煙燻與果乾等三級香氣。",
    examKeypoint:
      "橡木桶熟成促進緩慢氧化與酯類生成，並使單寧聚合柔順；三級香氣是紅酒陳年的核心考點。",
  },
  {
    id: "fc-12",
    category: "釀造與 SAT",
    prompt: "試酒時聞到「濕紙板／潮濕地下室」味，代表什麼？該怎麼處理？",
    businessAnswer:
      "這是典型的軟木塞污染（TCA），果香會被壓悶；禮貌請侍酒師確認並直接更換新的一瓶，這正是商場試酒的真正目的。",
    examKeypoint:
      "TCA（2,4,6-Trichloroanisole）屬軟木塞缺陷，特徵是濕紙板、發霉地下室與果香沉悶；若是尖銳刺鼻的醋酸或指甲油味，則是揮發酸（VA）過高，兩者成因不同。",
  },
  {
    id: "fc-13",
    category: "釀造與 SAT",
    prompt: "同樣在酒標上看到「Reserva」和「Reserve」，哪一個才真的代表有法定陳年？",
    businessAnswer:
      "西班牙 Rioja 的 Reserva 才受法規強制陳年（至少 3 年），買來請客品質比較穩；如果是智利、澳洲或一般波爾多寫著 Reserve，大多只是酒莊自己取的系列名稱。",
    examKeypoint:
      "DOCa Rioja Reserva 紅酒規定總陳年至少 36 個月（含至少 12 個月橡木桶熟陳）；波爾多 AOC 與多數新世界產區對 Reserve 並無法定陳年門檻。",
  },
  {
    id: "fc-14",
    category: "品種與產區",
    prompt: "阿根廷緯度偏熱，為什麼 Salta 與 Mendoza 還能釀出酸度鮮明的紅酒？",
    businessAnswer:
      "因為葡萄園都在安地斯山脈高海拔（Salta 更超過 1,700 公尺），白天曬得熟、晚上氣溫驟降，果味濃郁卻不會喝起來膩口。",
    examKeypoint:
      "WSET 高海拔降溫原理：海拔越高氣溫越低且紫外線越強，葡萄發展出較厚果皮（高單寧、深色澤）同時在夜間保留蘋果酸與鮮明酸度，以 Malbec 最具代表性。",
  },
];
