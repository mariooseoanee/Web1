import Link from 'next/link';
import { formatEuro } from '@/lib/chassisData';
import { fetchWorkshopTelemetry } from '@/lib/equiposService';

export async function WorkshopTelemetry() {
  const telemetry = await fetchWorkshopTelemetry();

  return (
    <aside
      aria-label="Resumen de la comunidad"
      className="flex flex-col gap-3 rounded-[2px] border border-studio-line bg-studio-panel px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-stealth-line dark:bg-stealth-panel"
    >
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
        <span className="font-semibold text-studio-ink dark:text-stealth-ink">
          Comunidad
        </span>
        <span className="text-studio-muted dark:text-stealth-muted">
          {telemetry.summary.total} montajes, {telemetry.summary.totalVotes} votos — Media {formatEuro(telemetry.summary.avgPrice)}
        </span>
      </div>

      <Link
        href="/montajes"
        className="font-mono text-xs font-semibold text-signal hover:underline dark:text-stealth-signal"
      >
        Ver todos los montajes en la comunidad
      </Link>
    </aside>
  );
}
