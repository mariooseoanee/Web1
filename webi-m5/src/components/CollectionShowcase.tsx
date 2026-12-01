import { TIMEPIECES } from '../data/timepieces';

interface CollectionShowcaseProps {
  selectedId: string;
  onSelectTimepiece: (id: string) => void;
  onRequestAppointment: (id: string) => void;
}

export function CollectionShowcase({
  selectedId,
  onSelectTimepiece,
  onRequestAppointment,
}: CollectionShowcaseProps) {
  const activePiece = TIMEPIECES.find((piece) => piece.id === selectedId) ?? TIMEPIECES[0];

  return (
    <section
      id="coleccion"
      className="border-t border-hairline bg-canvas py-20 text-ink md:py-28 dark:border-obsidian-hairline dark:bg-obsidian dark:text-obsidian-ink"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row dark:border-obsidian-hairline">
          <p className="text-[0.875rem] text-muted dark:text-obsidian-muted">
            Seleccione cualquiera de las seis novedades para examinar el detalle de su esfera y
            especificaciones.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="aspect-[955/750] w-full overflow-hidden border border-hairline bg-surface dark:border-obsidian-hairline dark:bg-obsidian-surface">
              <img
                key={activePiece.id}
                src={activePiece.detailImage}
                alt={activePiece.detailAlt}
                className="motion-safe:animate-carrusel-texto h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-col gap-2">
              <h3 className="font-watch text-heading leading-[1.1] font-medium tracking-[-0.015em] text-ink lining-nums dark:text-obsidian-ink">
                {activePiece.name}
              </h3>
              <p className="text-[0.875rem] text-muted tabular-nums dark:text-obsidian-muted">
                {activePiece.reference}
              </p>
            </div>

            <p className="max-w-[60ch] text-[1rem] leading-relaxed text-muted dark:text-obsidian-muted">
              {activePiece.description}
            </p>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-6 tabular-nums sm:grid-cols-3 dark:border-obsidian-hairline">
              {activePiece.specs.map((spec) => (
                <div key={spec.label} className="flex flex-col gap-1">
                  <dt className="text-[0.875rem] text-muted dark:text-obsidian-muted">
                    {spec.label}
                  </dt>
                  <dd className="text-[1rem] font-medium text-ink dark:text-obsidian-ink">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onRequestAppointment(activePiece.id)}
                className="inline-flex items-center justify-center border border-ink px-8 py-3.5 text-[0.875rem] font-medium text-ink transition-[background-color,color,border-color] duration-200 ease-[var(--ease-horology)] hover:bg-ink hover:text-canvas focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-ink/60 dark:text-obsidian-ink dark:hover:border-obsidian-ink dark:hover:bg-obsidian-ink dark:hover:text-obsidian dark:focus-visible:ring-obsidian-ink"
              >
                Concertar cita privada
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3 dark:border-obsidian-hairline dark:bg-obsidian-hairline">
          {TIMEPIECES.map((piece) => {
            const isSelected = piece.id === activePiece.id;
            return (
              <button
                key={piece.id}
                type="button"
                onClick={() => onSelectTimepiece(piece.id)}
                className={`group flex flex-col justify-between gap-6 p-7 text-left transition-[background-color] duration-200 ease-[var(--ease-horology)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink dark:focus-visible:ring-obsidian-ink ${isSelected
                  ? 'bg-surface dark:bg-obsidian-elevated'
                  : 'bg-canvas hover:bg-surface/70 dark:bg-obsidian dark:hover:bg-obsidian-surface'
                  }`}
              >
                <div className="flex h-48 w-full items-center justify-center">
                  <img
                    src={piece.image}
                    alt={piece.alt}
                    className="h-44 w-auto object-contain transition-[transform] duration-300 ease-[var(--ease-horology)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col gap-1 border-t border-hairline pt-4 dark:border-obsidian-hairline">
                  <span className="font-watch text-[1rem] font-medium text-ink lining-nums dark:text-obsidian-ink">
                    {piece.name}
                  </span>
                  <span className="text-[0.875rem] text-muted tabular-nums dark:text-obsidian-muted">
                    {piece.reference}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
