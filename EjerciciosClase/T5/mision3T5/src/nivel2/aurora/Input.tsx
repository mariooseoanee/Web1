import { useId, type InputHTMLAttributes } from "react";
import { cn } from "./cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    etiqueta: string;
    error?: string;
}

export default function Input({
    etiqueta,
    error,
    id,
    disabled,
    className,
    ...props
}: InputProps) {
    const idGenerado = useId();
    const inputId = id ?? idGenerado;
    const errorId = `${inputId}-error`;

    return (
        <div className="flex flex-col gap-1.5">
            <label
                htmlFor={inputId}
                className="text-sm font-medium text-slate-800 dark:text-slate-200"
            >
                {etiqueta}
            </label>

            <input
                id={inputId}
                disabled={disabled}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                className={cn(
                    "rounded-lg border bg-white px-3.5 py-2 text-sm text-slate-900 shadow-2xs transition placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-60 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus-visible:ring-offset-slate-950 dark:disabled:bg-slate-900",
                    error
                        ? "border-rose-500 focus-visible:ring-rose-500 dark:border-rose-400"
                        : "border-slate-300 focus-visible:border-aurora-500 focus-visible:ring-aurora-500 dark:border-slate-700 dark:focus-visible:border-aurora-400",
                    className
                )}
                {...props}
            />

            {error && (
                <p
                    id={errorId}
                    role="alert"
                    className="text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                    {error}
                </p>
            )}
        </div>
    );
}