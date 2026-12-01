# Audemars Piguet | Presentaciones 2026

Misión M5 · Pixel Perfect — Desarrollo Web I.

Landing page minimalista de alta relojería centrada en las presentaciones 2026 de Audemars Piguet, desarrollada con React, TypeScript, Vite y Tailwind CSS v4 en configuración CSS-first (`@import "tailwindcss"` y `@theme`, sin `tailwind.config.js`).

## Cómo probarlo

1. Instala las dependencias con `npm install`.
2. Inicia el servidor de desarrollo con `npm run dev`.
3. Para validar tipos, empaquetado y reglas de estilo ejecuta `npm run lint` y `npm run build`.

## Sistema de diseño y requisitos técnicos

- **Tailwind CSS v4 CSS-first**: toda la configuración reside en [index.css](src/index.css) mediante `@import "tailwindcss"`, `@custom-variant dark` y tokens propios dentro de `@theme` (paleta obsidiana `#050505` para modo oscuro, galería mineral `#f7f7f6` para modo claro, tipografía serif/sans y escala tipográfica de 3 niveles bajo el hero).
- **Carrusel de llegada 2026 sobre fondo Tapisserie**: en [HeroWatchStage.tsx](src/components/HeroWatchStage.tsx), los seis relojes de 2026 rotan automáticamente cada 7 segundos únicamente mientras el usuario permanece en la cabecera superior (se pausa al hacer scroll para explorar con calma y se reanuda al volver arriba), sincronizando título, referencia y descripción.
- **Mobile-first y breakpoints**: diseño responsive para 360px, 768px y 1280px, con cabecera minimalista de wordmark centrado en [Navbar.tsx](src/components/Navbar.tsx) y menú desplegable accesible en pantallas pequeñas.
- **Flexbox y Grid**: Flexbox para navegación, selectores por pestañas y barras de control; CSS Grid de 12 columnas con vista macro de detalle (`detail_*.avif`) y cuadrícula de filetes `1px` para las seis novedades en [CollectionShowcase.tsx](src/components/CollectionShowcase.tsx), calibres en [CalibreSection.tsx](src/components/CalibreSection.tsx) y reserva en [BoutiqueSection.tsx](src/components/BoutiqueSection.tsx).
- **Modo oscuro (`dark:`)**: la página abre en estética obsidiana minimalista y permite alternar a modo claro con persistencia en `localStorage` desde la barra superior.
- **Bonus (`@keyframes` en `@theme`)**: utilidades `--animate-llegada`, `--animate-llegada-esfera`, `--animate-llegada-sutil`, `--animate-carrusel-reloj` y `--animate-carrusel-texto` registradas en `@theme`, respetando `@media (prefers-reduced-motion: reduce)`.

## Uso de IA

Utilicé un asistente de IA (Gemini) para estructurar la dirección visual minimalista inspirada en el patrón Grande Tapisserie sobre fondo negro, generar las fotografías complementarias de calibre y taller (`public/images/calibre-macro.jpg` y `public/images/atelier-brassus.jpg`), e implementar los componentes de React, la rotación sincronizada del carrusel y el sistema de tokens `@theme` en Tailwind CSS v4. Las seis fotografías `.avif` de los relojes de 2026 en `public/images/watches/` fueron aportadas directamente para el catálogo.

## Autopsia

1. **Catálogo centralizado**: `src/data/timepieces.ts` define los seis modelos de 2026 (*Royal Oak Selfwinding Chronograph "Serena Williams" Limited Edition*, *Royal Oak "Jumbo" Extra-Thin Openworked*, *Royal Oak Perpetual Calendar*, *Royal Oak Concept Flying Tourbillon*, *Code 11.59 by Audemars Piguet Selfwinding* y *Royal Oak Selfwinding*).
2. **Estado sincronizado**: `App.tsx` coordina el reloj activo entre el carrusel inicial, la ficha y galería de `#coleccion`, y el selector del formulario de cita privada en `#boutique`.
3. **Accesibilidad y contraste**: soporte de teclado (`ArrowLeft` / `ArrowRight`) y atributos ARIA en listas de pestañas (`role="tab"`, `aria-selected`), contraste verificado en tema oscuro y claro, y desactivación de animaciones con `prefers-reduced-motion`.
