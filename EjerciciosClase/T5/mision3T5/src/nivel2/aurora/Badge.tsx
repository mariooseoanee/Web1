import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export type ColorBadge = "aurora" | "neutro" | "exito" | "aviso" | "peligro";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    color?: ColorBadge;
    children: ReactNode;
}

const ESTILOS_COLOR: Record<ColorBadge, string> = {
    aurora:
        "bg-aurora-100 text-aurora-700 ring-aurora-200 dark:bg-aurora-700/30 dark:text-aurora-200 dark:ring-aurora-600/40",
    neutro:
        "bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
    exito:
        "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800/50",
    aviso:
        "bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/50",
    peligro:
        "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-800/50",
};

export default function Badge({
    color = "aurora",
    className,
    children,
    ...props
}: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
                ESTILOS_COLOR[color],
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
}