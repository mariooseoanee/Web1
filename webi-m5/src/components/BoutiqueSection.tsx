import { useState, type FormEvent } from 'react';
import { BOUTIQUES, TIMEPIECES } from '../data/timepieces';

interface BoutiqueSectionProps {
  selectedTimepieceId: string;
  onSelectTimepiece: (id: string) => void;
}

export function BoutiqueSection({
  selectedTimepieceId,
  onSelectTimepiece,
}: BoutiqueSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [boutique, setBoutique] = useState(BOUTIQUES[2].city);
  const [submitted, setSubmitted] = useState(false);

  const selectedPiece = TIMEPIECES.find((item) => item.id === selectedTimepieceId) ?? TIMEPIECES[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="boutique"
      className="border-t border-hairline bg-surface py-20 text-ink md:py-28 dark:border-obsidian-hairline dark:bg-obsidian-surface dark:text-obsidian-ink"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <h2 className="max-w-[18ch] font-sans text-heading leading-[1.1] font-medium tracking-[-0.025em]">
              Concierte una visita privada
            </h2>
            <p className="max-w-[48ch] text-[1rem] leading-relaxed text-muted dark:text-obsidian-muted">
              Nuestros especialistas prepararán las piezas de 2026 solicitadas en salón privado para
              examinar el cepillado de la caja y la arquitectura del calibre sin prisas.
            </p>

            <div className="mt-2 grid grid-cols-1 border-t border-hairline dark:border-obsidian-hairline">
              {BOUTIQUES.map((location) => (
                <div
                  key={location.city}
                  className="flex flex-col gap-1 border-b border-hairline py-4 tabular-nums dark:border-obsidian-hairline"
                >
                  <h3 className="text-[1rem] font-semibold text-ink dark:text-obsidian-ink">
                    {location.city}
                  </h3>
                  <p className="text-[0.875rem] text-muted dark:text-obsidian-muted">
                    {location.address}
                  </p>
                  <p className="text-[0.875rem] text-muted dark:text-obsidian-muted">
                    {location.hours}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-hairline bg-surface-elevated p-6 sm:p-8 md:p-10 dark:border-obsidian-hairline dark:bg-obsidian-elevated">
              {submitted ? (
                <div className="flex flex-col items-start gap-4">
                  <h3 className="font-sans text-heading leading-[1.1] font-medium tracking-[-0.025em] text-ink dark:text-obsidian-ink">
                    Solicitud registrada
                  </h3>
                  <p className="max-w-[50ch] text-[1rem] leading-relaxed text-muted dark:text-obsidian-muted">
                    Gracias, {fullName}. La boutique de {boutique} ha recibido su interés en{' '}
                    {selectedPiece.name} y confirmará disponibilidad en {email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                    }}
                    className="mt-2 inline-flex items-center justify-center border border-hairline px-7 py-3 text-[0.875rem] font-medium text-ink transition-[border-color,background-color,color] duration-200 hover:border-ink hover:bg-ink hover:text-canvas focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-hairline dark:text-obsidian-ink dark:hover:border-obsidian-ink dark:hover:bg-obsidian-ink dark:hover:text-obsidian dark:focus-visible:ring-obsidian-ink"
                  >
                    Realizar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="client-name"
                      className="text-[0.875rem] font-medium text-ink dark:text-obsidian-ink"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="client-name"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="Sofía Valdivieso"
                      className="w-full border-b border-hairline bg-transparent py-2.5 text-[1rem] text-ink placeholder:text-muted/80 focus:border-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-hairline dark:text-obsidian-ink dark:placeholder:text-obsidian-muted/80 dark:focus:border-obsidian-ink dark:focus-visible:ring-obsidian-ink"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="client-email"
                      className="text-[0.875rem] font-medium text-ink dark:text-obsidian-ink"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="client-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="sofia@ejemplo.com"
                      className="w-full border-b border-hairline bg-transparent py-2.5 text-[1rem] text-ink placeholder:text-muted/80 focus:border-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-hairline dark:text-obsidian-ink dark:placeholder:text-obsidian-muted/80 dark:focus:border-obsidian-ink dark:focus-visible:ring-obsidian-ink"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="boutique-select"
                      className="text-[0.875rem] font-medium text-ink dark:text-obsidian-ink"
                    >
                      Salón preferido
                    </label>
                    <select
                      id="boutique-select"
                      name="boutique"
                      value={boutique}
                      onChange={(event) => setBoutique(event.target.value)}
                      className="w-full border-b border-hairline bg-surface-elevated py-2.5 text-[1rem] text-ink focus:border-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-hairline dark:bg-obsidian-elevated dark:text-obsidian-ink dark:focus:border-obsidian-ink dark:focus-visible:ring-obsidian-ink"
                    >
                      {BOUTIQUES.map((location) => (
                        <option key={location.city} value={location.city}>
                          {location.city}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="timepiece-select"
                      className="text-[0.875rem] font-medium text-ink dark:text-obsidian-ink"
                    >
                      Pieza de interés
                    </label>
                    <select
                      id="timepiece-select"
                      name="timepiece"
                      value={selectedPiece.id}
                      onChange={(event) => onSelectTimepiece(event.target.value)}
                      className="w-full border-b border-hairline bg-surface-elevated py-2.5 text-[1rem] text-ink focus:border-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-hairline dark:bg-obsidian-elevated dark:text-obsidian-ink dark:focus:border-obsidian-ink dark:focus-visible:ring-obsidian-ink"
                    >
                      {TIMEPIECES.map((piece) => (
                        <option key={piece.id} value={piece.id}>
                          {piece.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col items-start gap-4 pt-2 sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center border border-ink bg-ink px-8 py-3.5 text-[0.875rem] font-medium text-canvas transition-[background-color,color,border-color] duration-200 ease-[var(--ease-horology)] hover:bg-transparent hover:text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ink dark:border-obsidian-ink dark:bg-obsidian-ink dark:text-obsidian dark:hover:bg-transparent dark:hover:text-obsidian-ink dark:focus-visible:ring-obsidian-ink"
                    >
                      Confirmar solicitud
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
