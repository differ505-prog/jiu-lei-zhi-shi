export type WineType =
  | "Red"
  | "White"
  | "Rose"
  | "Rosé"
  | "Sparkling"
  | "Champagne"
  | "Guide";

export interface SpiritNote {
  slug: string;
  title: string;
  type: string;
  category: string;
  region: string;
  abv: string;
  cask_type: string[];
  flavor_profile: string[];
  my_rating: string;
  tasting_date: string;
  tags: string[];
  content: string;
}

export type WsetScaleLevel = "Low" | "Medium-" | "Medium" | "Medium+" | "High";
export type WsetBodyLevel = "Light" | "Medium-" | "Medium" | "Medium+" | "Full";
export type WsetFinishLevel =
  | "Short"
  | "Medium-"
  | "Medium"
  | "Medium+"
  | "Long";
export type WsetCourseLevel = "L1" | "L2" | "L3";

export interface WsetSatProfile {
  acidity: WsetScaleLevel;
  tannin: WsetScaleLevel;
  alcohol: WsetScaleLevel;
  body: WsetBodyLevel;
  finish: WsetFinishLevel;
  primary_aromas: string[];
  secondary_aromas?: string[];
  tertiary_aromas?: string[];
  quality_level?: string;
}

export interface WineWsetMetadata {
  level?: WsetCourseLevel;
  region_id?: string;
  winemaking_ids?: string[];
  exam_keywords?: string[];
  sat?: WsetSatProfile;
}

export interface WinePurchaseRecord {
  channel: string;
  price: number;
  date: string;
  note?: string;
}

export interface WineNote {
  slug: string;
  title: string;
  type: WineType;
  vintage: string;
  region: string;
  country: string;
  grape_variety: string[];
  sweetness: string;
  body: string;
  flavor_profile: string[];
  my_rating: string;
  tasting_date: string;
  tags: string[];
  cover_image?: string;
  cover_image_alt?: string;
  business_pitch?: string;
  occasion?: string[];
  wset?: WineWsetMetadata;
  purchase_records?: WinePurchaseRecord[];
  content: string;
}

export interface SakeNote {
  slug: string;
  title: string;
  type: "Sake";
  category: string;
  brewery: string;
  prefecture: string;
  rice_variety: string;
  seimaibuai: string;
  sake_meter_value: string;
  acidity: string;
  abv: string;
  flavor_profile: string[];
  my_rating: string;
  tasting_date: string;
  tags: string[];
  content: string;
}

export interface MixologyNote {
  slug: string;
  title: string;
  category: string;
  difficulty: string;
  equipment_needed: string[];
  tags: string[];
  content: string;
}

export interface BeerNote {
  slug: string;
  title: string;
  style: string;
  brewery: string;
  country: string;
  abv: string;
  ibu: string;
  serving_temp: string;
  flavor_profile: string[];
  pairing: string[];
  my_rating: string;
  tasting_date: string;
  tags: string[];
  content: string;
}

export interface GrapeVarietyProfile {
  slug: string;
  name: string;
  aliases: string[];
  category: "紅葡萄" | "白葡萄";
  body: string;
  acidity: string;
  tannin?: string;
  aromaticIntensity: string;
  signatureFlavors: string[];
  texture: string;
  bestFor: string[];
  styleNotes: string[];
  summary: string;
  wsetLevel?: "L1" | "L2";
  climate?: string;
  classicRegions?: string[];
  businessPitch?: string;
  bestOccasions?: string[];
  examTip?: string;
}

export type ContentKind =
  | "spirits"
  | "wines"
  | "sakes"
  | "mixology"
  | "beers";

export interface BusinessScenarioCard {
  id: string;
  title: string;
  subtitle: string;
  recommendedGrapes: string[];
  menuKeywords: string[];
  servingTemp: string;
  decantingGuide: string;
  tableScript: string;
  avoidNote: string;
}

export interface WsetEtiquetteStep {
  step: string;
  title: string;
  businessAction: string;
  wsetReason: string;
}

export interface WsetRedRegionCard {
  id: string;
  name: string;
  country: string;
  climate: string;
  keyGrapes: string[];
  menuSignals: string[];
  businessPitch: string;
  bestOccasions: string[];
  examCausality: string;
  examKeywords: string[];
  matchKeywords: string[];
}

export interface WsetWinemakingCard {
  id: string;
  title: string;
  englishTerm: string;
  businessTakeaway: string;
  tableScript: string;
  examMechanism: string;
  aromaImpact: string[];
  matchKeywords: string[];
}

export interface WsetFlashcard {
  id: string;
  category: "商場應對" | "品種與產區" | "釀造與 SAT";
  prompt: string;
  businessAnswer: string;
  examKeypoint: string;
}

export interface WsetProgressItem {
  id: string;
  matchedWineSlugs: string[];
}

export interface WsetProgressSummary {
  totalRedNotes: number;
  unlockedGrapeSlugs: Record<string, string[]>;
  unlockedRegionIds: Record<string, string[]>;
  unlockedWinemakingIds: Record<string, string[]>;
}

export interface LatestNotesByCategory {
  spirits: SpiritNote[];
  wines: WineNote[];
  sakes: SakeNote[];
  mixology: MixologyNote[];
  beers: BeerNote[];
}

export type ShelfOccasionId =
  | "steak-bbq"
  | "chinese-banquet"
  | "cheese-solo"
  | "crowd-pleaser";

export type ShelfBudgetId =
  | "px-mart-daily"
  | "hypermarket-dinner"
  | "costco-business";

export type ShelfPalateId =
  | "soft-fruity"
  | "bold-structured"
  | "crisp-food-friendly";

export interface ShelfOption<T extends string> {
  id: T;
  label: string;
  subtitle: string;
  badge: string;
}

export interface ShelfPickerProfile {
  id: string;
  occasions: ShelfOccasionId[];
  budgets: ShelfBudgetId[];
  palates: ShelfPalateId[];
  grapeName: string;
  grapeSlug?: string;
  regionLabel: string;
  country: string;
  labelKeywords: string[];
  whyItWorks: string;
  tableScript: string;
  servingTemp: string;
  decantingTip: string;
  wsetHook: string;
  matchRegions: string[];
  matchGrapes: string[];
}

export interface ShelfWineMatch extends ShelfPickerProfile {
  rank: "首選" | "備案";
}

export interface ShelfBudgetRule {
  budgetId: ShelfBudgetId;
  channelHint: string;
  priceRange: string;
  vivinoThreshold: string;
  avoidList: string[];
  shelfTip: string;
}

export interface ShelfPickerResult {
  primary: ShelfWineMatch;
  backup: ShelfWineMatch;
  budgetRule: ShelfBudgetRule;
  matchedNoteSlugs: string[];
}
