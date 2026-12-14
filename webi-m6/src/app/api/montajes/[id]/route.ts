import { NextResponse } from 'next/server';
import { patchBuildSchema } from '@/lib/schemas';
import {
  deleteSavedBuild,
  getSavedBuildById,
  rateSavedBuild,
  updateSavedBuild,
} from '@/lib/workshopStore';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const build = getSavedBuildById(id);

  if (!build) {
    return NextResponse.json(
      { error: `Montaje "${id}" no encontrado.` },
      { status: 404 },
    );
  }

  return NextResponse.json(build, { status: 200 });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Cuerpo JSON inválido o malformado.' },
      { status: 400 },
    );
  }

  const parsed = patchBuildSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Datos de actualización inválidos.',
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  let updated = getSavedBuildById(id) ?? null;
  if (!updated) {
    return NextResponse.json(
      { error: `Montaje "${id}" no encontrado.` },
      { status: 404 },
    );
  }

  if (parsed.data.name !== undefined || parsed.data.config !== undefined) {
    updated = updateSavedBuild(id, {
      name: parsed.data.name,
      config: parsed.data.config,
    });
  }

  if (updated && parsed.data.addStars !== undefined) {
    updated = rateSavedBuild(id, parsed.data.addStars);
  }

  if (!updated) {
    return NextResponse.json(
      { error: `No se pudo actualizar el montaje "${id}".` },
      { status: 404 },
    );
  }

  return NextResponse.json(updated, { status: 200 });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const deleted = deleteSavedBuild(id);

  if (!deleted) {
    return NextResponse.json(
      { error: `Montaje "${id}" no encontrado.` },
      { status: 404 },
    );
  }

  return NextResponse.json({ deleted: true, id }, { status: 200 });
}
