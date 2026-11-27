import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

export default function Card({ className, children, ...props }: CardProps) {
    return (
        <div
            className={cn(
                "rounded-card border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}