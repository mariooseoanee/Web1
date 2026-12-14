import { NextResponse } from 'next/server';
import { communitySortSchema, createBuildSchema } from '@/lib/schemas';
import {
  createSavedBuild,
  getWorkshopSummary,
  listSavedBuilds,
} from '@/lib/workshopStore';
import type { CommunitySort } from '@/types/chassis';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ordenRaw = searchParams.get('orden') ?? undefined;
  const minEstrellasRaw = searchParams.get('minEstrellas') ?? undefined;
  const q = searchParams.get('q') ?? undefined;

  let sort: CommunitySort = 'mejores';
  if (ordenRaw) {
    const parsedSort = communitySortSchema.safeParse(ordenRaw);
    if (!parsedSort.success) {
      return NextResponse.json(
        {
          error: `Orden inválido: "${ordenRaw}". Valores permitidos: mejores, recientes, precio-asc, precio-desc.`,
        },
        { status: 400 },
      );
    }
    sort = parsedSort.data;
  }

  let minStars: number | undefined;
  if (minEstrellasRaw) {
    const numeric = Number(minEstrellasRaw);
    if (!Number.isFinite(numeric) || numeric < 1 || numeric > 5) {
      return NextResponse.json(
        {
          error: `Filtro minEstrellas inválido: "${minEstrellasRaw}". Debe estar entre 1 y 5.`,
        },
        { status: 400 },
      );
    }
    minStars = numeric;
  }

  const builds = listSavedBuilds({ sort, minStars, q });
  const summary = getWorkshopSummary();

  return NextResponse.json(
    {
      builds,
      total: builds.length,
      summary,
    },
    { status: 200 },
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Cuerpo JSON inválido o malformado.' },
      { status: 400 },
    );
  }

  const parsed = createBuildSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Datos de montaje inválidos.',
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  const created = createSavedBuild(parsed.data);
  return NextResponse.json(created, { status: 201 });
}
