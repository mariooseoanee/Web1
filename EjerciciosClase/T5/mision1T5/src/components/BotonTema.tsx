import { useEffect, useState } from "react";

export default function BotonTema() {
    const [esOscuro, setEsOscuro] = useState<boolean>(() => {
        const guardado = localStorage.getItem("tema-lumen");
        if (guardado) return guardado === "dark";
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });

    useEffect(() => {
        const html = document.documentElement;
        if (esOscuro) {
            html.classList.add("dark");
            localStorage.setItem("tema-lumen", "dark");
        } else {
            html.classList.remove("dark");
            localStorage.setItem("tema-lumen", "light");
        }
    }, [esOscuro]);

    return (
        <button
            type="button"
            onClick={() => setEsOscuro((prev) => !prev)}
            aria-label={esOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-medium text-slate-800 shadow-sm backdrop-blur transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:bg-slate-700"
        >
            <span aria-hidden="true">{esOscuro ? "☀️" : "🌙"}</span>
            <span>{esOscuro ? "Modo claro" : "Modo oscuro"}</span>
        </button>
    );
}