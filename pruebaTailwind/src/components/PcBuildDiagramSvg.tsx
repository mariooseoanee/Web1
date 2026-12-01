import { useState } from 'react';
import type { BuildConfig, ComponentCategory, PowerStatus } from '../types';

interface PcBuildDiagramSvgProps {
  config: BuildConfig;
  powerStatus: PowerStatus;
  activeCategory: ComponentCategory | null;
  onSelectCategory?: (category: ComponentCategory) => void;
  compact?: boolean;
}

const FINISH_PALETTE = {
  silver: {
    frameOuter: '#DCD9D0',
    frameInner: '#C6C2B8',
    frontPanel: '#ECEAE3',
    stroke: '#3A3936',
    accent: '#EA4B17',
    label: 'ALUMINIO',
  },
  orange: {
    frameOuter: '#EA4B17',
    frameInner: '#C83B0E',
    frontPanel: '#F16838',
    stroke: '#2C140B',
    accent: '#141413',
    label: 'NARANJA',
  },
  'matte-black': {
    frameOuter: '#25282E',
    frameInner: '#181A1F',
    frontPanel: '#2F333B',
    stroke: '#646873',
    accent: '#FF5A1F',
    label: 'NEGRO MATE',
  },
} as const;

export function PcBuildDiagramSvg({
  config,
  powerStatus,
  activeCategory,
  onSelectCategory,
  compact = false,
}: PcBuildDiagramSvgProps) {
  const [showLabels, setShowLabels] = useState(true);
  const palette = FINISH_PALETTE[config.finish];

  const isHighlighted = (cat: ComponentCategory) => activeCategory === cat;

  const psuLabel =
    config.psu === '550w'
      ? '550W BRONZE'
      : config.psu === '750w'
        ? '750W GOLD'
        : '850W PLAT.';

  const psuLedColor =
    powerStatus === 'optimal'
      ? '#16A34A'
      : powerStatus === 'tight'
        ? '#F59E0B'
        : '#DC2626';

  const ramStickCount = config.ram === '64gb' ? 4 : 2;
  const ramHeatsinkTall = config.ram !== '16gb';

  const gpuSpecs =
    config.gpu === 'igpu'
      ? null
      : config.gpu === 'rtx-4060'
        ? { width: 170, fans: 2, label: 'RTX 4060', body: '#40444D' }
        : config.gpu === 'rtx-4070-super'
          ? { width: 210, fans: 2, label: 'RTX 4070 S', body: '#2D3138' }
          : { width: 248, fans: 3, label: 'RTX 4080 S', body: '#1E2025' };

  const cpuTitle =
    config.cpu === 'r5-7600'
      ? 'RYZEN 5 7600'
      : config.cpu === 'r7-9700x'
        ? 'RYZEN 7 9700X'
        : 'RYZEN 9 9950X';

  const ssdLabel =
    config.storage === '500gb'
      ? '500 GB M.2'
      : config.storage === '1tb'
        ? '1 TB NVMe'
        : '4 TB DUAL';

  const viewBoxStr = showLabels && !compact ? '0 0 600 400' : '16 12 456 376';

  return (
    <div className="relative w-full">
      {/* Cabecera del visor */}
      <div className="flex items-center justify-between border-b border-studio-line px-3 py-2 dark:border-stealth-line">
        <span className="font-mono text-[11px] text-studio-muted dark:text-stealth-muted">
          VISTA INTERIOR // PIEZAS EN VIVO
        </span>
        <div
          role="group"
          aria-label="Mostrar u ocultar etiquetas técnicas"
          className="inline-flex rounded-[2px] border border-studio-line bg-studio-surface p-0.5 dark:border-stealth-line dark:bg-stealth-surface"
        >
          <button
            type="button"
            onClick={() => setShowLabels(true)}
            className={`px-2 py-0.5 font-mono text-[11px] transition-colors cursor-pointer ${
              showLabels
                ? 'bg-studio-panel text-studio-ink dark:bg-stealth-panel dark:text-stealth-ink font-medium'
                : 'text-studio-muted hover:text-studio-ink dark:text-stealth-muted dark:hover:text-stealth-ink'
            }`}
          >
            Etiquetas
          </button>
          <button
            type="button"
            onClick={() => setShowLabels(false)}
            className={`px-2 py-0.5 font-mono text-[11px] transition-colors cursor-pointer ${
              !showLabels
                ? 'bg-studio-panel text-studio-ink dark:bg-stealth-panel dark:text-stealth-ink font-medium'
                : 'text-studio-muted hover:text-studio-ink dark:text-stealth-muted dark:hover:text-stealth-ink'
            }`}
          >
            Limpia
          </button>
        </div>
      </div>

      {/* Lienzo SVG: Vista lateral abierta de PC */}
      <div
        className={`blueprint-grid relative flex items-center justify-center overflow-hidden ${
          compact ? 'h-44 sm:h-52' : 'h-72 sm:h-88 lg:h-[380px]'
        }`}
      >
        <svg
          viewBox={viewBoxStr}
          className="h-full w-full max-w-[580px] select-none"
          role="img"
          aria-label={`Diagrama interior del ordenador: caja ${config.finish}, procesador ${config.cpu}, gráfica ${config.gpu}, memoria ${config.ram}, disco ${config.storage} y fuente ${config.psu}`}
        >
          {/* 1. CAJA / CHASIS EXTERIOR */}
          <g
            key={config.finish}
            className="animate-snap cursor-pointer"
            onClick={() => onSelectCategory?.('finish')}
          >
            {/* Patas antideslizantes */}
            <rect x="48" y="362" width="38" height="10" rx="1" fill="#1E2024" />
            <rect x="400" y="362" width="38" height="10" rx="1" fill="#1E2024" />

            {/* Carcasa exterior */}
            <rect
              x="36"
              y="32"
              width="418"
              height="332"
              rx="3"
              fill={palette.frameOuter}
              stroke={isHighlighted('finish') ? '#EA4B17' : palette.stroke}
              strokeWidth={isHighlighted('finish') ? '3' : '2'}
            />

            {/* Cavidad interior abierta */}
            <rect
              x="52"
              y="48"
              width="360"
              height="300"
              rx="2"
              fill="#17191D"
              stroke={palette.stroke}
              strokeWidth="1.5"
            />

            {/* Panel frontal derecho (botón, USB-C, rejilla) */}
            <rect
              x="418"
              y="32"
              width="36"
              height="332"
              rx="2"
              fill={palette.frontPanel}
              stroke={palette.stroke}
              strokeWidth="1.5"
            />
            <circle cx="436" cy="64" r="6" fill={palette.accent} stroke={palette.stroke} strokeWidth="1" />
            <rect x="431" y="82" width="10" height="4" rx="1" fill={palette.stroke} />
            {Array.from({ length: 14 }).map((_, idx) => (
              <line
                key={idx}
                x1="426"
                y1={115 + idx * 15}
                x2="446"
                y2={115 + idx * 15}
                stroke={palette.stroke}
                strokeOpacity="0.45"
                strokeWidth="2.2"
              />
            ))}

            {/* Separador de cámara inferior (PSU shroud) */}
            <line
              x1="52"
              y1="276"
              x2="412"
              y2="276"
              stroke={palette.frameInner}
              strokeWidth="3"
            />
          </g>

          {/* Ventiladores frontales de chasis */}
          <g opacity="0.65">
            <rect x="392" y="70" width="14" height="84" rx="1" fill="#2A2D34" stroke="#4D525E" strokeWidth="1" />
            <rect x="392" y="166" width="14" height="84" rx="1" fill="#2A2D34" stroke="#4D525E" strokeWidth="1" />
          </g>

          {/* PLACA BASE */}
          <g>
            <rect
              x="72"
              y="62"
              width="256"
              height="202"
              rx="2"
              fill="#222629"
              stroke="#454B52"
              strokeWidth="1.5"
            />
            <rect x="72" y="72" width="22" height="96" fill="#32373E" stroke="#5A616B" strokeWidth="1" />
            <rect x="106" y="68" width="64" height="14" fill="#32373E" stroke="#5A616B" strokeWidth="1" />
            <path
              d="M104 165 H204 M104 175 H189 M259 168 V200"
              stroke="#3D4A43"
              strokeWidth="1.2"
              fill="none"
            />
            <rect x="260" y="216" width="44" height="36" rx="1" fill="#2E3238" stroke="#5A616B" strokeWidth="1" />
          </g>

          {/* 2. PROCESADOR + DISIPADOR CPU */}
          <g
            key={config.cpu}
            className="animate-snap cursor-pointer"
            onClick={() => onSelectCategory?.('cpu')}
          >
            <rect
              x="118"
              y="96"
              width="76"
              height="74"
              rx="2"
              fill="#2E3238"
              stroke={isHighlighted('cpu') ? '#EA4B17' : '#6A717D'}
              strokeWidth={isHighlighted('cpu') ? '2.5' : '1.2'}
            />

            {config.cpu === 'r5-7600' && (
              <g>
                <circle cx="156" cy="133" r="28" fill="#B8B5AC" stroke="#36383D" strokeWidth="1.5" />
                <circle cx="156" cy="133" r="19" fill="#1C1E22" stroke="#5C6069" strokeWidth="1" />
                <circle cx="156" cy="133" r="6" fill={palette.accent} />
              </g>
            )}

            {config.cpu === 'r7-9700x' && (
              <g>
                <rect x="124" y="99" width="64" height="68" rx="1" fill="#D2CFC7" stroke="#2D2F34" strokeWidth="1.5" />
                {Array.from({ length: 7 }).map((_, idx) => (
                  <line
                    key={idx}
                    x1="128"
                    y1={108 + idx * 8.5}
                    x2="184"
                    y2={108 + idx * 8.5}
                    stroke="#5B5E66"
                    strokeWidth="1.2"
                  />
                ))}
                <rect x="188" y="103" width="11" height="60" rx="1" fill="#181A1F" stroke="#5A5F69" strokeWidth="1" />
                <circle cx="136" cy="108" r="2.5" fill="#C97C4B" />
                <circle cx="176" cy="108" r="2.5" fill="#C97C4B" />
              </g>
            )}

            {config.cpu === 'r9-9950x' && (
              <g>
                <rect x="112" y="95" width="38" height="76" rx="1" fill="#2A2D33" stroke="#7A808C" strokeWidth="1.4" />
                <rect x="162" y="95" width="38" height="76" rx="1" fill="#2A2D33" stroke="#7A808C" strokeWidth="1.4" />
                <rect x="150" y="98" width="12" height="70" fill="#141519" stroke={palette.accent} strokeWidth="1" />
                <rect x="200" y="98" width="10" height="70" fill="#141519" stroke="#646873" strokeWidth="1" />
                <circle cx="122" cy="103" r="2.5" fill="#D9824C" />
                <circle cx="138" cy="103" r="2.5" fill="#D9824C" />
                <circle cx="172" cy="103" r="2.5" fill="#D9824C" />
                <circle cx="188" cy="103" r="2.5" fill="#D9824C" />
              </g>
            )}
          </g>

          {/* 3. MEMORIA RAM (4 ranuras DIMM) */}
          <g
            key={config.ram}
            className="animate-snap cursor-pointer"
            onClick={() => onSelectCategory?.('ram')}
          >
            <rect
              x="222"
              y="90"
              width="52"
              height="82"
              rx="1"
              fill="#191C20"
              stroke={isHighlighted('ram') ? '#EA4B17' : '#3E434C'}
              strokeWidth={isHighlighted('ram') ? '2' : '1'}
            />
            {[0, 1, 2, 3].map((slotIdx) => {
              const occupied =
                ramStickCount === 4 || slotIdx === 1 || slotIdx === 3;
              const x = 228 + slotIdx * 11;
              return (
                <g key={slotIdx}>
                  <rect x={x} y="94" width="7" height="74" fill="#111316" stroke="#363B43" strokeWidth="0.8" />
                  {occupied && (
                    <g>
                      <rect
                        x={x - 0.5}
                        y={ramHeatsinkTall ? 92 : 96}
                        width="8"
                        height={ramHeatsinkTall ? 78 : 70}
                        rx="0.5"
                        fill={ramHeatsinkTall ? '#D8D6CF' : '#8A8E96'}
                        stroke="#1E2024"
                        strokeWidth="0.8"
                      />
                      <rect
                        x={x}
                        y={ramHeatsinkTall ? 93 : 97}
                        width="7"
                        height="6"
                        fill={palette.accent}
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          {/* 4. ALMACENAMIENTO SSD NVMe M.2 */}
          <g
            key={config.storage}
            className="animate-snap cursor-pointer"
            onClick={() => onSelectCategory?.('storage')}
          >
            <rect
              x="118"
              y="182"
              width="98"
              height="16"
              rx="1"
              fill={config.storage === '500gb' ? '#20382C' : '#3B4049'}
              stroke={isHighlighted('storage') ? '#EA4B17' : '#8B919E'}
              strokeWidth={isHighlighted('storage') ? '2' : '1.2'}
            />
            <rect x="206" y="185" width="7" height="10" fill={palette.accent} />
            {config.storage === '4tb-dual' && (
              <g>
                <rect
                  x="118"
                  y="246"
                  width="98"
                  height="15"
                  rx="1"
                  fill="#3B4049"
                  stroke={isHighlighted('storage') ? '#EA4B17' : '#8B919E'}
                  strokeWidth={isHighlighted('storage') ? '2' : '1.2'}
                />
                <rect x="206" y="249" width="7" height="9" fill={palette.accent} />
              </g>
            )}
          </g>

          {/* 5. TARJETA GRÁFICA (GPU en ranura PCIe x16) */}
          <g
            key={config.gpu}
            className="animate-snap cursor-pointer"
            onClick={() => onSelectCategory?.('gpu')}
          >
            <rect x="100" y="204" width="128" height="6" fill="#707782" stroke="#141413" strokeWidth="0.8" />

            {gpuSpecs ? (
              <g>
                <rect
                  x="80"
                  y="210"
                  width={gpuSpecs.width}
                  height="38"
                  rx="2"
                  fill={gpuSpecs.body}
                  stroke={isHighlighted('gpu') ? '#EA4B17' : '#8D939E'}
                  strokeWidth={isHighlighted('gpu') ? '2.5' : '1.5'}
                />
                <rect
                  x="80"
                  y="209"
                  width={gpuSpecs.width}
                  height="7"
                  fill="#B4B2AA"
                />
                {Array.from({ length: gpuSpecs.fans }).map((_, idx) => {
                  const spacing = gpuSpecs.width / (gpuSpecs.fans + 1);
                  const cx = 80 + spacing * (idx + 1);
                  return (
                    <g key={idx}>
                      <circle cx={cx} cy="231" r="12" fill="#141519" stroke="#5A606A" strokeWidth="1" />
                      <circle cx={cx} cy="231" r="4" fill={palette.accent} />
                    </g>
                  );
                })}
                <rect
                  x={80 + gpuSpecs.width - 28}
                  y="216"
                  width="14"
                  height="8"
                  fill={palette.accent}
                />
                <path
                  d={`M ${80 + gpuSpecs.width - 21} 224 C ${80 + gpuSpecs.width - 21} 262, 194 264, 174 294`}
                  fill="none"
                  stroke={palette.accent}
                  strokeWidth="2.5"
                  strokeDasharray="4 2"
                />
              </g>
            ) : (
              <g>
                <rect
                  x="100"
                  y="214"
                  width="156"
                  height="24"
                  rx="1"
                  fill="none"
                  stroke={isHighlighted('gpu') ? '#EA4B17' : '#585E68'}
                  strokeDasharray="4 3"
                  strokeWidth="1.2"
                />
                <text x="110" y="230" className="font-mono text-[10px] fill-stealth-muted">
                  PCIe LIBRE (iGPU)
                </text>
              </g>
            )}
          </g>

          {/* 6. FUENTE DE ALIMENTACIÓN (PSU) */}
          <g
            key={config.psu}
            className="animate-snap cursor-pointer"
            onClick={() => onSelectCategory?.('psu')}
          >
            <path
              d="M 190 306 C 239 306, 300 292, 300 168 L 288 168"
              fill="none"
              stroke="#5D626B"
              strokeWidth="4"
            />
            <path d="M 154 290 L 154 264" fill="none" stroke="#5D626B" strokeWidth="3" />

            <rect
              x="60"
              y="286"
              width="136"
              height="56"
              rx="2"
              fill="#23262C"
              stroke={
                powerStatus === 'insufficient'
                  ? '#DC2626'
                  : isHighlighted('psu')
                    ? '#EA4B17'
                    : '#7A808C'
              }
              strokeWidth={isHighlighted('psu') || powerStatus === 'insufficient' ? '2.5' : '1.5'}
            />
            <rect x="52" y="302" width="8" height="22" fill="#111316" stroke="#5A606A" strokeWidth="1" />
            <rect x="54" y="308" width="4" height="8" fill={palette.accent} />

            <rect x="72" y="294" width="112" height="40" rx="1" fill="#17191D" stroke="#3D424B" strokeWidth="1" />
            <circle cx="86" cy="314" r="4" fill={psuLedColor} />
            <text x="97" y="311" className="font-mono text-[10px] font-semibold fill-stealth-ink">
              {psuLabel}
            </text>
            <text x="97" y="324" className="font-mono text-[9px] fill-stealth-muted">
              FUENTE ATX
            </text>
          </g>

          {/* COLUMNA DERECHA DE COTAS Y ETIQUETAS CLICABLES (sin solapes) */}
          {showLabels && !compact && (
            <g className="font-mono text-[10px]">
              {/* 01 Caja */}
              <g className="cursor-pointer" onClick={() => onSelectCategory?.('finish')}>
                <line x1="454" y1="54" x2="472" y2="54" stroke="#EA4B17" strokeWidth="1.2" />
                <rect
                  x="472"
                  y="40"
                  width="116"
                  height="28"
                  rx="1"
                  fill={isHighlighted('finish') ? '#EA4B17' : '#141413'}
                  fillOpacity="0.92"
                />
                <text x="479" y="52" fill="#A0A3AB" fontSize="8">
                  01 · CAJA
                </text>
                <text x="479" y="63" fill="#F4F3EF" fontWeight="600">
                  {palette.label}
                </text>
              </g>

              {/* 02 CPU */}
              <g className="cursor-pointer" onClick={() => onSelectCategory?.('cpu')}>
                <path d="M 156 96 V 42 H 432 L 472 104" fill="none" stroke="#EA4B17" strokeWidth="1" strokeOpacity="0.85" />
                <rect
                  x="472"
                  y="90"
                  width="116"
                  height="28"
                  rx="1"
                  fill={isHighlighted('cpu') ? '#EA4B17' : '#141413'}
                  fillOpacity="0.92"
                />
                <text x="479" y="102" fill="#A0A3AB" fontSize="8">
                  02 · PROCESADOR
                </text>
                <text x="479" y="113" fill="#F4F3EF" fontWeight="600">
                  {cpuTitle}
                </text>
              </g>

              {/* 03 RAM */}
              <g className="cursor-pointer" onClick={() => onSelectCategory?.('ram')}>
                <path d="M 274 134 H 434 L 472 154" fill="none" stroke="#9EA3AE" strokeWidth="1" />
                <rect
                  x="472"
                  y="140"
                  width="116"
                  height="28"
                  rx="1"
                  fill={isHighlighted('ram') ? '#EA4B17' : '#141413'}
                  fillOpacity="0.92"
                />
                <text x="479" y="152" fill="#A0A3AB" fontSize="8">
                  03 · MEMORIA RAM
                </text>
                <text x="479" y="163" fill="#F4F3EF" fontWeight="600">
                  {config.ram.toUpperCase()} DDR5
                </text>
              </g>

              {/* 04 SSD */}
              <g className="cursor-pointer" onClick={() => onSelectCategory?.('storage')}>
                <path d="M 216 190 H 434 L 472 204" fill="none" stroke="#9EA3AE" strokeWidth="1" />
                <rect
                  x="472"
                  y="190"
                  width="116"
                  height="28"
                  rx="1"
                  fill={isHighlighted('storage') ? '#EA4B17' : '#141413'}
                  fillOpacity="0.92"
                />
                <text x="479" y="202" fill="#A0A3AB" fontSize="8">
                  04 · ALMACENAMIENTO
                </text>
                <text x="479" y="213" fill="#F4F3EF" fontWeight="600">
                  {ssdLabel}
                </text>
              </g>

              {/* 05 GPU */}
              <g className="cursor-pointer" onClick={() => onSelectCategory?.('gpu')}>
                <path
                  d={`M ${gpuSpecs ? 80 + gpuSpecs.width : 256} 229 H 436 L 472 254`}
                  fill="none"
                  stroke="#EA4B17"
                  strokeWidth="1.1"
                />
                <rect
                  x="472"
                  y="240"
                  width="116"
                  height="28"
                  rx="1"
                  fill={isHighlighted('gpu') ? '#EA4B17' : '#141413'}
                  fillOpacity="0.92"
                />
                <text x="479" y="252" fill="#A0A3AB" fontSize="8">
                  05 · GRÁFICA
                </text>
                <text x="479" y="263" fill="#F4F3EF" fontWeight="600">
                  {gpuSpecs ? gpuSpecs.label : 'SIN DEDICADA'}
                </text>
              </g>

              {/* 06 PSU */}
              <g className="cursor-pointer" onClick={() => onSelectCategory?.('psu')}>
                <line x1="196" y1="316" x2="472" y2="316" stroke="#9EA3AE" strokeWidth="1" />
                <rect
                  x="472"
                  y="302"
                  width="116"
                  height="28"
                  rx="1"
                  fill={isHighlighted('psu') ? '#EA4B17' : '#141413'}
                  fillOpacity="0.92"
                />
                <text x="479" y="314" fill="#A0A3AB" fontSize="8">
                  06 · FUENTE
                </text>
                <text x="479" y="325" fill="#F4F3EF" fontWeight="600">
                  {psuLabel}
                </text>
              </g>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
