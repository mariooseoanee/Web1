'use server';

import { revalidatePath } from 'next/cache';
import { workshopNoteSchema } from '@/lib/schemas';
import { addWorkshopNote } from '@/lib/workshopStore';

export interface NoteFormState {
  status: 'idle' | 'error' | 'success';
  message: string;
  fields: {
    author: string;
    text: string;
  };
}

export async function addWorkshopNoteAction(
  buildId: string,
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const authorRaw = String(formData.get('author') ?? '');
  const textRaw = String(formData.get('text') ?? '');

  const parsed = workshopNoteSchema.safeParse({
    author: authorRaw,
    text: textRaw,
  });

  if (!parsed.success) {
    return {
      status: 'error',
      message:
        parsed.error.issues[0]?.message ??
        'Revisa el autor y el texto de la nota.',
      fields: {
        author: authorRaw,
        text: textRaw,
      },
    };
  }

  const updated = addWorkshopNote(buildId, parsed.data);
  if (!updated) {
    return {
      status: 'error',
      message: `El montaje "${buildId}" ya no existe en la comunidad.`,
      fields: {
        author: authorRaw,
        text: textRaw,
      },
    };
  }

  revalidatePath(`/montajes/${buildId}`);
  revalidatePath('/montajes');

  return {
    status: 'success',
    message: 'Comentario publicado en el montaje.',
    fields: {
      author: '',
      text: '',
    },
  };
}
