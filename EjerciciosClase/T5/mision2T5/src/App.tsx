import { useState } from "react";
import { proyectos } from "./data/proyectos";
import TarjetaProyecto from "./components/TarjetaProyecto";
import FiltroEtiquetas from "./components/FiltroEtiquetas";

export default function App() {
  const [etiquetaActiva, setEtiquetaActiva] = useState<string>("Todas");

  // Extrae las etiquetas únicas del array de proyectos
  const etiquetasDisponibles = [
    "Todas",
    ...Array.from(new Set(proyectos.flatMap((p) => p.etiquetas))),
  ];

  const proyectosFiltrados =
    etiquetaActiva === "Todas"
      ? proyectos
      : proyectos.filter((p) => p.etiquetas.includes(etiquetaActiva));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase">
            Portfolio · Desarrollo Web Cliente
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            La galería de «DevFolio»
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Selección de proyectos construidos con React, TypeScript y Tailwind CSS.
            Navega con ratón o teclado para explorar cada ficha.
          </p>

          <div className="mt-8">
            <FiltroEtiquetas
              etiquetas={etiquetasDisponibles}
              activa={etiquetaActiva}
              onSeleccionar={setEtiquetaActiva}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* Rejilla: 1 columna en móvil -> 2 en sm: -> 3 en lg: */}
        <section
          aria-label="Listado de proyectos"
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {proyectosFiltrados.map((proyecto) => (
            <TarjetaProyecto key={proyecto.id} proyecto={proyecto} />
          ))}
        </section>
      </main>
    </div>
  );
}