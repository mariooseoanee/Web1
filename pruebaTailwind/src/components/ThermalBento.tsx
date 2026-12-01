export function ThermalBento() {
  return (
    <section
      id="ingenieria"
      className="border-t border-studio-line bg-studio-surface/60 py-14 dark:border-stealth-line dark:bg-stealth-surface/50 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-studio-ink sm:text-3xl dark:text-stealth-ink">
              Claves de montaje a medida
            </h2>
            <p className="mt-1 text-sm text-studio-muted dark:text-stealth-muted">
              Cada configuración valida compatibilidad eléctrica, ventilación y facilidad de ampliación futura.
            </p>
          </div>
          <span className="font-mono text-xs text-studio-muted dark:text-stealth-muted">
            ESTÁNDAR ATX / AM5 / PCIe 4.0
          </span>
        </div>

        {/* Bento Grid asimétrico: 1 col móvil, 2 cols tablet (768px), 12 cols asimétrico desktop (1280px) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* Bloque 1: Flujo de aire silencioso (7 cols) */}
          <article className="animate-snap flex flex-col justify-between rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-signal dark:text-stealth-signal">
                  01 / VENTILACIÓN
                </span>
                <h3 className="mt-1 text-lg font-semibold text-studio-ink dark:text-stealth-ink">
                  Flujo de aire silencioso
                </h3>
              </div>
              <span className="font-mono text-3xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                24 dBA
              </span>
            </div>

            <div className="my-5 rounded-[2px] border border-studio-line bg-studio-bg p-3 dark:border-stealth-line dark:bg-stealth-bg">
              <svg
                viewBox="0 0 360 72"
                className="h-16 w-full"
                role="img"
                aria-label="Curva acústica de 24 dBA frente a torre genérica"
              >
                <line x1="0" y1="56" x2="360" y2="56" stroke="currentColor" className="text-studio-line dark:text-stealth-line" strokeWidth="1" />
                <line x1="0" y1="28" x2="360" y2="28" stroke="currentColor" className="text-studio-line dark:text-stealth-line" strokeDasharray="3 3" strokeWidth="1" />
                <path
                  d="M0 50 Q90 36 180 26 T360 12"
                  fill="none"
                  stroke="currentColor"
                  className="text-studio-muted/45 dark:text-stealth-muted/45"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 54 Q110 50 220 44 T360 35"
                  fill="none"
                  stroke="currentColor"
                  className="text-signal dark:text-stealth-signal"
                  strokeWidth="2.5"
                />
                <circle cx="360" cy="35" r="3.5" className="fill-signal dark:fill-stealth-signal" />
                <text x="6" y="22" className="font-mono text-[9px] fill-studio-muted dark:fill-stealth-muted">
                  TORRE GENÉRICA (38 dBA)
                </text>
                <text x="220" y="51" className="font-mono text-[9px] fill-signal dark:fill-stealth-signal">
                  CURVA SILENCIOSA (24 dBA)
                </text>
              </svg>
            </div>

            <p className="text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
              Entrada frontal directa hacia procesador y gráfica con disipadores por aire calibrados para trabajar en silencio en el escritorio.
            </p>
          </article>

          {/* Bloque 2: Compatibilidad y consumo (5 cols) */}
          <article className="animate-snap flex flex-col justify-between rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-signal dark:text-stealth-signal">
                  02 / COMPATIBILIDAD
                </span>
                <h3 className="mt-1 text-lg font-semibold text-studio-ink dark:text-stealth-ink">
                  Cálculo real de vatios
                </h3>
              </div>
              <span className="font-mono text-3xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                100 %
              </span>
            </div>

            <div className="my-5 flex items-center justify-between gap-4 rounded-[2px] border border-studio-line bg-studio-bg p-3 dark:border-stealth-line dark:bg-stealth-bg">
              <svg
                viewBox="0 0 140 72"
                className="h-16 w-32 shrink-0"
                role="img"
                aria-label="Indicador de margen de potencia en fuente"
              >
                <rect x="12" y="24" width="116" height="22" fill="none" stroke="currentColor" className="text-studio-ink dark:text-stealth-ink" strokeWidth="1.5" />
                <rect x="15" y="27" width="74" height="16" className="fill-led-ok dark:fill-led-ok-dark" />
                <line x1="106" y1="18" x2="106" y2="52" stroke="currentColor" className="text-signal dark:text-stealth-signal" strokeWidth="1.5" />
                <text x="12" y="15" className="font-mono text-[9px] fill-studio-muted dark:fill-stealth-muted">MARGEN SEGURO</text>
              </svg>
              <div className="space-y-1 font-mono text-xs tabular-nums text-studio-muted dark:text-stealth-muted">
                <div>550 W Bronze</div>
                <div>750 W Gold</div>
                <div>850 W Platinum</div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
              Aviso inmediato si la gráfica y la CPU elegidas superan el rango óptimo de la fuente de alimentación seleccionada.
            </p>
          </article>

          {/* Bloque 3: Sin mantenimiento líquido (5 cols) */}
          <article className="animate-snap flex flex-col justify-between rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-signal dark:text-stealth-signal">
                  03 / MANTENIMIENTO
                </span>
                <h3 className="mt-1 text-lg font-semibold text-studio-ink dark:text-stealth-ink">
                  Refrigeración por aire pura
                </h3>
              </div>
              <span className="font-mono text-2xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                0 mL
              </span>
            </div>

            <div className="my-5 rounded-[2px] border border-studio-line bg-studio-bg p-3 dark:border-stealth-line dark:bg-stealth-bg">
              <svg
                viewBox="0 0 260 68"
                className="h-16 w-full"
                role="img"
                aria-label="Diagrama de flujo horizontal de aire sin bombas líquidas"
              >
                {[18, 32, 46].map((y) => (
                  <g key={y}>
                    <line
                      x1="18"
                      y1={y}
                      x2="225"
                      y2={y}
                      stroke="currentColor"
                      className="text-signal dark:text-stealth-signal"
                      strokeWidth="1.5"
                      strokeDasharray="5 3"
                    />
                    <polyline
                      points={`218,${y - 4} 226,${y} 218,${y + 4}`}
                      fill="none"
                      stroke="currentColor"
                      className="text-signal dark:text-stealth-signal"
                      strokeWidth="1.5"
                    />
                  </g>
                ))}
                <text x="18" y="62" className="font-mono text-[9px] fill-studio-muted dark:fill-stealth-muted">
                  ADMISIÓN FRONTAL → TORRE CPU / GPU → EXTRACCIÓN TRASERA
                </text>
              </svg>
            </div>

            <p className="text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
              Sin bombas, tubos ni riesgo de fugas. Solo filtros magnéticos frontales extraíbles para limpiar el polvo en segundos.
            </p>
          </article>

          {/* Bloque 4: Ampliación sencilla (7 cols) */}
          <article className="animate-snap flex flex-col justify-between rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-signal dark:text-stealth-signal">
                  04 / AMPLIACIÓN FUTURA
                </span>
                <h3 className="mt-1 text-lg font-semibold text-studio-ink dark:text-stealth-ink">
                  Piezas estándar intercambiables
                </h3>
              </div>
              <span className="font-mono text-3xl font-semibold tabular-nums text-studio-ink dark:text-stealth-ink">
                4× DIMM
              </span>
            </div>

            <div className="my-5 rounded-[2px] border border-studio-line bg-studio-bg p-3 dark:border-stealth-line dark:bg-stealth-bg">
              <svg
                viewBox="0 0 360 68"
                className="h-16 w-full"
                role="img"
                aria-label="Ranuras disponibles para ampliar RAM, segundo SSD M.2 y GPU"
              >
                <rect x="16" y="14" width="64" height="24" fill="currentColor" className="text-studio-surface dark:text-stealth-surface" stroke="currentColor" strokeWidth="1.2" />
                <rect x="92" y="14" width="64" height="24" fill="currentColor" className="text-studio-surface dark:text-stealth-surface" stroke="currentColor" strokeWidth="1.2" />
                <rect x="168" y="14" width="84" height="24" fill="none" stroke="currentColor" className="text-signal dark:text-stealth-signal" strokeDasharray="3 3" strokeWidth="1.5" />
                <rect x="264" y="14" width="80" height="24" fill="none" stroke="currentColor" className="text-signal dark:text-stealth-signal" strokeDasharray="3 3" strokeWidth="1.5" />
                <text x="26" y="30" className="font-mono text-[9px] fill-studio-ink dark:fill-stealth-ink">CPU AM5</text>
                <text x="104" y="30" className="font-mono text-[9px] fill-studio-ink dark:fill-stealth-ink">DDR5</text>
                <text x="176" y="30" className="font-mono text-[9px] fill-signal dark:fill-stealth-signal">+ M.2 LIBRE</text>
                <text x="272" y="30" className="font-mono text-[9px] fill-signal dark:fill-stealth-signal">+ PCIe x16</text>
                <text x="16" y="56" className="font-mono text-[9px] fill-studio-muted dark:fill-stealth-muted">
                  EMPIEZA CON LO ESENCIAL Y AMPLÍA RAM, SSD O GRÁFICA CUANDO LO NECESITES
                </text>
              </svg>
            </div>

            <p className="text-sm leading-relaxed text-studio-muted dark:text-stealth-muted">
              Puedes empezar con gráficos integrados o 16 GB de RAM y añadir una GPU dedicada, más memoria o un segundo SSD más adelante.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
