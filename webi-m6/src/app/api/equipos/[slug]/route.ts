import { NextResponse } from 'next/server';
import { fetchEquipoBySlug } from '@/lib/equiposService';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const equipo = await fetchEquipoBySlug(slug);

  if (!equipo) {
    return NextResponse.json(
      { error: `Equipo "${slug}" no encontrado.` },
      { status: 404 },
    );
  }

  return NextResponse.json(equipo, { status: 200 });
}
