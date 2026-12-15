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

export const BASE_MOTHERBOARD_PRICE = 140; // Placa base B650M + ventiladores base
export const BASE_SYSTEM_TDP = 40; // Placa base + periféricos internos + ventilación

export const FINISH_OPTIONS: ComponentOption<FinishId>[] = [
  {
    id: 'silver',
    code: 'CAJ-01',
    name: 'Aluminio Natural',
    spec: 'Torre compacta, lateral cristal/malla',
    price: 110,
    tdpWatts: 0,
    swatchHex: '#D8D6CF',
  },
  {
    id: 'orange',
    code: 'CAJ-02',
    name: 'Naranja Técnico',
    spec: 'Acabado cerámico RAL 2004, filtro magnético',
    price: 140,
    tdpWatts: 0,
    swatchHex: '#EA4B17',
  },
  {
    id: 'matte-black',
    code: 'CAJ-03',
    name: 'Negro Mate',
    spec: 'Acero anodizado microgranulado, flujo alto',
    price: 125,
    tdpWatts: 0,
    swatchHex: '#23252A',
  },
];

export const CPU_OPTIONS: ComponentOption<CpuId>[] = [
  {
    id: 'r5-7600',
    code: 'CPU-01',
    name: 'AMD Ryzen 5 7600',
    spec: '6 núcleos, 5,1 GHz, gráficos Radeon iGPU',
    price: 195,
    tdpWatts: 65,
  },
  {
    id: 'r7-9700x',
    code: 'CPU-02',
    name: 'AMD Ryzen 7 9700X',
    spec: '8 núcleos, 5,5 GHz, disipador torre incluido',
    price: 340,
    tdpWatts: 88,
  },
  {
    id: 'r9-9950x',
    code: 'CPU-03',
    name: 'AMD Ryzen 9 9950X',
    spec: '16 núcleos, 5,7 GHz, doble torre CPU',
    price: 620,
    tdpWatts: 170,
  },
];

export const GPU_OPTIONS: ComponentOption<GpuId>[] = [
  {
    id: 'igpu',
    code: 'GPU-00',
    name: 'Gráficos integrados (Sin dedicada)',
    spec: 'Salida HDMI/DP, ideal estudio y oficina',
    price: 0,
    tdpWatts: 0,
  },
  {
    id: 'rtx-4060',
    code: 'GPU-01',
    name: 'RTX 4060 Dual 8 GB',
    spec: '8 GB GDDR6, 1080p Alto y edición ligera',
    price: 310,
    tdpWatts: 115,
  },
  {
    id: 'rtx-4070-super',
    code: 'GPU-02',
    name: 'RTX 4070 Super 12 GB',
    spec: '12 GB GDDR6X, 1440p Ultra y 3D',
    price: 620,
    tdpWatts: 220,
  },
  {
    id: 'rtx-4080-super',
    code: 'GPU-03',
    name: 'RTX 4080 Super 16 GB',
    spec: '16 GB GDDR6X, 4K, render e IA local',
    price: 1050,
    tdpWatts: 320,
  },
];

export const RAM_OPTIONS: ComponentOption<RamId>[] = [
  {
    id: '16gb',
    code: 'RAM-01',
    name: '16 GB DDR5 (2×8 GB)',
    spec: '5600 MT/s, uso diario y multitarea',
    price: 65,
    tdpWatts: 8,
  },
  {
    id: '32gb',
    code: 'RAM-02',
    name: '32 GB DDR5 (2×16 GB)',
    spec: '6000 MT/s CL30, gaming y creación',
    price: 120,
    tdpWatts: 12,
  },
  {
    id: '64gb',
    code: 'RAM-03',
    name: '64 GB DDR5 (4×16 GB)',
    spec: '6000 MT/s, edición 4K, VM y datasets',
    price: 250,
    tdpWatts: 18,
  },
];

export const STORAGE_OPTIONS: ComponentOption<StorageId>[] = [
  {
    id: '500gb',
    code: 'SSD-01',
    name: '500 GB NVMe M.2',
    spec: 'PCIe 4.0, sistema y programas base',
    price: 45,
    tdpWatts: 4,
  },
  {
    id: '1tb',
    code: 'SSD-02',
    name: '1 TB NVMe M.2 Disipado',
    spec: '7000 MB/s, juegos y proyectos activos',
    price: 85,
    tdpWatts: 6,
  },
  {
    id: '4tb-dual',
    code: 'SSD-03',
    name: '4 TB Dual NVMe (2×2 TB)',
    spec: 'Doble ranura M.2, librerías vídeo e IA',
    price: 290,
    tdpWatts: 10,
  },
];

export const PSU_OPTIONS: ComponentOption<PsuId>[] = [
  {
    id: '550w',
    code: 'PSU-01',
    name: '550 W 80+ Bronze',
    spec: 'Suficiente para iGPU o RTX 4060',
    price: 60,
    tdpWatts: 0,
    wattageCapacity: 550,
  },
  {
    id: '750w',
    code: 'PSU-02',
    name: '750 W 80+ Gold Modular',
    spec: 'Estándar silencioso, hasta RTX 4070 Super',
    price: 110,
    tdpWatts: 0,
    wattageCapacity: 750,
  },
  {
    id: '850w',
    code: 'PSU-03',
    name: '850 W 80+ Platinum ATX 3.1',
    spec: 'Conector 12VHPWR directo, para RTX 4080+',
    price: 155,
    tdpWatts: 0,
    wattageCapacity: 850,
  },
];

export const DEFAULT_CONFIG: BuildConfig = {
  finish: 'silver',
  cpu: 'r7-9700x',
  gpu: 'rtx-4070-super',
  ram: '32gb',
  storage: '1tb',
  psu: '750w',
};

export const PREBUILT_KITS: PrebuiltKit[] = [
  {
    id: 'core',
    slug: 'core',
    code: 'PC // CORE',
    name: 'Core',
    category: 'estudio',
    role: 'Estudio, ofimática y programación',
    description:
      'Equipo equilibrado, silencioso y eficiente para clases, desarrollo web, navegación intensiva y oficina en casa.',
    deliveryHours: 24,
    highlights: [
      'Arranque frío en 9 s con NVMe PCIe 4.0 y BIOS optimizada',
      'Curva acústica de 24 dBA prácticamente inaudible sobre escritorio',
      'Ranura PCIe x16 libre para instalar gráfica dedicada en el futuro',
    ],
    benchmarks: [
      { app: 'Next.js / Vite Build', metric: 'Compilación limpia', value: '3,4 s' },
      { app: 'Multitarea 40 pestañas', metric: 'Consumo RAM libre', value: '62 %' },
      { app: 'Ruido en carga sostenida', metric: 'Medición a 50 cm', value: '24 dBA' },
    ],
    config: {
      finish: 'silver',
      cpu: 'r5-7600',
      gpu: 'igpu',
      ram: '16gb',
      storage: '500gb',
      psu: '550w',
    },
  },
  {
    id: 'creator-mini',
    slug: 'creator-mini',
    code: 'PC // CREATOR',
    name: 'Creator Mini',
    category: 'creacion',
    role: 'Fotografía, diseño y código con GPU',
    description:
      'Configuración compacta en aluminio con 8 núcleos y RTX 4060 para retoque RAW, Figma, edición 1080p/4K ligera y juego ocasional.',
    deliveryHours: 48,
    highlights: [
      '8 núcleos Zen 5 con disipación por aire de torre simple silenciosa',
      '32 GB DDR5 a 6000 MT/s para proyectos pesados en paralelo',
      'Consumo contenido con fuente 550 W trabajando en su banda óptima',
    ],
    benchmarks: [
      { app: 'Lightroom Classic', metric: 'Exportación 100 RAW', value: '38 s' },
      { app: 'Cyberpunk 2077 (1080p)', metric: 'Alto + DLSS Calidad', value: '96 FPS' },
      { app: 'Docker + IDE + Navegador', metric: 'Carga térmica CPU', value: '61 °C' },
    ],
    config: {
      finish: 'silver',
      cpu: 'r7-9700x',
      gpu: 'rtx-4060',
      ram: '32gb',
      storage: '1tb',
      psu: '550w',
    },
  },
  {
    id: 'studio',
    slug: 'studio',
    code: 'PC // STUDIO',
    name: 'Studio',
    category: 'gaming',
    role: 'Gaming 1440p y creación de contenido',
    description:
      'Nuestro punto dulce personal: mueve juegos actuales en 1440p Ultra, edición de vídeo 4K y proyectos 3D sin ruido molesto.',
    deliveryHours: 48,
    recommended: true,
    highlights: [
      'Acabado Naranja Técnico RAL 2004 con filtro magnético frontal',
      'RTX 4070 Super de 12 GB con doble ventilador y flujo horizontal directo',
      'Fuente modular 750 W 80+ Gold con margen amplio para picos de GPU',
    ],
    benchmarks: [
      { app: 'Blender Classroom', metric: 'Render GPU OptiX', value: '14,2 s' },
      { app: 'DaVinci Resolve 4K', metric: 'Timeline H.265 10-bit', value: '60 FPS' },
      { app: 'Juegos AAA 1440p Ultra', metric: 'Media de fotogramas', value: '118 FPS' },
    ],
    config: {
      finish: 'orange',
      cpu: 'r7-9700x',
      gpu: 'rtx-4070-super',
      ram: '32gb',
      storage: '1tb',
      psu: '750w',
    },
  },
  {
    id: 'workstation',
    slug: 'workstation',
    code: 'PC // WORKSTATION',
    name: 'Workstation',
    category: 'workstation',
    role: 'Render 3D, vídeo 4K e IA local',
    description:
      'Configuración tope de gama con 16 núcleos, 16 GB de VRAM y 64 GB de RAM para entrenar modelos, compilar o jugar en 4K.',
    deliveryHours: 72,
    highlights: [
      'Doble torre CPU para sostener 170 W en compilaciones e inferencia',
      '4 TB Dual NVMe en dos ranuras M.2 para librerías y datasets locales',
      'Fuente 850 W 80+ Platinum ATX 3.1 con cable 12VHPWR nativo',
    ],
    benchmarks: [
      { app: 'Llama 3 8B / 14B Q4', metric: 'Velocidad de tokens', value: '68 tok/s' },
      { app: 'Unreal Engine 5.4', metric: 'Compilación de shaders', value: '1m 12s' },
      { app: 'Gaming 4K Ultra', metric: 'Media nativa / DLSS', value: '94 FPS' },
    ],
    config: {
      finish: 'matte-black',
      cpu: 'r9-9950x',
      gpu: 'rtx-4080-super',
      ram: '64gb',
      storage: '4tb-dual',
      psu: '850w',
    },
  },
];

export function findOption<T extends string>(
  options: ComponentOption<T>[],
  id: T,
): ComponentOption<T> {
  return options.find((item) => item.id === id) ?? options[0];
}

function getCpuScore(cpu: CpuId): number {
  if (cpu === 'r5-7600') return 58;
  if (cpu === 'r7-9700x') return 82;
  return 98;
}

function getGpuScore(gpu: GpuId): number {
  if (gpu === 'igpu') return 22;
  if (gpu === 'rtx-4060') return 64;
  if (gpu === 'rtx-4070-super') return 85;
  return 98;
}

function getRamScore(ram: RamId): number {
  if (ram === '16gb') return 55;
  if (ram === '32gb') return 84;
  return 100;
}

function getGamingLabel(gpu: GpuId): string {
  if (gpu === 'igpu') return 'E-sports / Ligero';
  if (gpu === 'rtx-4060') return '1080p Alto';
  if (gpu === 'rtx-4070-super') return '1440p Ultra';
  return '4K Ultra';
}

export function calculateMetrics(config: BuildConfig): BuildMetrics {
  const finish = findOption(FINISH_OPTIONS, config.finish);
  const cpu = findOption(CPU_OPTIONS, config.cpu);
  const gpu = findOption(GPU_OPTIONS, config.gpu);
  const ram = findOption(RAM_OPTIONS, config.ram);
  const storage = findOption(STORAGE_OPTIONS, config.storage);
  const psu = findOption(PSU_OPTIONS, config.psu);

  const totalPrice =
    BASE_MOTHERBOARD_PRICE +
    finish.price +
    cpu.price +
    gpu.price +
    ram.price +
    storage.price +
    psu.price;

  const totalTdp =
    BASE_SYSTEM_TDP +
    cpu.tdpWatts +
    gpu.tdpWatts +
    ram.tdpWatts +
    storage.tdpWatts;

  const psuCapacity = psu.wattageCapacity ?? 550;
  const loadRatio = totalTdp / psuCapacity;

  let powerStatus: PowerStatus = 'optimal';
  if (loadRatio > 0.85) {
    powerStatus = 'insufficient';
  } else if (loadRatio > 0.68) {
    powerStatus = 'tight';
  }

  const estimatedNoiseDba = totalTdp < 220 ? 24 : totalTdp < 380 ? 28 : 34;

  const cpuScore = getCpuScore(config.cpu);
  const gpuScore = getGpuScore(config.gpu);
  const ramScore = getRamScore(config.ram);

  const officeScore = Math.min(100, Math.round(cpuScore * 0.65 + ramScore * 0.35));
  const gamingScore = Math.min(
    100,
    Math.round(gpuScore * 0.7 + cpuScore * 0.2 + ramScore * 0.1),
  );
  const creativeScore = Math.min(
    100,
    Math.round(gpuScore * 0.45 + cpuScore * 0.35 + ramScore * 0.2),
  );
  const aiMultitaskScore = Math.min(
    100,
    Math.round(gpuScore * 0.45 + ramScore * 0.35 + cpuScore * 0.2),
  );

  const focusScores: FocusScore[] = [
    {
      label: 'Ofimática y programación',
      detail: officeScore >= 85 ? 'Fluidez total' : 'Muy ágil',
      score: officeScore,
    },
    {
      label: 'Gaming',
      detail: getGamingLabel(config.gpu),
      score: gamingScore,
    },
    {
      label: 'Edición y 3D',
      detail:
        creativeScore >= 85
          ? '4K / Renders rápidos'
          : creativeScore >= 60
            ? '1080p–4K fluido'
            : 'Edición básica',
      score: creativeScore,
    },
    {
      label: 'IA y multitarea',
      detail:
        aiMultitaskScore >= 85
          ? 'Modelos 16 GB VRAM'
          : aiMultitaskScore >= 60
            ? 'Multitarea sólida'
            : 'Uso estándar',
      score: aiMultitaskScore,
    },
  ];

  let profileTitle = 'Estudio, ofimática y programación';
  let profileSummary =
    'Ordenador pensado para uso diario silencioso, desarrollo de software, clases y navegación sin necesidad de tarjeta gráfica dedicada.';

  if (config.gpu === 'rtx-4080-super' && config.cpu === 'r9-9950x') {
    profileTitle = 'Workstation profesional, 4K e IA local';
    profileSummary =
      'Equipo de alto rendimiento para renderizado 3D complejo, edición multicámara 4K, virtualización e inferencia de modelos de IA en local.';
  } else if (config.gpu === 'rtx-4080-super') {
    profileTitle = 'Gaming 4K y aceleración gráfica';
    profileSummary =
      'Enfocado a jugar en 4K con trazado de rayos y acelerar proyectos pesados de GPU, vídeo o diseño 3D.';
  } else if (config.gpu === 'rtx-4070-super') {
    profileTitle = 'Gaming 1440p y creación de contenido';
    profileSummary =
      'Configuración todoterreno muy equilibrada para jugar en 1440p a altos FPS, editar vídeo en 4K y trabajar con CAD o Blender.';
  } else if (config.gpu === 'rtx-4060') {
    profileTitle = 'Gaming 1080p y uso creativo versátil';
    profileSummary =
      'Ideal para jugar con fluidez en Full HD, streaming ligero, fotografía y proyectos universitarios de ingeniería o diseño.';
  } else if (config.cpu === 'r9-9950x' || config.ram === '64gb') {
    profileTitle = 'Compilación, servidores locales y datos';
    profileSummary =
      'Enfocado a cargas puras de procesador y memoria (máquinas virtuales, contenedores y compilación) con consumo contenido.';
  }

  let compatibilityNote: string | null = null;
  if (powerStatus === 'insufficient') {
    compatibilityNote = `Consumo elevado (${totalTdp} W) para la fuente de ${psuCapacity} W: sube a una fuente superior para mantener margen de seguridad.`;
  } else if (config.gpu === 'rtx-4080-super' && config.ram === '16gb') {
    compatibilityNote =
      'Con una RTX 4080 Super conviene pasar a 32 GB de RAM para evitar cuellos de botella en juegos exigentes o edición 4K.';
  } else if (config.gpu === 'igpu' && config.psu === '850w') {
    compatibilityNote =
      'Sin tarjeta gráfica dedicada, la fuente de 550 W es más que suficiente y ahorras presupuesto.';
  }

  return {
    totalPrice,
    totalTdp,
    psuCapacity,
    powerStatus,
    estimatedNoiseDba,
    profileTitle,
    profileSummary,
    focusScores,
    compatibilityNote,
  };
}

const EURO_FORMATTER = new Intl.NumberFormat('es-ES', {
  useGrouping: 'always',
  maximumFractionDigits: 0,
});

export function formatEuro(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${EURO_FORMATTER.format(safe)} €`;
}

export function getKitBySlug(slug: string): PrebuiltKit | undefined {
  return PREBUILT_KITS.find((kit) => kit.slug === slug);
}

function getSingleParam(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function isValidOptionId<T extends string>(
  options: ComponentOption<T>[],
  value: string | undefined,
): value is T {
  return Boolean(value && options.some((opt) => opt.id === value));
}

export function parseConfigFromSearchParams(
  params: Record<string, string | string[] | undefined>,
): { config: BuildConfig; sourceLabel: string | null } {
  const kitSlug = getSingleParam(params.kit);
  const matchedKit = kitSlug ? getKitBySlug(kitSlug) : undefined;

  let config: BuildConfig = matchedKit
    ? { ...matchedKit.config }
    : { ...DEFAULT_CONFIG };
  let sourceLabel: string | null = matchedKit
    ? `Base cargada: ${matchedKit.code} (${matchedKit.name})`
    : null;

  const finish = getSingleParam(params.finish);
  const cpu = getSingleParam(params.cpu);
  const gpu = getSingleParam(params.gpu);
  const ram = getSingleParam(params.ram);
  const storage = getSingleParam(params.storage);
  const psu = getSingleParam(params.psu);

  let hasOverride = false;

  if (isValidOptionId(FINISH_OPTIONS, finish)) {
    config = { ...config, finish };
    hasOverride = true;
  }
  if (isValidOptionId(CPU_OPTIONS, cpu)) {
    config = { ...config, cpu };
    hasOverride = true;
  }
  if (isValidOptionId(GPU_OPTIONS, gpu)) {
    config = { ...config, gpu };
    hasOverride = true;
  }
  if (isValidOptionId(RAM_OPTIONS, ram)) {
    config = { ...config, ram };
    hasOverride = true;
  }
  if (isValidOptionId(STORAGE_OPTIONS, storage)) {
    config = { ...config, storage };
    hasOverride = true;
  }
  if (isValidOptionId(PSU_OPTIONS, psu)) {
    config = { ...config, psu };
    hasOverride = true;
  }

  if (hasOverride && !sourceLabel) {
    sourceLabel = 'Configuración precargada desde URL';
  }

  return { config, sourceLabel };
}

export function buildQuoteText(
  title: string,
  config: BuildConfig,
  author?: string,
): string {
  const metrics = calculateMetrics(config);
  const finish = findOption(FINISH_OPTIONS, config.finish);
  const cpu = findOption(CPU_OPTIONS, config.cpu);
  const gpu = findOption(GPU_OPTIONS, config.gpu);
  const ram = findOption(RAM_OPTIONS, config.ram);
  const storage = findOption(STORAGE_OPTIONS, config.storage);
  const psu = findOption(PSU_OPTIONS, config.psu);

  const lines = [
    `CHASSIS // 01 — PRESUPUESTO Y HOJA DE MONTAJE`,
    '==============================================================',
    `Equipo: ${title}`,
    ...(author ? [`Autor / Cliente: ${author}`] : []),
    `Enfoque detectado: ${metrics.profileTitle}`,
    `${metrics.profileSummary}`,
    '',
    'DESGLOSE DE COMPONENTES:',
    `- Placa base B650M:       ${formatEuro(BASE_MOTHERBOARD_PRICE)}`,
    `- Caja / Chasis:          ${finish.name} (${formatEuro(finish.price)})`,
    `- Procesador (CPU):       ${cpu.name} (${formatEuro(cpu.price)})`,
    `- Tarjeta Gráfica (GPU):  ${gpu.name} (${formatEuro(gpu.price)})`,
    `- Memoria RAM:            ${ram.name} (${formatEuro(ram.price)})`,
    `- Almacenamiento SSD:     ${storage.name} (${formatEuro(storage.price)})`,
    `- Fuente Alimentación:    ${psu.name} (${formatEuro(psu.price)})`,
    '',
    `PRECIO TOTAL: ${formatEuro(metrics.totalPrice)}`,
    `CONSUMO ESTIMADO: ${metrics.totalTdp} W / Fuente ${metrics.psuCapacity} W`,
    `RUIDO ESTIMADO: ~${metrics.estimatedNoiseDba} dBA`,
  ];

  if (metrics.compatibilityNote) {
    lines.push(`AVISO COMPATIBILIDAD: ${metrics.compatibilityNote}`);
  }

  return lines.join('\n');
}

export function getComponentCatalog(): ComponentCatalogGroup[] {
  return [
    {
      category: 'finish',
      stepNumber: '01',
      title: 'Caja / Chasis',
      subtitle: 'Aluminio y acero, lateral abierto',
      options: FINISH_OPTIONS,
    },
    {
      category: 'cpu',
      stepNumber: '02',
      title: 'Procesador (CPU)',
      subtitle: 'Socket AM5 + Disipación',
      options: CPU_OPTIONS,
    },
    {
      category: 'gpu',
      stepNumber: '03',
      title: 'Tarjeta Gráfica (GPU)',
      subtitle: 'Integrada o dedicada PCIe',
      options: GPU_OPTIONS,
    },
    {
      category: 'ram',
      stepNumber: '04',
      title: 'Memoria RAM',
      subtitle: '4 ranuras DIMM DDR5',
      options: RAM_OPTIONS,
    },
    {
      category: 'storage',
      stepNumber: '05',
      title: 'Almacenamiento SSD',
      subtitle: 'Ranuras M.2 NVMe',
      options: STORAGE_OPTIONS,
    },
    {
      category: 'psu',
      stepNumber: '06',
      title: 'Fuente de Alimentación',
      subtitle: 'Certificación 80+',
      options: PSU_OPTIONS,
    },
  ];
}

export type EquipoSortOrder = 'recomendado' | 'precio-asc' | 'precio-desc' | 'tdp-asc';

const VALID_CATEGORIES = new Set<KitCategory>([
  'estudio',
  'gaming',
  'creacion',
  'workstation',
]);

export async function fetchEquipos(filters?: {
  categoria?: string;
  orden?: string;
  simularError?: boolean;
}): Promise<EnrichedKit[]> {
  if (filters?.simularError) {
    throw new Error(
      'No se pudo conectar con el inventario del catálogo (error simulado para probar error.tsx).',
    );
  }

  let items: EnrichedKit[] = PREBUILT_KITS.map((kit) => ({
    ...kit,
    metrics: calculateMetrics(kit.config),
  }));

  if (filters?.categoria && VALID_CATEGORIES.has(filters.categoria as KitCategory)) {
    items = items.filter((kit) => kit.category === filters.categoria);
  }

  const orden = filters?.orden;
  if (orden === 'precio-asc') {
    items.sort((a, b) => a.metrics.totalPrice - b.metrics.totalPrice);
  } else if (orden === 'precio-desc') {
    items.sort((a, b) => b.metrics.totalPrice - a.metrics.totalPrice);
  } else if (orden === 'tdp-asc') {
    items.sort((a, b) => a.metrics.totalTdp - b.metrics.totalTdp);
  } else {
    items.sort((a, b) => Number(Boolean(b.recommended)) - Number(Boolean(a.recommended)));
  }

  return items;
}

export async function fetchEquipoBySlug(
  slug: string,
): Promise<EnrichedKit | null> {
  const kit = getKitBySlug(slug);
  if (!kit) return null;
  return {
    ...kit,
    metrics: calculateMetrics(kit.config),
  };
}
