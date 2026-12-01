import { MANUFACTURE_PILLARS } from '../data/timepieces';

export function ManufactureSection() {
  return (
    <section
      id="manufactura"
      className="bg-canvas py-20 text-ink md:py-28 dark:bg-obsidian dark:text-obsidian-ink"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <h2 className="max-w-[20ch] font-serif text-[var(--text-heading)] leading-[1.05] font-medium tracking-[-0.025em]">
          Artesanía suiza desde el valle
        </h2>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 md:mt-14 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden border border-hairline bg-surface md:aspect-[4/5] dark:border-obsidian-hairline dark:bg-obsidian-surface">
              <img
                src="/images/atelier-brassus.jpg"
                alt="Banco de trabajo de relojero suizo en roble claro frente a los bosques del valle de Joux"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-8 md:col-span-7">
            <p className="max-w-[58ch] text-[1rem] leading-relaxed text-muted dark:text-obsidian-muted">
              A mil metros de altitud, los largos inviernos del Jura enseñaron a los relojeros de
              Le Brassus a concentrarse en lo diminuto. Esa disciplina sigue guiando cada banco de
              montaje.
            </p>

            <div className="flex flex-col border-b border-hairline dark:border-obsidian-hairline">
              {MANUFACTURE_PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  className="flex flex-col gap-2 border-t border-hairline py-6 dark:border-obsidian-hairline"
                >
                  <h3 className="text-[1rem] font-semibold text-ink dark:text-obsidian-ink">
                    {pillar.title}
                  </h3>
                  <p className="max-w-[58ch] text-[1rem] leading-relaxed text-muted dark:text-obsidian-muted">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
