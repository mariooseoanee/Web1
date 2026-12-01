# CHASSIS // 01 — Configurador Personal de Ordenadores

Landing page y configurador interactivo en tiempo real para montar un ordenador personal pieza por pieza, diseñado bajo una estética de ingeniería industrial minimalista inspirada en **Teenage Engineering** y **Braun**.

Desarrollado como práctica **M5 · Pixel Perfect** con **React 19**, **TypeScript**, **Vite** y **Tailwind CSS v4** (configuración pura *CSS-first* mediante `@import "tailwindcss"` y `@theme`, sin `tailwind.config.js`).

---

## Características implementadas

- **Configurador completo de 6 componentes (`src/components/Configurator.tsx`):**
  - Selección individual de **Caja / Chasis**, **Procesador (CPU)**, **Tarjeta Gráfica (GPU)** (integrada o dedicada), **Memoria RAM DDR5**, **Almacenamiento SSD NVMe** y **Fuente de Alimentación (550 W / 750 W / 850 W)**.
  - Recálculo inmediato del **precio total (€)**, **consumo estimado vs. capacidad de la fuente (W)** y **avisos de equilibrio/compatibilidad** mediante LED semántico (óptimo, carga alta o fuente insuficiente).
  - **Diagnóstico de enfoque en tiempo real:** muestra para qué está pensado el equipo configurado (*Estudio y programación*, *Gaming 1080p/1440p/4K*, *Edición de vídeo y 3D*, *IA local y multitarea*) con cuatro barras de aptitud calculadas en vivo.
- **Diagrama interior de torre abierta SVG (`src/components/PcBuildDiagramSvg.tsx`):**
  - Representación técnica interactiva donde se distinguen de forma clara y separada la caja, placa base, disipador CPU, ranuras de memoria RAM, unidades M.2, tarjeta gráfica (o ranura PCIe libre) y fuente de alimentación con cableado.
  - Resaltado cruzado al pasar el cursor por los bloques de selección y clic directo sobre cada pieza en el diagrama para saltar a su selector.
- **Bento Grid de claves de montaje (`src/components/ThermalBento.tsx`):**
  - Rejilla asimétrica con micro-gráficos SVG para acústica (`24 dBA`), cálculo real de vatios (`100 %`), refrigeración por aire (`0 mL`) y ranuras ampliables (`4× DIMM`).
- **Ordenadores preconfigurados recomendados (`src/components/PrebuiltKits.tsx`):**
  - Tres configuraciones base (**Core**, **Studio** y **Workstation**) con desglose de las 6 piezas y carga directa en el configurador.
- **Pie de página documental (`src/components/Footer.tsx`):**
  - Garantía de montaje, especificación de plataforma y descarga en `.txt` de la ficha completa del presupuesto configurado en ese momento.

---

## Sistema de Diseño y Tailwind CSS v4 (`src/index.css`)

La configuración reside íntegramente en `src/index.css`:

- **Tokens de color (`@theme`):**
  - **Modo Claro (*Edición Silver Studio*):** `--color-studio-bg` (`#F4F3EF`), `--color-studio-surface` (`#EAE8E2`), `--color-studio-panel` (`#FFFFFF`), `--color-studio-ink` (`#141413`), `--color-studio-muted` (`#575652`), `--color-studio-line` (`#D2CFC7`) y acento `--color-signal` (`#EA4B17`).
  - **Modo Oscuro (*Edición Stealth Black*):** activado con `@custom-variant dark (&:where(.dark, .dark *));` y tokens `--color-stealth-bg` (`#0F1012`), `--color-stealth-surface` (`#17181B`), `--color-stealth-panel` (`#1E2024`), `--color-stealth-ink` (`#F2F1EC`), `--color-stealth-muted` (`#A0A3AB`), `--color-stealth-line` (`#2D3036`) y `--color-stealth-signal` (`#FF5A1F`).
  - **LEDs semánticos:** `--color-led-ok` / `--color-led-warn`.
- **Tipografía:**
  - `--font-sans`: `Space Grotesk` para titulares y controles.
  - `--font-mono`: `IBM Plex Mono` con `tabular-nums` para que precios, vatios y cifras no oscilen horizontalmente al cambiar componentes.
- **Animación Bonus registrada en `@theme`:**
  - `--animate-snap: mechanical-snap 220ms cubic-bezier(0.16, 1, 0.3, 1) both;` con `@keyframes mechanical-snap`, respetando `@media (prefers-reduced-motion: reduce)`.

---

## Arquitectura Responsive y Layout (Flexbox vs. CSS Grid)

- **Móvil (`360px`):** Flujo en 1 columna. El visor del ordenador + mini-resumen (`precio €`, `W / fuente W` y enfoque principal) queda fijado en la parte superior (`sticky top-14`) mientras se recorren las tarjetas de componentes con botones de ancho completo.
- **Tablet (`768px`, `md:`):** Las opciones de cada componente y las tarjetas del Bento Grid se organizan en 2 columnas equilibradas.
- **Escritorio (`1280px`, `lg:`):** Vista dividida en 12 columnas (`lg:grid-cols-12`) con visor, barras de enfoque y resumen fijos a la izquierda (`lg:sticky lg:top-20`) y los 6 bloques de selección a la derecha; debajo, Bento Grid asimétrico (`7/5` y `5/7`) y comparativa de los tres ordenadores recomendados en paralelo (`lg:grid-cols-3`).
- **Criterio Flexbox / Grid:**
  - **Flexbox** para alineaciones lineales: barra de navegación (`Navbar`), filas internas de cada opción de componente (nombre a la izquierda y precio/vatios a la derecha), y barra inferior de resumen/guardado.
  - **CSS Grid** para estructuras bidimensionales: división principal del configurador, rejilla de opciones en tablet/escritorio, Bento Grid de claves de montaje y comparativa de ordenadores recomendados.

---

## Scripts y ejecución local

```bash
npm install
npm run dev
npm run build
npm run lint
```

---

## Declaración de uso de Inteligencia Artificial

Para el desarrollo de esta práctica se utilizó un asistente de código basado en IA como herramienta de apoyo en las siguientes tareas:

1. **Estructuración del sistema de diseño en Tailwind CSS v4:** definición de tokens en `@theme`, variante `dark` por clase y animación `@keyframes mechanical-snap` respetando `prefers-reduced-motion`.
2. **Desarrollo del configurador personal y diagrama SVG interactivo:** modelado de las 6 categorías de componentes (`chassisData.ts`), motor de cálculo de precio, consumo/fuente y enfoque de uso, y diagrama lateral abierto SVG (`PcBuildDiagramSvg.tsx`).
3. **Revisión y validación:** todo el código fue revisado, adaptado a los requisitos de la práctica M5, compilado sin errores con `tsc -b && vite build` y verificado con `eslint`.
