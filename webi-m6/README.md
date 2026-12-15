# CHASSIS — Configurador y comunidad de PC a medida
Misión M6 · Boss Final: Next.js — Web Development I.

Se busca hacer una aplicacion completa en Next.js, React, TypeScript, Tailwind, Zod y Vitest con React Testing Library. 
Es responsive (móvil, tablet y escritorio), cuenta con tema claro/oscuro y combina Server Components por defecto, rutas dinámicas, una mini-API (con datos en local, metidos a cajon) propia con Route Handlers, Server Actions y manejo de errores.

- Despliegue en Vercel: https://chassis-pc.vercel.app

## Cómo probarlo
Instala las dependencias con npm install y arranca el servidor de desarrollo con npm run dev (para ver en local http://localhost:3000). 
Se pueden ejecutar los 43 tests con npm run test:run.

Al entrar aparece el configurador pieza a pieza (caja, procesador, gráfica, RAM, SSD y fuente) junto al diagrama SVG interactivo del equipo, que va calculando el precio, consumo en vatios, enfoque de uso y advertencias de fuente en tiempo real, se puede descargar la ficha en .txt o publicar el montaje en la comunidad.

Desde la barra de navegación fija (que se adapta en móvil cambiando la posición del menú y el logo) puedes recorrer el resto de secciones:
- /equipos y /equipos/[slug]: catálogo de 4 equipos de referencia filtrables por categoría y fichas técnicas con botón para personalizar en el configurador.
- /montajes y /montajes/[id] (Comunidad): ranking de montajes publicados por los usuarios con sistema de votación de 1 a 5 estrellas, filtros por puntuación o búsqueda, se pueden editar los componentes en el configurador y comentarios persistidos con Server Actions.
- /comparar: comparador técnico entre equipos base y montajes de la comunidad.
- /componentes: que estan todos los componentes disponibles con filtros por categoría y enlace directo al configurador para probar cada pieza.

El mini-API propio implementado:
- Endpoints creados: 
    - GET/POST - /api/montajes
    - GET/PATCH/DELETE - /api/montajes/[id]
    - GET - /api/equipos y GET - /api/equipos/[slug]

## Uso de IA
Utilicé Antigravity (Gemini) como ayuda durante todo el proyecto, pero revisando y probando cada cambio en local.

Al ir probando la web fui encontrando varios fallos que tuve que indicarle para corregir:
1. Al principio no funcionaba ni el cambio a modo claro ni modificar componentes de un montaje ya guardado. Se arregló conectando la edición con PATCH a /api/montajes/[id] y cambiando ThemeToggle para sincronizarse con la clase .dark y localStorage sin provocar errores de hidratación.
2. Al pasar de la cola del taller a las valoraciones por estrellas empezó a fallar Comunidad y Comparar con un error de toFixed porque en desarrollo quedaban datos antiguos en memoria (globalThis). Se solucionó versionando el store en workshopStore.ts para que se reinicie bien cuando cambia la estructura.
3. Al hacer que la barra superior se pegara arriba del todo al bajar con el scroll, saltó un bucle infinito (Maximum update depth exceeded) en NavbarShell porque el sticky cambiaba la altura de la página justo en el punto de corte. Se cambió a fixed con un hueco fijo debajo y un margen de histéresis en el scroll, además de añadir un test para eso.
4. En las pruebas visuales en ordenador y móvil detecté texto duplicado en las tarjetas de comunidad (#3 · #3 — Carlos Ruiz), estrellas que ya salían rellenas con la media en vez de vacías para poder votar, etiquetas dentro del dibujo del PC que apenas se leían y el botón de menú en el centro en móvil. Todo se fue ajustando hasta quedar limpio.

## Autopsia
1. App Router, layouts anidados y rutas dinámicas: la aplicación tiene un layout raíz (src/app/layout.tsx) con las fuentes, la navbar y el footer, y layouts propios en equipos y montajes. Las rutas dinámicas son /equipos/[slug] (prerenderizada con generateStaticParams y generateMetadata para los 4 equipos base) y /montajes/[id] (dinámica en servidor). Tanto equipos como montajes usan una carpeta (listado) para que el loading.tsx solo afecte a la lista y no estorbe cuando notFound() devuelve un 404 real.

2. Server y Client Components: por defecto todas las páginas y tarjetas se renderizan en el servidor, y solo llevan use client las partes que necesitan interacción del usuario (NavLinks, NavbarShell, ThemeToggle, ConfiguratorWorkbench, InteractivePcDiagram, DownloadQuoteButton, SavedBuildsControls, StarRatingVoter y WorkshopNoteForm). El dibujo del PC (PcDiagramSvgCore) es puro y sirve tanto en servidor como en cliente.

3. Mini-API propio y Server Actions: la API local está en src/app/api/ con Route Handlers para listar, crear, editar, votar y borrar montajes (/api/montajes y /api/montajes/[id]) y consultar equipos (/api/equipos y /api/equipos/[slug]). Todos validan los datos con Zod (src/lib/schemas.ts) y devuelven códigos 200, 201, 400 o 404. Los montajes viven en memoria en workshopStore.ts (sobre globalThis) y los comentarios de cada ficha usan la Server Action addWorkshopNoteAction con useActionState y revalidatePath.

4. Carga en servidor y manejo de errores: las páginas leen params y searchParams con await desde el servidor, la telemetría de comunidad en /equipos carga dentro de Suspense, y existen archivos not-found.tsx y error.tsx propios para capturar rutas inexistentes (por ejemplo /equipos/no-existe) o fallos del servidor (como /equipos?simularError=1).

5. Tailwind v4 y responsive: los colores de modo claro y oscuro, tipografías y estilos están definidos en globals.css con @theme y @custom-variant dark. En móvil la vista previa del PC se queda fija arriba mientras eliges piezas, y en la navbar se reordenan los elementos con Flexbox para dejar el botón de menú a la izquierda y el logo centrado.

6. Tests (9 archivos, 43 tests con Vitest y React Testing Library): cubren el cálculo de precios, vatios y compatibilidad (chassisData.test.ts), los esquemas de Zod (schemas.test.ts), el store en memoria (workshopStore.test.ts), los Route Handlers con sus códigos HTTP reales y el comportamiento de los componentes principales con userEvent (ConfiguratorWorkbench, SavedBuildsControls, ThemeToggle y NavbarShell).
