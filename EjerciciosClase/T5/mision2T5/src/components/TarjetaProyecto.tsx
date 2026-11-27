import type { Proyecto } from "../data/proyectos";

interface TarjetaProyectoProps {
    proyecto: Proyecto;
}

export default function TarjetaProyecto({ proyecto }: TarjetaProyectoProps) {
    return (
        <a
            href={proyecto.url}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:border-indigo-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
            {/* Contenedor con overflow-hidden para que el zoom no desborde las esquinas */}
            <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                    src={proyecto.imagen}
                    alt={proyecto.titulo}
                    className="h-48 w-full object-cover transition duration-300 group-hover:scale-105 group-focus-visible:scale-105"
                />
                {/* Reto: degradado sobre la imagen solo en hover */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/70 via-slate-900/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
            </div>

            {/* Cuerpo de la tarjeta */}
            <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                    <h2 className="text-lg font-bold text-slate-900 transition duration-300 group-hover:text-indigo-600 group-focus-visible:text-indigo-600">
                        {proyecto.titulo}
                    </h2>
                    <span
                        aria-hidden="true"
                        className="text-lg font-semibold text-slate-400 transition duration-300 group-hover:translate-x-1 group-hover:text-indigo-600 group-focus-visible:translate-x-1 group-focus-visible:text-indigo-600"
                    >
                        →
                    </span>
                </div>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {proyecto.descripcion}
                </p>

                {/* Badges de etiquetas */}
                <div className="mt-5 flex flex-wrap gap-2">
                    {proyecto.etiquetas.map((etiqueta) => (
                        <span
                            key={etiqueta}
                            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 transition duration-300 group-hover:bg-indigo-50 group-hover:text-indigo-700"
                        >
                            {etiqueta}
                        </span>
                    ))}
                </div>
            </div>
        </a>
    );
}