import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMergePersonalizado = extendTailwindMerge({
    extend: {
        classGroups: {
            rounded: [{ rounded: ["card"] }],
        },
    },
});

export function cn(...entradas: ClassValue[]) {
    return twMergePersonalizado(clsx(entradas));
}