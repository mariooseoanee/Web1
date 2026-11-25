interface Plan {
    nombre: string;
    precio: string;
    periodo: string;
    descripcion: string;
    caracteristicas: string[];
    destacado?: boolean;
    textoBoton: string;
}

const PLANES: Plan[] = [
    {
        nombre: "Básico",
        precio: "0 €",
        periodo: "/mes",
        descripcion: "Ideal para empezar a organizar tus primeras rutinas de estudio.",
        caracteristicas: [
            "Hasta 3 asignaturas activas",
            "Temporizador Pomodoro estándar",
            "Historial de los últimos 7 días",
        ],
        textoBoton: "Comenzar gratis",
    },
    {
        nombre: "Pro",
        precio: "4,99 €",
        periodo: "/mes",
        descripcion: "El favorito para llevar el cuatrimestre al día sin estrés.",
        caracteristicas: [
            "Asignaturas y bloques ilimitados",
            "Planificador inteligente de exámenes",
            "Estadísticas completas y exportación CSV",
            "Sincronización en todos tus dispositivos",
        ],
        destacado: true,
        textoBoton: "Probar Pro 14 días",
    },
    {
        nombre: "Equipo / Grupo",
        precio: "12,99 €",
        periodo: "/mes",
        descripcion: "Pensado para grupos de estudio y proyectos colaborativos.",
        caracteristicas: [
            "Todo lo incluido en el plan Pro",
            "Salas de estudio compartidas (hasta 5)",
            "Retos semanales y ranking del grupo",
        ],
        textoBoton: "Crear grupo",
    },
];

export default function SeccionPrecios() {
    return (
        <section id="precios" className="px-6 py-24">
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                        Planes sencillos, sin letra pequeña
                    </h2>
                    <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
                        Empieza gratis hoy mismo y escala cuando lleguen los parciales.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
                    {PLANES.map((plan) => (
                        <article
                            key={plan.nombre}
                            className={
                                plan.destacado
                                    ? "relative flex flex-col rounded-2xl border-2 border-amber-500 bg-white p-8 shadow-xl lg:scale-105 dark:border-amber-400 dark:bg-slate-900"
                                    : "flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                            }
                        >
                            {plan.destacado && (
                                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-amber-500 px-4 py-1 text-xs font-bold tracking-wide text-slate-950 uppercase dark:bg-amber-400">
                                    Recomendado
                                </span>
                            )}

                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                {plan.nombre}
                            </h3>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                                {plan.descripcion}
                            </p>

                            <div className="mt-6 flex items-baseline gap-1">
                                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                                    {plan.precio}
                                </span>
                                <span className="text-sm text-slate-500 dark:text-slate-400">
                                    {plan.periodo}
                                </span>
                            </div>

                            <ul className="mt-8 flex-1 space-y-3 text-sm text-slate-700 dark:text-slate-300">
                                {plan.caracteristicas.map((feat) => (
                                    <li key={feat} className="flex items-start gap-2.5">
                                        <span
                                            aria-hidden="true"
                                            className="font-bold text-amber-600 dark:text-amber-400"
                                        >
                                            ✓
                                        </span>
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                type="button"
                                className={
                                    plan.destacado
                                        ? "mt-8 w-full rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:bg-amber-400 dark:hover:bg-amber-300"
                                        : "mt-8 w-full rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                                }
                            >
                                {plan.textoBoton}
                            </button>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}