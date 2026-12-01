import { useState } from 'react';
import { CALIBRE_DETAILS } from '../data/timepieces';

export function CalibreSection() {
  const [activeId, setActiveId] = useState(CALIBRE_DETAILS[0].id);
  const activeItem = CALIBRE_DETAILS.find((item) => item.id === activeId) ?? CALIBRE_DETAILS[0];

  return (
    <section
      id="calibres"
      className="bg-atelier py-20 text-obsidian-ink md:py-28 dark:bg-obsidian-surface"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <h2 className="max-w-[20ch] font-serif text-[var(--text-heading)] leading-[1.05] font-medium tracking-[-0.025em] text-white">
          Precisión visible en cada puente
        </h2>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="max-w-[52ch] text-[1rem] leading-relaxed text-obsidian-muted">
              Un movimiento de Audemars Piguet reúne geometría mecánica y trabajo manual paciente.
              Cada puente y cada tornillo reflejan la luz sin artificios.
            </p>

            <div
              role="tablist"
              aria-label="Detalles de oficio relojero"
              className="flex flex-col border-t border-white/15"
            >
              {CALIBRE_DETAILS.map((detail) => {
                const isSelected = detail.id === activeItem.id;
                return (
                  <button
                    key={detail.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(detail.id)}
                    className={`flex flex-col items-start gap-2 border-b border-white/15 py-5 text-left transition-[color,border-color,opacity] duration-200 ease-[var(--ease-horology)] ${
                      isSelected ? 'text-white' : 'text-obsidian-muted hover:text-white/90'
                    }`}
                  >
                    <span className="flex w-full items-center justify-between text-[1rem] font-medium">
                      <span>{detail.title}</span>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full transition-[background-color,transform] duration-200 ${
                          isSelected ? 'scale-100 bg-accent-dark' : 'scale-75 bg-white/25'
                        }`}
                      />
                    </span>
                    {isSelected && (
                      <span className="text-[1rem] leading-relaxed text-obsidian-muted">
                        {detail.summary}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <div className="aspect-[16/9] w-full overflow-hidden border border-white/15 bg-obsidian">
              <img
                src="/images/calibre-macro.jpg"
                alt="Fondo visto de un movimiento mecánico suizo con puentes rodiados, rubíes y masa oscilante de oro rosa"
                className="h-full w-full object-cover"
              />
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-white/15 pt-6 tabular-nums sm:grid-cols-4">
              {activeItem.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-1">
                  <dt className="text-[0.875rem] text-obsidian-muted">{metric.label}</dt>
                  <dd className="text-[1rem] font-medium text-white">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
