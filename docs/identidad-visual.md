# Identidad visual — Victoria Valencia

## Concepto: «Editorial industrial»

La precisión de un **loft industrial** (estructura, materiales honestos, orden) con la elegancia y el aplomo de una **revista de moda** (Vogue, Chanel Beauty como referencia de *actitud*, nunca de marca: no se usan sus nombres, logos ni tipografías).

El sitio debe sentirse como un **manifiesto de carga diseñado por una editora de moda**: cada dato en su sitio, mucho aire, tipografía con carácter.

### Qué debe transmitir (de las respuestas de Victoria)

| Pregunta | Respuesta | Traducción visual |
| --- | --- | --- |
| 3 palabras | Logística · Gestión · Buen servicio | Etiquetas mono tipo manifiesto, numeración, datos ordenados |
| Lugar | Loft industrial | Concreto, carbón, retícula visible, líneas finas, acento óxido |
| Referentes | Vogue, Chanel Beauty, Vogue Latam | Serif Didone de alto contraste, blanco y negro, espacio negativo |
| Diferencial | Atención al detalle, buena comunicación | Microtipografía cuidada, alineaciones exactas, textos claros y breves |
| Pieza estrella | Tarifas personalizadas con dedicación | Caso destacado con una «hoja de tarifa» como objeto visual |
| Prioridades | Resultados · Experiencia · Diferenciación | Orden de secciones: resultados → experiencia → diferencial |

### Lo que NO debe parecer

- **Que improvisa** → retícula estricta, escala de espaciado fija, secciones numeradas, proceso de trabajo explícito, cero animaciones llamativas.
- **Que no está abierta a ideas nuevas** → composiciones editoriales asimétricas, tipografía grande y contemporánea, un tono cálido y cercano en los textos.

## Paleta

| Token | Valor | Uso |
| --- | --- | --- |
| `--ink` | `#141414` | Texto principal, secciones oscuras |
| `--paper` | `#F3F0EA` | Fondo principal (blanco cálido, papel) |
| `--concrete` | `#E4E0D8` | Fondos secundarios, tarjetas |
| `--line` | `#CFCAC0` | Líneas de retícula y separadores |
| `--steel` | `#5F5E5A` | Texto secundario (AA sobre `--paper`) |
| `--oxide` | `#A4471F` | Acento óxido/cobre — único color. AA sobre papel (~7.6:1) |
| `--oxide-light` | `#D9774A` | Acento sobre fondos oscuros (~5.9:1 sobre `--ink`) |

Regla: **un solo acento**, usado con moderación (cifras clave, detalles, enlaces). Nunca `--oxide` como texto sobre `--ink`.

Tokens adicionales: `--sheet` (fondo de la hoja de tarifa) y la familia `--inverse-*` (`bg`, `fg`, `soft`, `muted`, `line`, `accent`) para las secciones invertidas (Resultados, Contacto) y las cabeceras de fichas. **No escribir colores hexadecimales en los componentes**: usar siempre tokens para que ambos temas funcionen.

## Modo oscuro

El sitio sigue la preferencia del sistema (`prefers-color-scheme`) y el botón sol/luna del header permite forzar claro u oscuro; la elección se guarda en `localStorage` (`tema`) y se aplica antes de pintar (script inline en `Layout.astro`). Se define en `src/styles/global.css` con dos bloques idénticos: `@media (prefers-color-scheme: dark) :root:not([data-theme='light'])` y `:root[data-theme='dark']`.

El cambio de tema es un fundido de 0.6 s con la View Transitions API; en navegadores sin soporte, los colores transicionan con la clase temporal `.cambiando-tema`. Con `prefers-reduced-motion` el cambio es instantáneo.

Concepto: «loft de noche» — carbón cálido en lugar de negro puro, texto marfil, el óxido se aclara para mantener contraste. Las secciones invertidas pasan a un negro más profundo que el fondo.

| Token | Claro | Oscuro |
| --- | --- | --- |
| `--paper` (fondo) | `#F3F0EA` | `#171614` |
| `--ink` (texto) | `#141414` | `#ECE8E1` |
| `--concrete` | `#E4E0D8` | `#201F1C` |
| `--line` | `#CFCAC0` | `#36342F` |
| `--steel` | `#5F5E5A` | `#A29E96` |
| `--oxide` | `#A4471F` | `#D9774A` |
| `--sheet` | `#FBFAF7` | `#1D1C1A` |
| `--inverse-bg` | `#141414` | `#0C0C0B` |

Todas las combinaciones de texto cumplen WCAG AA en ambos temas.

## Tipografía

| Rol | Fuente | Notas |
| --- | --- | --- |
| Titulares | **Bodoni Moda** (variable) | Didone de alto contraste, la voz «editorial». Itálicas para énfasis. |
| Texto | **Archivo** (variable) | Grotesca robusta de origen industrial, muy legible. |
| Etiquetas / datos | **IBM Plex Mono** | Mayúsculas espaciadas, estilo manifiesto: `01 / RESULTADOS`. |

Todas auto-alojadas vía `@fontsource` (sin peticiones a terceros).

## Retícula y espaciado

- Contenedor máx. `1240px`, 12 columnas, gutter lateral mínimo `16px` en móvil.
- Escala de espaciado: `4 · 8 · 16 · 24 · 40 · 64 · 104 · 168` px (`--s-1` … `--s-8`).
- Separadores de 1px (`--line`) como en una retícula de planos.
- Cada sección abre con una etiqueta mono numerada + titular serif.

## Movimiento

Sobrio y con propósito: el contenido «se coloca en su sitio», nunca rebota ni gira.

- **Hover:** transiciones de color suaves (≤200 ms).
- **Aparición al hacer scroll:** los elementos con el atributo `data-reveal` entran con un fundido + desplazamiento de 28 px hacia arriba (0.9 s, `--ease-out`). Se escalonan con la variable `--delay` (p. ej. `style="--delay: 120ms"`). `data-reveal="fade"` = solo fundido. Cada elemento se anima una sola vez.
- **Portada:** entra al cargar la página, escalonada (nombre → lema → texto → botones → ficha).
- **Hoja de tarifa:** la línea de la ruta se «traza» de origen a destino cuando la hoja aparece.
- **Scroll por secciones:** en pantallas ≥960 px de ancho y ≥640 px de alto, `scroll-snap-type: y mandatory` hace que el scroll se ajuste al inicio de cada sección, y cada sección ocupa al menos una pantalla. Las secciones más altas que la pantalla se recorren con normalidad. En móvil el scroll es libre.
- **Accesibilidad:** con `prefers-reduced-motion: reduce` no hay animaciones ni ajuste de scroll; sin JavaScript, todo el contenido es visible.

Implementación: estilos en `src/styles/global.css`, observador (`IntersectionObserver`) en `src/layouts/Layout.astro`.

## Fotografía (cuando exista)

Blanco y negro o color desaturado, luz natural, encuadres editoriales. Nada de fotos de stock genéricas de camiones o contenedores.
