'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  addWorkshopNoteAction,
  type NoteFormState,
} from '@/app/montajes/[id]/actions';

function SubmitNoteButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="cursor-pointer rounded-[2px] bg-signal px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-signal-hover disabled:cursor-not-allowed disabled:opacity-60 dark:bg-stealth-signal dark:hover:bg-stealth-signal-hover"
    >
      {pending ? 'Publicando…' : 'Publicar comentario'}
    </button>
  );
}

const INITIAL_STATE: NoteFormState = {
  status: 'idle',
  message: '',
  fields: {
    author: '',
    text: '',
  },
};

export function WorkshopNoteForm({ buildId }: { buildId: string }) {
  const boundAction = addWorkshopNoteAction.bind(null, buildId);
  const [state, formAction] = useActionState(boundAction, INITIAL_STATE);

  return (
    <form
      action={formAction}
      className="rounded-[2px] border border-studio-line bg-studio-panel p-4 dark:border-stealth-line dark:bg-stealth-panel"
    >
      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink dark:text-stealth-ink">
        Dejar comentario en este montaje
      </h3>

      <div className="mt-3 space-y-3">
        <div>
          <label
            htmlFor="note-author"
            className="block font-mono text-xs text-studio-muted dark:text-stealth-muted"
          >
            Tu nombre
          </label>
          <input
            id="note-author"
            name="author"
            type="text"
            defaultValue={state.fields.author}
            placeholder="Ej. Sofía M."
            className="mt-1 w-full rounded-[2px] border border-studio-line bg-studio-bg px-3 py-2 text-sm text-studio-ink placeholder:text-studio-muted/70 focus:border-signal focus:outline-none dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:placeholder:text-stealth-muted/70 dark:focus:border-stealth-signal"
          />
        </div>

        <div>
          <label
            htmlFor="note-text"
            className="block font-mono text-xs text-studio-muted dark:text-stealth-muted"
          >
            Opinión o sugerencia
          </label>
          <textarea
            id="note-text"
            name="text"
            rows={3}
            defaultValue={state.fields.text}
            placeholder="Ej. Muy buena relación consumo/rendimiento para 1440p."
            className="mt-1 w-full rounded-[2px] border border-studio-line bg-studio-bg px-3 py-2 text-sm text-studio-ink placeholder:text-studio-muted/70 focus:border-signal focus:outline-none dark:border-stealth-line dark:bg-stealth-bg dark:text-stealth-ink dark:placeholder:text-stealth-muted/70 dark:focus:border-stealth-signal"
          />
        </div>
      </div>

      {state.message && (
        <p
          role={state.status === 'error' ? 'alert' : 'status'}
          className={`mt-3 rounded-[2px] border px-3 py-2 font-mono text-xs ${
            state.status === 'error'
              ? 'border-red-600/50 bg-red-600/10 text-red-700 dark:border-red-500/50 dark:bg-red-500/10 dark:text-red-300'
              : 'border-led-ok/50 bg-led-ok/10 text-studio-ink dark:border-led-ok-dark/50 dark:bg-led-ok-dark/10 dark:text-stealth-ink'
          }`}
        >
          {state.message}
        </p>
      )}

      <div className="mt-3 flex justify-end">
        <SubmitNoteButton />
      </div>
    </form>
  );
}
