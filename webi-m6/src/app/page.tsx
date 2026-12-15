import { ConfiguratorWorkbench } from '@/components/ConfiguratorWorkbench';
import { ThermalBento } from '@/components/ServerComponents';
import { parseConfigFromSearchParams } from '@/lib/chassisData';
import { getSavedBuildById } from '@/lib/workshopStore';

export const dynamic = 'force-dynamic';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const montajeParam = Array.isArray(params.montaje)
    ? params.montaje[0]
    : params.montaje;

  const clonedBuild = montajeParam ? getSavedBuildById(montajeParam) : undefined;
  const parsed = parseConfigFromSearchParams(params);

  const initialConfig = clonedBuild ? { ...clonedBuild.config } : parsed.config;
  const initialSourceLabel = clonedBuild
    ? `Editando montaje de la comunidad: ${clonedBuild.name} (${clonedBuild.id})`
    : parsed.sourceLabel;
  const editingBuild = clonedBuild
    ? {
        id: clonedBuild.id,
        name: clonedBuild.name,
        author: clonedBuild.author,
      }
    : null;

  return (
    <>
      <ConfiguratorWorkbench
        key={`${montajeParam ?? ''}-${JSON.stringify(initialConfig)}`}
        initialConfig={initialConfig}
        initialSourceLabel={initialSourceLabel}
        editingBuild={editingBuild}
      />

      <ThermalBento />
    </>
  );
}
