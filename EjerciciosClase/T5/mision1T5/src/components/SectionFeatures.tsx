interface Feature {
    icono: string;
    titulo: string;
    descripcion: string;
}

const FEATURES: Feature[] = [
    {
        icono: "⏱️",
        titulo: "Sesiones Pomodoro adaptativas",
        descripcion:
            "Ajusta automáticamente la duración de tus bloques de estudio y descansos según la dificultad de cada tema y tu nivel de energía.",
    },
    {
        icono: "🔥",
        titulo: "Rachas y hábitos sostenibles",
        descripcion:
            "Define metas diarias realistas con días de descanso programados para mantener la constancia todo el curso sin quemarte.",
    },
    {
        icono: "📊",
        titulo: "Analítica por asignatura",
        descripcion:
            "Detecta qué materias necesitan más repaso antes de los exámenes con gráficos claros de horas invertidas y retención.",
    },
];

export default function SeccionFeatures() {
    return (
        <section
            id="features"
            className="border-t border-slate-200 bg-slate-100/70 px-6 py-20 dark:border-slate-800 dark:bg-slate-900/50"
        >
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                        Todo lo que necesitas para rendir mejor
                    </h2>
                    <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
                        Herramientas diseñadas para estudiantes universitarios que buscan foco real.
                    </p>
                </div>

                {/* 1 columna en móvil/tablet, 3 columnas desde lg: con misma altura */}
                <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {FEATURES.map((item) => (
                        <article
                            key={item.titulo}
                            className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-500/50"
                        >
                            <div
                                aria-hidden="true"
                                className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-2xl dark:bg-amber-500/15"
                            >
                                {item.icono}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                {item.titulo}
                            </h3>
                            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                {item.descripcion}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}