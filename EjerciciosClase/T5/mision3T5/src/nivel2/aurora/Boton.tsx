import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";
import Spinner from "./Spinner";

export type VarianteBoton = "solido" | "contorno" | "fantasma" | "peligro";
export type TamanoBoton = "sm" | "md" | "lg";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variante?: VarianteBoton;
    tamano?: TamanoBoton;
    cargando?: boolean;
    children: ReactNode;
}

const ESTILOS_VARIANTE: Record<VarianteBoton, string> = {
    solido:
        "bg-aurora-600 text-white shadow-xs hover:bg-aurora-700 focus-visible:ring-aurora-500 dark:bg-aurora-500 dark:hover:bg-aurora-400",
    contorno:
        "border border-aurora-300 bg-transparent text-aurora-700 hover:bg-aurora-50 focus-visible:ring-aurora-500 dark:border-aurora-600 dark:text-aurora-200 dark:hover:bg-aurora-700/30",
    fantasma:
        "bg-transparent text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-400 dark:text-slate-200 dark:hover:bg-slate-800",
    peligro:
        "bg-rose-600 text-white shadow-xs hover:bg-rose-700 focus-visible:ring-rose-500 dark:bg-rose-500 dark:hover:bg-rose-400",
};

const ESTILOS_TAMANO: Record<TamanoBoton, string> = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
};

export default function Boton({
    variante = "solido",
    tamano = "md",
    cargando = false,
    disabled,
    className,
    children,
    type = "button",
    ...props
}: BotonProps) {
    const estaDeshabilitado = disabled || cargando;

    return (
        <button
            type={type}
            disabled={estaDeshabilitado}
            aria-busy={cargando}
            className={cn(
                "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:focus-visible:ring-offset-slate-950",
                ESTILOS_VARIANTE[variante],
                ESTILOS_TAMANO[tamano],
                className
            )}
            {...props}
        >
            {cargando && <Spinner />}
            <span>{children}</span>
        </button>
    );
}