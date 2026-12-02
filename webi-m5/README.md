# Audemars Piguet · Presentaciones 2026
Misión M5 · Pixel Perfect — Web Development I.

Consiste en maquetar una landing page editorial de las novedades 2026 de Audemars Piguet en react + typescript con tailwind css v4 (configuración CSS-first con @import "tailwindcss" y @theme, sin tailwind.config.js).
Esta landing es responsive de móvil (360px) a tablet (768px) y escritorio (1280px) y con modo claro/oscuro (dark).

## Cómo probarlo
Instala las dependencias con `npm install` y arranca el servidor con `npm run dev`

Al entrar aparece primero el reloj centrado sin barra de navegación y, al hacer scroll, se despieza en canvas hasta dar paso a la cabecera y al carrusel de las seis novedades de 2026 (que rotan cada 7 segundos mientras están en pantalla).

Haciendo scroll puedes cambiar y visualizar en detalle los seis modelos desde la grid del catálogo para ver su foto macro y ficha técnica, tambien se pueden ver los calibres de 2026, probar el formulario de cita privada y cambiar entre modo oscuro y claro desde el botón superior.

## Uso de IA
Utilicé Gemini (Antigravity) para estructurar los componentes, definir los tokens y animaciones `@keyframes` del bonus en `@theme`, generar el SVG del fondo (del carrusel de reoljes).

Una de las principales aportaciones de la IA, fue la secuencia inicial de desarmado de un reloj, que al entrar aparece únicamente el reloj centrado sobre fondo blanco sin navbar ni nada.
Al hacer scroll se reproducen 120 fotogramas hasta completarlo y enlazar directamente con la pantalla siguiente. 
Esta idea a sido sacada de un reel de instagram, donde con la ayida de la IA se generaba una imagen de un componente desarmado y se pedia un video a la IA del proceso desde el componente hasta que se desmonta.
Luego se vuelve a pedir que se coja cada uno de los frames y con ellos (120 en .webp) se genera una animación del reloj.

Se aplico mucho para cambios de tipografia, para animaciones, y para solucionar errores de responsividad sobretodo de animaciones y tamaños en móviles.

## Autopsia
1. Una decisión igual totalmente innecesaria igual fue cargar 120 .webp en canvas: opté por extraer 120 fotogramas `.webp` ya que era la única forma que pensé de que el scroll funcionase de forma fluida. 
Descarté usar un video por el retorno que hacia al retroceder el scroll y una falta de animaciones.

2. Transición sin espacio en blanco entre el reloj desmontado y el carrusel: para que al terminar apareciera directamente la siguiente pantalla sin tener que seguir bajando por un hueco vacío, subí la sección del carrusel encima del final del despiece con un margen negativo (`motion-safe:-mt-[100svh]`) y se retrasan sus animaciones hasta que entra en pantalla (`IntersectionObserver`). No se quedó una sección debajo de la otra de forma normal porque quedaba una pantalla vacía entre medias, aunque esto hace que la transición dependa de la altura fija.

3. Modo oscuro manual y un único patrón SVG para el fondo: se usa `@custom-variant dark` controlado por un botón en la navbar con localStorage y se definieron todos los colores, tipografías, tamaños dentro de `@theme`. 
Para el fondo de cuadrados del carrusel se usó un único SVG con que solo cambia de color con `dark:`, descartando mantener dos fondos CSS separados que acababan rompiendo el mosaico y complicando el mantenimiento.

4. Organización de componentes y extras: dividí la landing en `ExplodedWatchCanvas`, `Navbar`, `HeroWatchStage`, `CollectionShowcase`, `CalibreSection`, `ManufactureSection`, `BoutiqueSection` y `Footer`, combinando Flexbox y Grid (360px, 768px y 1280px), manteniendo el contraste por encima de WCAG AA en claro y oscuro y registrando las 6 animaciones `@keyframes` del bonus en `@theme` condicionadas con el motion-safe. 
