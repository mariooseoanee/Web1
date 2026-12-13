export type ThemeMode = 'light' | 'dark';

export type FinishId = 'silver' | 'orange' | 'matte-black';
export type CpuId = 'r5-7600' | 'r7-9700x' | 'r9-9950x';
export type GpuId = 'igpu' | 'rtx-4060' | 'rtx-4070-super' | 'rtx-4080-super';
export type RamId = '16gb' | '32gb' | '64gb';
export type StorageId = '500gb' | '1tb' | '4tb-dual';
export type PsuId = '550w' | '750w' | '850w';

export type ComponentCategory =
  | 'finish'
  | 'cpu'
  | 'gpu'
  | 'ram'
  | 'storage'
  | 'psu';

export interface ComponentOption<T extends string = string> {
  id: T;
  code: string;
  name: string;
  spec: string;
  price: number;
  tdpWatts: number;
  swatchHex?: string;
  wattageCapacity?: number;
}

export interface BuildConfig {
  finish: FinishId;
  cpu: CpuId;
  gpu: GpuId;
  ram: RamId;
  storage: StorageId;
  psu: PsuId;
}

export type PowerStatus = 'optimal' | 'tight' | 'insufficient';

export interface FocusScore {
  label: string;
  detail: string;
  score: number;
}

export interface BuildMetrics {
  totalPrice: number;
  totalTdp: number;
  psuCapacity: number;
  powerStatus: PowerStatus;
  estimatedNoiseDba: number;
  profileTitle: string;
  profileSummary: string;
  focusScores: FocusScore[];
  compatibilityNote: string | null;
}

export type KitCategory = 'estudio' | 'gaming' | 'creacion' | 'workstation';

export interface KitBenchmark {
  app: string;
  metric: string;
  value: string;
}

export interface PrebuiltKit {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: KitCategory;
  role: string;
  description: string;
  deliveryHours: number;
  highlights: string[];
  benchmarks: KitBenchmark[];
  config: BuildConfig;
  recommended?: boolean;
}

export interface EnrichedKit extends PrebuiltKit {
  metrics: BuildMetrics;
}

export type CommunitySort = 'mejores' | 'recientes' | 'precio-asc' | 'precio-desc';

export interface WorkshopNote {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface SavedBuild {
  id: string;
  name: string;
  author: string;
  ratingSum: number;
  ratingCount: number;
  averageRating: number;
  config: BuildConfig;
  metrics: BuildMetrics;
  notes: WorkshopNote[];
  createdAt: string;
  updatedAt: string;
}

export interface WorkshopSummary {
  total: number;
  totalVotes: number;
  avgRating: number;
  avgPrice: number;
  topRatedName: string | null;
}

export interface ComponentCatalogGroup {
  category: ComponentCategory;
  stepNumber: string;
  title: string;
  subtitle: string;
  options: ComponentOption[];
}
