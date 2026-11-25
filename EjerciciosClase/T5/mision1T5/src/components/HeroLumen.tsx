export default function HeroLumen() {
    return (
        <header className="flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
            <div className="mx-auto max-w-3xl">
                <span className="mb-6 inline-block rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-xs font-semibold tracking-wide text-amber-800 uppercase dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
                    Hábitos de estudio inteligentes
                </span>

                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
                    Estudia con claridad con{" "}
                    <span className="bg-linear-to-r from-amber-500 via-orange-500 to-indigo-600 bg-clip-text text-transparent dark:from-amber-300 dark:via-orange-400 dark:to-indigo-400">
                        Lumen
                    </span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                    Organiza tus bloques de concentración, construye rachas diarias sin agobios
                    y visualiza tu progreso real en cada asignatura del cuatrimestre.
                </p>

                {/* En móvil (375px) se apilan en columna; desde sm: (640px) pasan a fila */}
                <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                    <a
                        href="#precios"
                        className="rounded-xl bg-amber-500 px-8 py-3.5 text-base font-semibold text-slate-950 shadow-sm transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:bg-amber-400 dark:hover:bg-amber-300"
                    >
                        Empezar gratis
                    </a>
                    <a
                        href="#features"
                        className="rounded-xl border border-slate-300 bg-white px-8 py-3.5 text-base font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                    >
                        Ver cómo funciona
                    </a>
                </div>
            </div>
        </header>
    );
}