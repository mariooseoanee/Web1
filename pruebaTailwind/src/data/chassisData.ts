import type {
  BuildConfig,
  BuildMetrics,
  ComponentOption,
  CpuId,
  FinishId,
  FocusScore,
  GpuId,
  PowerStatus,
  PrebuiltKit,
  PsuId,
  RamId,
  StorageId,
} from '../types';

export const BASE_MOTHERBOARD_PRICE = 140; // Placa base B650M + ventiladores base
export const BASE_SYSTEM_TDP = 40; // Placa base + periféricos internos + ventilación

export const FINISH_OPTIONS: ComponentOption<FinishId>[] = [
  {
    id: 'silver',
    code: 'CAJ-01',
    name: 'Aluminio Natural',
    spec: 'Torre compacta · Lateral cristal/malla',
    price: 110,
    tdpWatts: 0,
    swatchHex: '#D8D6CF',
  },
  {
    id: 'orange',
    code: 'CAJ-02',
    name: 'Naranja Técnico',
    spec: 'Acabado cerámico RAL 2004 · Filtro magnético',
    price: 140,
    tdpWatts: 0,
    swatchHex: '#EA4B17',
  },
  {
    id: 'matte-black',
    code: 'CAJ-03',
    name: 'Negro Mate',
    spec: 'Acero anodizado microgranulado · Flujo alto',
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
    spec: '6 núcleos · 5,1 GHz · Gráficos Radeon iGPU',
    price: 195,
    tdpWatts: 65,
  },
  {
    id: 'r7-9700x',
    code: 'CPU-02',
    name: 'AMD Ryzen 7 9700X',
    spec: '8 núcleos · 5,5 GHz · Disipador torre incluido',
    price: 340,
    tdpWatts: 88,
  },
  {
    id: 'r9-9950x',
    code: 'CPU-03',
    name: 'AMD Ryzen 9 9950X',
    spec: '16 núcleos · 5,7 GHz · Doble torre CPU',
    price: 620,
    tdpWatts: 170,
  },
];

export const GPU_OPTIONS: ComponentOption<GpuId>[] = [
  {
    id: 'igpu',
    code: 'GPU-00',
    name: 'Gráficos integrados (Sin dedicada)',
    spec: 'Salida HDMI/DP · Ideal estudio y oficina',
    price: 0,
    tdpWatts: 0,
  },
  {
    id: 'rtx-4060',
    code: 'GPU-01',
    name: 'RTX 4060 Dual 8 GB',
    spec: '8 GB GDDR6 · 1080p Alto y edición ligera',
    price: 310,
    tdpWatts: 115,
  },
  {
    id: 'rtx-4070-super',
    code: 'GPU-02',
    name: 'RTX 4070 Super 12 GB',
    spec: '12 GB GDDR6X · 1440p Ultra y 3D',
    price: 620,
    tdpWatts: 220,
  },
  {
    id: 'rtx-4080-super',
    code: 'GPU-03',
    name: 'RTX 4080 Super 16 GB',
    spec: '16 GB GDDR6X · 4K, render e IA local',
    price: 1050,
    tdpWatts: 320,
  },
];

export const RAM_OPTIONS: ComponentOption<RamId>[] = [
  {
    id: '16gb',
    code: 'RAM-01',
    name: '16 GB DDR5 (2×8 GB)',
    spec: '5600 MT/s · Uso diario y multitarea',
    price: 65,
    tdpWatts: 8,
  },
  {
    id: '32gb',
    code: 'RAM-02',
    name: '32 GB DDR5 (2×16 GB)',
    spec: '6000 MT/s CL30 · Gaming y creación',
    price: 120,
    tdpWatts: 12,
  },
  {
    id: '64gb',
    code: 'RAM-03',
    name: '64 GB DDR5 (4×16 GB)',
    spec: '6000 MT/s · Edición 4K, VM y datasets',
    price: 250,
    tdpWatts: 18,
  },
];

export const STORAGE_OPTIONS: ComponentOption<StorageId>[] = [
  {
    id: '500gb',
    code: 'SSD-01',
    name: '500 GB NVMe M.2',
    spec: 'PCIe 4.0 · Sistema y programas base',
    price: 45,
    tdpWatts: 4,
  },
  {
    id: '1tb',
    code: 'SSD-02',
    name: '1 TB NVMe M.2 Disipado',
    spec: '7000 MB/s · Juegos y proyectos activos',
    price: 85,
    tdpWatts: 6,
  },
  {
    id: '4tb-dual',
    code: 'SSD-03',
    name: '4 TB Dual NVMe (2×2 TB)',
    spec: 'Doble ranura M.2 · Librerías vídeo e IA',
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
    spec: 'Estándar silencioso · Hasta RTX 4070 Super',
    price: 110,
    tdpWatts: 0,
    wattageCapacity: 750,
  },
  {
    id: '850w',
    code: 'PSU-03',
    name: '850 W 80+ Platinum ATX 3.1',
    spec: 'Conector 12VHPWR directo · Para RTX 4080+',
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
    code: 'PC // CORE',
    name: 'Core',
    role: 'Estudio, ofimática y programación',
    description:
      'Equipo equilibrado, silencioso y eficiente para clases, desarrollo web, navegación intensiva y oficina en casa.',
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
    id: 'studio',
    code: 'PC // STUDIO',
    name: 'Studio',
    role: 'Gaming 1440p y creación de contenido',
    description:
      'Nuestro punto dulce personal: mueve juegos actuales en 1440p Ultra, edición de vídeo 4K y proyectos 3D sin ruido molesto.',
    recommended: true,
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
    code: 'PC // WORKSTATION',
    name: 'Workstation',
    role: 'Render 3D, vídeo 4K e IA local',
    description:
      'Configuración tope de gama con 16 núcleos, 16 GB de VRAM y 64 GB de RAM para entrenar modelos, compilar o jugar en 4K.',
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
      label: 'Edición de vídeo y 3D',
      detail:
        creativeScore >= 85
          ? '4K / Renders rápidos'
          : creativeScore >= 60
            ? '1080p–4K fluido'
            : 'Edición básica',
      score: creativeScore,
    },
    {
      label: 'IA local y multitarea',
      detail:
        aiMultitaskScore >= 85
          ? 'Modelos 16 GB VRAM'
          : aiMultitaskScore >= 60
            ? 'Multitarea sólida'
            : 'Uso estándar',
      score: aiMultitaskScore,
    },
  ];

  // Diagnóstico claro de para qué está enfocado este ordenador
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

export function formatEuro(amount: number): string {
  return `${amount.toLocaleString('es-ES')} €`;
}
