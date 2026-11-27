interface FiltroEtiquetasProps {
    etiquetas: string[];
    activa: string;
    onSeleccionar: (etiqueta: string) => void;
}

export default function FiltroEtiquetas({
    etiquetas,
    activa,
    onSeleccionar,
}: FiltroEtiquetasProps) {
    return (
        <nav aria-label="Filtrar proyectos por tecnología" className="flex flex-wrap gap-2">
            {etiquetas.map((etiqueta) => {
                const esActiva = activa === etiqueta;
                return (
                    <button
                        key={etiqueta}
                        type="button"
                        aria-pressed={esActiva}
                        onClick={() => onSeleccionar(etiqueta)}
                        className={
                            esActiva
                                ? "rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                                : "rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 transition duration-200 hover:border-indigo-300 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                        }
                    >
                        {etiqueta}
                    </button>
                );
            })}
        </nav>
    );
}