# Desarrollo

El proyecto **siempre** se ejecuta con Docker; no se corre nada directamente en el host.

## Stack

- [Astro](https://astro.build) 7 (sitio estático, TypeScript strict), CSS propio con tokens de diseño.
- Fuentes auto-alojadas con `@fontsource` (Bodoni Moda, Archivo, IBM Plex Mono).
- Docker: Node 24 (desarrollo) y nginx (producción).

## Comandos

| Comando | Acción |
| --- | --- |
| `docker compose up dev -d --build` | Entorno de desarrollo con recarga en vivo → http://localhost:4321 |
| `docker compose logs -f dev` | Logs del servidor de desarrollo |
| `docker compose exec dev npm i <paquete>` | Instalar una dependencia dentro del contenedor |
| `docker compose down` | Detener el entorno |
| `docker compose --profile prod up prod --build` | Build de producción con nginx → http://localhost:8080 |

## Archivos

- `Dockerfile.dev` — imagen de desarrollo (`astro dev --host 0.0.0.0`).
- `Dockerfile` — build multi-etapa: Node compila, nginx sirve `dist/`.
- `compose.yaml` — servicio `dev` (monta el código, volumen propio para `node_modules`) y servicio `prod` (perfil `prod`).

`node_modules` vive solo dentro del contenedor (volumen de Docker). En el host queda una carpeta vacía que Docker usa como punto de montaje; está en `.gitignore`.

## Estructura

```
docs/              Documentación (perfil, identidad visual, desarrollo)
public/            Archivos estáticos (favicon, imágenes, CV en PDF…)
src/
  pages/           index.astro → página única por secciones
  layouts/         Layout.astro: <head>, SEO, estilos globales
  components/      Una sección por componente (Hero, Resultados, Experiencia…)
  data/perfil.ts   Todo el contenido del sitio
  styles/          global.css: tokens de diseño, fuentes, utilidades
```

## Secciones del sitio

| # | Sección | Componente | Propósito |
| --- | --- | --- | --- |
| — | Portada | `Hero.astro` | Nombre, 3 palabras, lema, ficha profesional |
| 01 | Resultados | `Resultados.astro` | Prioridad 1: mostrar resultados |
| 02 | Experiencia | `Experiencia.astro` | Prioridad 2: transmitir experiencia |
| 03 | Diferencial | `Diferenciadores.astro` | Prioridad 3: diferenciarse |
| 04 | Caso destacado | `PiezaDestacada.astro` | Método + hoja de tarifa (pieza que ella quiere mostrar) |
| 05 | Contacto | `Contacto.astro` | Llamada a la acción y datos |
