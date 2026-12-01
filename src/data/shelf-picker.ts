import type {
  ShelfBudgetId,
  ShelfBudgetRule,
  ShelfOccasionId,
  ShelfOption,
  ShelfPalateId,
  ShelfPickerProfile,
} from "@/types/content";

/**
 * 貨架選酒器：三步驟輸入（場景 → 預算 → 口感）的可選項。
 * 設計原則：單手可掃讀，每個選項都附一句「站在貨架前怎麼用」的副標。
 */
export const shelfOccasionOptions: ShelfOption<ShelfOccasionId>[] = [
  {
    id: "steak-bbq",
    label: "牛排與燒肉",
    subtitle: "油脂厚、單寧重的紅肉，需要骨架撐得住。",
    badge: "Red Meat",
  },
  {
    id: "chinese-banquet",
    label: "台式滷燉中菜",
    subtitle: "醬燒糖燉的濃味，靠甜熟果香接手。",
    badge: "Banquet",
  },
  {
    id: "cheese-solo",
    label: "起司零食獨酌",
    subtitle: "起司、堅果與鹹點，單寧要收得住。",
    badge: "Solo",
  },
  {
    id: "crowd-pleaser",
    label: "怕澀聚餐安全牌",
    subtitle: "眾人都不挑的那一瓶，穩穩不踩雷。",
    badge: "Safe",
  },
];

export const shelfBudgetOptions: ShelfOption<ShelfBudgetId>[] = [
  {
    id: "px-mart-daily",
    label: "NT$250–450 全聯日常",
    subtitle: "全聯／家樂福日常戰區，日常飲用與小酌。",
    badge: "Daily",
  },
  {
    id: "hypermarket-dinner",
    label: "NT$450–800 量販聚餐",
    subtitle: "家樂福／大潤發／好市多中段，聚餐與送禮兼顧。",
    badge: "Dinner",
  },
  {
    id: "costco-business",
    label: "NT$800+ 好市多・商務送禮",
    subtitle: "好市多高階／微風／酒專通路，正式場合與送禮。",
    badge: "Business",
  },
];

export const shelfPalateOptions: ShelfOption<ShelfPalateId>[] = [
  {
    id: "soft-fruity",
    label: "柔順微甜不澀",
    subtitle: "想喝成熟甜果香、完全不想被單寧咬到。",
    badge: "Soft",
  },
  {
    id: "bold-structured",
    label: "濃郁厚實有感",
    subtitle: "要黑醋栗、香料與厚酒體的強烈存在感。",
    badge: "Bold",
  },
  {
    id: "crisp-food-friendly",
    label: "清爽果香俐落",
    subtitle: "酸度明亮、線條乾淨，配什麼都不搶戲。",
    badge: "Crisp",
  },
];

/**
 * 各預算帶的通路定位與避雷清單。
 * 核心原則：低預算帶絕不推薦名莊級產品，高預算帶則要求產區分級清楚。
 */
export const shelfBudgetRules: Record<ShelfBudgetId, ShelfBudgetRule> = {
  "px-mart-daily": {
    budgetId: "px-mart-daily",
    channelHint: "全聯／家樂福日常戰區",
    priceRange: "NT$250–450",
    vivinoThreshold: "紅酒 3.8★ 以上・500 評以上",
    avoidList: [
      "低價法國勃根地 Pinot Noir（多為果香調合酒，缺乏產區分級依據）",
      "把法國波爾多或新世界酒標上的「Reserve」當成法定陳釀級（多半只是酒莊自訂行銷字）",
      "酒標完全沒寫葡萄品種的無名混釀，或標示 Sweet Red 的低酒精甜氣泡紅酒（非傳統佐餐干紅）",
    ],
    shelfTip:
      "這個價位帶挑有明確產區與品種標示的智利、阿根廷、南非與南義酒款；看到西班牙 Reserva / Crianza 或南義 Appassimento 才有真實工藝或法規門檻。在好市多貨架價卡看到 * 或 + 號，代表售完不補貨的出清檔期，高評分款可優先拿。",
  },
  "hypermarket-dinner": {
    budgetId: "hypermarket-dinner",
    channelHint: "家樂福／大潤發／好市多中段",
    priceRange: "NT$450–800",
    vivinoThreshold: "紅酒 3.9★ 以上・800 評以上",
    avoidList: [
      "年份寫了但產區分類模糊、無法對照產區法規的紅酒",
      "誤以為所有「Reserve」都經過法定桶陳（只有西班牙 Reserva 與義大利 Riserva 有強制陳年法規）",
      "任何宣稱「法國 AOC」卻無具體村莊或子產區名稱的平價酒",
    ],
    shelfTip:
      "鎖定酒標上有西班牙 Reserva / Crianza、法國 Côtes du Rhône Villages、Appassimento、Cru Bourgeois 或 Chianti Classico 的酒款。若每天只想睡前喝一杯怕氧化，可挑 3L 真空內袋盒裝（BIB），開瓶後約可保鮮 30 天。",
  },
  "costco-business": {
    budgetId: "costco-business",
    channelHint: "好市多高階／微風／酒專通路",
    priceRange: "NT$800+",
    vivinoThreshold: "紅酒 4.0★ 以上・1,000 評以上",
    avoidList: [
      "香檳或甜白酒以外的任何含糖量過高的「紅酒」標示產品（Piedmont Sweet Red 微甜氣泡屬甜點酒，不適合牛排正餐）",
      "年份與產區分級皆不清楚、僅靠品牌名氣的高價酒",
      "未標示年份與產區分級、僅靠厚重瓶身或金獎貼紙撐場的高價酒",
    ],
    shelfTip:
      "這個價位帶可以直接看產區名：Napa Valley、Barossa Valley、Rioja Gran Reserva、Pauillac 或 Saint-Émilion、Châteauneuf-du-Pape、Barolo。買 Barolo 時年輕年份一定要預留長時間醒酒；好市多價卡有 * / + 記號代表 seasonal 出清，遇到知名產區值得先查年份與 Vivino 評分數。",
  },
};

/**
 * 台灣超市常見紅酒原型（10–12 組）。
 *
 * WSET 準確性守則：
 * - 每組的產區、品種、氣候與酒標分級皆符合 WSET L2 事實。
 * - grapeSlug 一律對應 grape-varieties.ts 既有的 8 支紅葡萄 slug。
 * - 低預算帶（px-mart-daily）只配置有明確產區與品種標示的原型。
 */
export const shelfPickerProfiles: ShelfPickerProfile[] = [
  {
    id: "puglia-appassimento",
    occasions: ["chinese-banquet", "crowd-pleaser"],
    budgets: ["px-mart-daily", "hypermarket-dinner"],
    palates: ["soft-fruity"],
    grapeName: "Negroamaro / Primitivo Appassimento",
    regionLabel: "Puglia 南義普利亞",
    country: "Italy",
    labelKeywords: ["Appassimento", "Primitivo", "Negroamaro", "Amarone-style"],
    whyItWorks:
      "風乾葡萄法把糖分與風味濃縮，酒體飽滿、尾韻帶微甜，單寧因熟成而圓潤，幾乎不會在聚餐中讓任何人皺眉。",
    tableScript:
      "配今天的滷燉或紅燒肉，南義這種風乾葡萄法最穩。果香集中、帶一點微甜，單寧也不咬口。",
    servingTemp: "15–17°C",
    decantingTip: "開瓶先醒 15–20 分鐘讓果香打開，糖感較高時可稍降溫度。",
    wsetHook:
      "WSET L2：Appassimento 讓葡萄脫水濃縮，酒精與殘糖上升、單寧圓潤，典型香氣為葡萄乾、無花果乾與甜香料。",
    matchRegions: ["puglia", "appassimento", "negroamaro", "aglianico"],
    matchGrapes: ["negroamaro", "aglianico", "primitivo"],
  },
  {
    id: "chile-central-cabernet",
    occasions: ["steak-bbq"],
    budgets: ["px-mart-daily", "hypermarket-dinner"],
    palates: ["bold-structured"],
    grapeName: "Cabernet Sauvignon",
    grapeSlug: "cabernet-sauvignon",
    regionLabel: "Central Valley / Colchagua 智利",
    country: "Chile",
    labelKeywords: ["Cabernet Sauvignon", "Reserva", "Colchagua Valley"],
    whyItWorks:
      "智利 Central Valley 的 Cabernet Sauvignon 果味飽滿、酸度穩定，在這個價位帶能提供撐得住牛排的結構，CP 值高。",
    tableScript:
      "牛排上桌選智利 Cabernet 就對了，黑醋栗跟雪松的香氣夠撐肉，價錢也不會讓人壓力太大。",
    servingTemp: "16–18°C",
    decantingTip: "醒 30 分鐘，年輕酒款需要時間讓單寧鬆開。",
    wsetHook:
      "WSET L2：Cabernet Sauvignon 高單寧、高酸，一級香氣為黑色水果（黑醋栗、黑櫻桃）與草本（青椒、薄荷）。",
    matchRegions: ["central valley", "colchagua", "cabernet sauvignon"],
    matchGrapes: ["cabernet sauvignon", "cabernet"],
  },
  {
    id: "california-merlot",
    occasions: ["steak-bbq", "crowd-pleaser", "cheese-solo"],
    budgets: ["px-mart-daily", "hypermarket-dinner"],
    palates: ["soft-fruity"],
    grapeName: "Merlot",
    grapeSlug: "merlot",
    regionLabel: "Central Valley 加州 / Chile",
    country: "USA / Chile",
    labelKeywords: ["Merlot", "Central Valley", "Colchagua", "California"],
    whyItWorks:
      "Merlot 單寧較柔、熟果甜感明顯，是最不容易踩雷的安全牌；同一支也能搭烤雞、燉肉與起司。",
    tableScript:
      "怕澀的話先從 Merlot 喝起，圓潤好入口、單寧柔，桌上不喝重單寧的人也能跟，配起司也穩。",
    servingTemp: "15–16°C",
    decantingTip: "不需長醒，開瓶即飲可保留最飽滿的熟果香。",
    wsetHook:
      "WSET L1：Merlot 在波爾多右岸為主導品種，單寧通常低於 Cabernet Sauvignon，貢獻圓潤度與果味。",
    matchRegions: ["central valley", "colchagua", "merlot"],
    matchGrapes: ["merlot"],
  },
  {
    id: "barossa-shiraz",
    occasions: ["steak-bbq", "chinese-banquet"],
    budgets: ["px-mart-daily", "hypermarket-dinner"],
    palates: ["bold-structured"],
    grapeName: "Shiraz / Syrah",
    grapeSlug: "syrah-shiraz",
    regionLabel: "South Eastern Australia / Barossa Valley",
    country: "Australia",
    labelKeywords: ["Shiraz", "Barossa Valley", "South Eastern Australia"],
    whyItWorks:
      "澳洲 Shiraz 果味甜美、酒精度高、黑胡椒與煙燻調強烈，烤肉與重口味桌菜都壓得住。",
    tableScript:
      "炭烤跟台式熱炒都推澳洲 Shiraz，黑胡椒與煙燻調明顯，甜度也夠，很少人會踩雷。",
    servingTemp: "16–18°C",
    decantingTip: "醒 30–45 分鐘，讓甜熟果香與厚單寧分開。",
    wsetHook:
      "WSET L1：澳洲 Shiraz 因高酒精度與成熟度，帶黑莓、黑胡椒與甘草，與法國 Syrah 的細緻胡椒調形成對照。",
    matchRegions: [
      "south eastern australia",
      "barossa valley",
      "barossa",
      "shiraz",
    ],
    matchGrapes: ["shiraz", "syrah"],
  },
  {
    id: "mendoza-malbec",
    occasions: ["steak-bbq", "crowd-pleaser"],
    budgets: ["px-mart-daily", "hypermarket-dinner"],
    palates: ["bold-structured", "soft-fruity", "crisp-food-friendly"],
    grapeName: "Malbec",
    regionLabel: "Mendoza / Salta 阿根廷",
    country: "Argentina",
    labelKeywords: ["Malbec", "Mendoza", "Salta", "Calchaquí Valley"],
    whyItWorks:
      "Mendoza 與北部高海拔 Salta（1,700 公尺以上）的 Malbec 果味集中、帶黑莓與可可香，高海拔日夜溫差留住酸度，單寧中等偏柔，日常價位很容易買到飽滿好喝的一瓶。",
    tableScript:
      "Malbec 這類果味集中，有可可跟黑莓感，單寧又不會太硬，配牛排很穩。",
    servingTemp: "16–17°C",
    decantingTip: "醒 20–30 分鐘即可，甜熟果香需要一點時間展開。",
    wsetHook:
      "WSET L2：阿根廷是高海拔調節炎熱緯度的經典考題，Mendoza 靠安地斯山脈海拔與雪水灌溉，Salta（Calchaquí Valley）更達 1,700 公尺以上，日照強但夜溫低，造就深色厚皮、濃郁黑果與鮮明酸度。",
    matchRegions: ["mendoza", "salta", "calchaqui", "malbec"],
    matchGrapes: ["malbec"],
  },
  {
    id: "rioja-tempranillo",
    occasions: ["chinese-banquet", "cheese-solo", "crowd-pleaser"],
    budgets: ["hypermarket-dinner", "costco-business"],
    palates: ["soft-fruity", "bold-structured"],
    grapeName: "Tempranillo",
    grapeSlug: "tempranillo",
    regionLabel: "Rioja 西班牙",
    country: "Spain",
    labelKeywords: ["Tempranillo", "Crianza", "Reserva", "Rioja"],
    whyItWorks:
      "Rioja 的 Crianza 與 Reserva 帶有皮革、香草與成熟紅果，酸度中等，是台灣超市最容易辨識價位的西班牙酒款。",
    tableScript:
      "西班牙酒想找好入門的價位帶，Rioja 會是個安全答案，紅果加一點香草皮革調。",
    servingTemp: "16–17°C",
    decantingTip: "Crianza 醒 20 分鐘；Reserva 可醒 30 分鐘讓香草與皮革調展開。",
    wsetHook:
      "WSET L1：Tempranillo 是西班牙最主要紅葡萄，Rioja 以橡木桶熟成帶出香草、椰香與皮革調為核心考點。",
    matchRegions: ["rioja", "tempranillo", "crianza", "reserva"],
    matchGrapes: ["tempranillo"],
  },
  {
    id: "garnacha-cotes-du-rhone",
    occasions: ["chinese-banquet", "crowd-pleaser", "steak-bbq"],
    budgets: ["px-mart-daily", "hypermarket-dinner"],
    palates: ["soft-fruity", "bold-structured", "crisp-food-friendly"],
    grapeName: "Grenache / Garnacha",
    grapeSlug: "grenache",
    regionLabel: "南隆河 Côtes du Rhône / 西班牙 Garnacha",
    country: "France / Spain",
    labelKeywords: ["Grenache", "Garnacha", "Côtes du Rhône", "Campo de Borja"],
    whyItWorks:
      "Grenache 高酒精度、甜熟紅果加白胡椒，單寧溫和，是最不需要學就能在貨架上認出來的品種之一。",
    tableScript:
      "桌上有中菜或燉肉就選 Grenache，甜熟果香明顯、帶一點白胡椒，配什麼都不太會出錯。",
    servingTemp: "15–17°C",
    decantingTip: "醒 15–20 分鐘即可，避免過度氧化讓甜果香變平。",
    wsetHook:
      "WSET L2：Grenache 高酒精度、單寧中低，典型香氣為紅莓果與白胡椒；Châteauneuf-du-Pape 以 Grenache 為主，常與 Syrah、Mourvèdre 混釀。",
    matchRegions: [
      "cotes du rhone",
      "chateauneuf-du-pape",
      "grenache",
      "garnacha",
      "rhone",
    ],
    matchGrapes: ["grenache", "garnacha"],
  },
  {
    id: "chianti-classico-sangiovese",
    occasions: ["chinese-banquet", "cheese-solo"],
    budgets: ["hypermarket-dinner", "costco-business"],
    palates: ["crisp-food-friendly"],
    grapeName: "Sangiovese",
    grapeSlug: "sangiovese",
    regionLabel: "Toscana 托斯卡尼",
    country: "Italy",
    labelKeywords: ["Chianti Classico", "Sangiovese", "Toscana", "Chianti"],
    whyItWorks:
      "Chianti Classico 高酸、單寧適中，酸櫻桃與番茄葉的香氣線條俐落，是義大利酒裡最好搭餐桌又不失個性的選擇。",
    tableScript:
      "Chianti Classico 走的是俐落路線，酸度漂亮、有番茄葉與乾草本香氣，配番茄與起司都很合。",
    servingTemp: "15–16°C",
    decantingTip: "年輕 Chianti 醒 20–30 分鐘；Riserva 版本可醒更久。",
    wsetHook:
      "WSET L2：Sangiovese 高酸、中等單寧，典型香氣為酸櫻桃、番茄葉與乾燥香草，是「酸度支撐餐搭」的教科書案例。",
    matchRegions: ["chianti classico", "toscana", "tuscany", "chianti"],
    matchGrapes: ["sangiovese"],
  },
  {
    id: "pinot-noir-cool-climate",
    occasions: ["cheese-solo", "crowd-pleaser"],
    budgets: ["hypermarket-dinner", "costco-business"],
    palates: ["soft-fruity", "crisp-food-friendly"],
    grapeName: "Pinot Noir",
    grapeSlug: "pinot-noir",
    regionLabel: "紐西蘭 / 俄勒岡 / 勃艮第",
    country: "New Zealand / USA / France",
    labelKeywords: ["Pinot Noir", "Central Otago", "Willamette Valley", "Burgundy"],
    whyItWorks:
      "Pinot Noir 單寧低、香氣細緻，起司與鹹點是它的主場；但要避開價格低廉、產區不明的調合型 Pinot Noir。",
    tableScript:
      "起司拼盤配 Pinot Noir 最舒服，香氣細緻、單寧也輕，入口幾乎沒負擔。",
    servingTemp: "14–16°C",
    decantingTip: "不需久醒，開瓶後在杯中慢慢醒開即可，過度醒酒會讓香氣變平。",
    wsetHook:
      "WSET L2：Pinot Noir 高酸、低單寧、細長香氣，冷涼產區最能表現其細緻度、明亮酸度與透明感。",
    matchRegions: [
      "central otago",
      "willamette valley",
      "oregon",
      "burgundy",
      "pinot noir",
    ],
    matchGrapes: ["pinot noir", "pinot"],
  },
  {
    id: "bordeaux-left-bank-cabernet",
    occasions: ["steak-bbq"],
    budgets: ["costco-business"],
    palates: ["bold-structured"],
    grapeName: "Cabernet Sauvignon（波爾多左岸）",
    grapeSlug: "cabernet-sauvignon",
    regionLabel: "波爾多左岸 Médoc / Napa Valley",
    country: "France / USA",
    labelKeywords: [
      "Pauillac",
      "Saint-Estèphe",
      "Margaux",
      "Haut-Médoc",
      "Napa Valley",
      "Cabernet Sauvignon",
    ],
    whyItWorks:
      "正式宴席需要骨架與名產區撐場：波爾多左岸的 Cabernet Sauvignon 高單寧高酸，瓶陳後的雪松與皮革調最見實力。",
    tableScript:
      "正式場合要排場，波爾多左岸的 Cabernet 最穩，結構厚、帶雪松與菸草調。",
    servingTemp: "17–18°C",
    decantingTip: "醒 60 分鐘以上，年份酒的話可更久，讓單寧與香氣完全展開。",
    wsetHook:
      "WSET L2：波爾多左岸以 Cabernet Sauvignon 為主導，涼冷氣候維持高酸高單寧，黏土石灰岩土壤進一步強化陳年潛力。",
    matchRegions: [
      "bordeaux",
      "pauillac",
      "saint-estephe",
      "saint-estèphe",
      "margaux",
      "haut-medoc",
      "napa valley",
    ],
    matchGrapes: ["cabernet sauvignon", "cabernet"],
  },
  {
    id: "rioja-gran-reserva",
    occasions: ["chinese-banquet", "cheese-solo", "crowd-pleaser"],
    budgets: ["costco-business"],
    palates: ["soft-fruity", "bold-structured"],
    grapeName: "Tempranillo（Gran Reserva）",
    grapeSlug: "tempranillo",
    regionLabel: "Rioja Gran Reserva / 其他西班牙 DO",
    country: "Spain",
    labelKeywords: ["Gran Reserva", "Reserva", "Tempranillo", "Rioja", "Ribera del Duero"],
    whyItWorks:
      "Gran Reserva 經過更長的橡木桶與瓶陳，香草、椰香與成熟紅果都已發展出來，是送禮與正式聚餐的安全牌。",
    tableScript:
      "Gran Reserva 送禮或正式聚餐都不會失禮，橡木桶的香草跟成熟紅果都很清楚。",
    servingTemp: "17–18°C",
    decantingTip: "醒 60 分鐘以上，讓長陳年的香草與皮革調完全展開。",
    wsetHook:
      "WSET L2：Gran Reserva 需要最長的橡木桶熟成與瓶陳週期，是西班牙紅酒分級中熟成時間最長的級別之一。",
    matchRegions: [
      "rioja",
      "gran reserva",
      "reserva",
      "ribera del duero",
    ],
    matchGrapes: ["tempranillo"],
  },
  {
    id: "nebbiolo-barolo",
    occasions: ["steak-bbq", "cheese-solo"],
    budgets: ["costco-business"],
    palates: ["bold-structured", "crisp-food-friendly"],
    grapeName: "Nebbiolo（Barolo）",
    grapeSlug: "nebbiolo",
    regionLabel: "Piemonte 皮埃蒙特",
    country: "Italy",
    labelKeywords: ["Barolo", "Nebbiolo", "Piemonte", "Barbaresco", "Langhe"],
    whyItWorks:
      "Barolo 高酸高單寧，年輕時緊澀卻香氣細緻，是送禮最有分量、也需要最多耐心的一種選擇。",
    tableScript:
      "今天這桌要最有分量的一瓶，Barolo 需要耐心，醒開後會有玫瑰與土壤的香氣。",
    servingTemp: "17–18°C",
    decantingTip: "年輕 Barolo 建議醒 60–90 分鐘讓緊密單寧鬆開；10 年以上老年份只需輕柔過濾酒渣、短時間醒酒即可。",
    wsetHook:
      "WSET L2：Nebbiolo 高酸、高單寧但香氣細緻，必須長期陳年發展玫瑰、焦油、皮革與乾草本的三級香氣。",
    matchRegions: ["barolo", "piemonte", "piedmont", "barbaresco", "langhe"],
    matchGrapes: ["nebbiolo"],
  },
  {
    id: "chateauneuf-du-pape",
    occasions: ["steak-bbq", "chinese-banquet"],
    budgets: ["costco-business"],
    palates: ["bold-structured"],
    grapeName: "Grenache 為主的南隆河混釀",
    grapeSlug: "grenache",
    regionLabel: "Châteauneuf-du-Pape 南隆河",
    country: "France",
    labelKeywords: [
      "Châteauneuf-du-Pape",
      "Côtes du Rhône",
      "Grenache",
      "Mourvèdre",
    ],
    whyItWorks:
      "Châteauneuf-du-Pape 以 Grenache 為主、法定的多種輔助品種混釀，飽滿紅果加白胡椒，是法國產區中最有辨識度的紅酒之一。",
    tableScript:
      "法國南隆河的名產區 Châteauneuf-du-Pape 很好認，紅果飽滿帶白胡椒。",
    servingTemp: "16–18°C",
    decantingTip: "醒 45–60 分鐘，讓厚實酒體與胡椒香氣展開。",
    wsetHook:
      "WSET L2：Châteauneuf-du-Pape 以 Grenache 為主，常與 Syrah、Mourvèdre 等法定輔助品種混釀，溫暖地中海氣候帶來飽滿果味與較高酒精度。",
    matchRegions: [
      "chateauneuf-du-pape",
      "cotes du rhone",
      "rhone",
      "grenache",
    ],
    matchGrapes: ["grenache", "garnacha", "mourvedre", "mourvèdre"],
  },
];
