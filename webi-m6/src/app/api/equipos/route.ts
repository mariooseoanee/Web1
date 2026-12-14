import { NextResponse } from 'next/server';
import { fetchEquipos } from '@/lib/equiposService';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoria = searchParams.get('categoria') ?? undefined;
  const orden = searchParams.get('orden') ?? undefined;

  const equipos = await fetchEquipos({ categoria, orden });
  return NextResponse.json(
    {
      equipos,
      total: equipos.length,
    },
    { status: 200 },
  );
}
