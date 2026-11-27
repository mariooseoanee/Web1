export interface Proyecto {
    id: string;
    titulo: string;
    descripcion: string;
    imagen: string;
    etiquetas: string[];
    url: string;
}

export const proyectos: Proyecto[] = [
    {
        id: "lumen-app",
        titulo: "Lumen · Hábitos de Estudio",
        descripcion:
            "Aplicación web responsive con temporizador Pomodoro adaptativo, seguimiento de rachas y modo oscuro por clase.",
        imagen:
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
        etiquetas: ["React", "TypeScript", "Tailwind"],
        url: "#lumen-app",
    },
    {
        id: "agora-muro",
        titulo: "Ágora · Muro Universitario",
        descripcion:
            "Tablón interactivo con validación estricta de esquemas en cliente y sincronización de caché en tiempo real.",
        imagen:
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        etiquetas: ["React", "TanStack Query", "Zod"],
        url: "#agora-muro",
    },
    {
        id: "tiendalab",
        titulo: "TiendaLab · Explorador de Catálogo",
        descripcion:
            "Buscador instantáneo con debounce, caché compartida sin peticiones duplicadas y vistas de detalle dinámicas.",
        imagen:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        etiquetas: ["TypeScript", "TanStack Query", "Tailwind"],
        url: "#tiendalab",
    },
    {
        id: "liga-utad",
        titulo: "Inscripciones Liga Deportiva",
        descripcion:
            "Formulario accesible con validación cruzada de jugadores por deporte y control de estados de error.",
        imagen:
            "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        etiquetas: ["React", "React Hook Form", "Zod"],
        url: "#liga-utad",
    },
    {
        id: "pulse-metrics",
        titulo: "PulseMetrics · Panel Analítico",
        descripcion:
            "Dashboard de rendimiento web con métricas Core Web Vitals, filtros combinados y exportación de informes.",
        imagen:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        etiquetas: ["TypeScript", "Tailwind"],
        url: "#pulse-metrics",
    },
    {
        id: "ui-kit-accesible",
        titulo: "A11yKit · Librería de Componentes",
        descripcion:
            "Colección de controles navegables 100 % por teclado siguiendo el estándar WAI-ARIA y contraste WCAG AA.",
        imagen:
            "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
        etiquetas: ["React", "Tailwind", "Accesibilidad"],
        url: "#ui-kit-accesible",
    },
];