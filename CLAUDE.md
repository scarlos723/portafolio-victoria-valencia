# Portafolio profesional — Victoria Valencia

Sitio web de portafolio profesional para Victoria Valencia, construido con [Astro](https://astro.build) (v7, plantilla minimal, TypeScript strict). Sitio estático.

@AGENTS.md

## Docker (obligatorio)

**Nunca ejecutar el proyecto directamente en el host** (`npm run dev`, `npm run build`, etc.). Todo corre en Docker; esto reemplaza la indicación de `astro dev --background` de `AGENTS.md`.

| Comando                                         | Acción                                                        |
| ----------------------------------------------- | ------------------------------------------------------------- |
| `docker compose up dev -d --build`              | Entorno de desarrollo con recarga en vivo → `localhost:4321`  |
| `docker compose logs -f dev`                    | Ver logs del servidor de desarrollo                           |
| `docker compose down`                           | Detener el entorno                                            |
| `docker compose exec dev <cmd>`                 | Ejecutar comandos dentro del contenedor (p. ej. `npm i paquete`) |
| `docker compose --profile prod up prod --build` | Build de producción servido con nginx → `localhost:8080`      |

- `Dockerfile.dev` + servicio `dev` en `compose.yaml`: monta el código y usa un volumen propio para `node_modules` (binarios de Linux).
- Tras añadir dependencias: instalarlas con `docker compose exec dev npm i <paquete>` (actualiza `package.json`/lock en el host por el montaje) o reconstruir con `--build`.
- `Dockerfile`: build multi-etapa (Node → nginx) para producción.

## Documentación (`docs/`)

Toda la documentación del proyecto y el perfil de Victoria viven en `docs/` en Markdown. Mantenerla actualizada cuando cambie el perfil, el diseño o el entorno.

- **[docs/perfil-victoria.md](docs/perfil-victoria.md)** — quién es Victoria (fletes internacionales CO · MX · US; marítimo, terrestre y aéreo), posicionamiento, respuestas del cuestionario de marca e información pendiente. Leerlo antes de escribir textos del sitio.
- **[docs/identidad-visual.md](docs/identidad-visual.md)** — concepto «editorial industrial», paleta (tokens en `src/styles/global.css`), tipografías, retícula y lo que el sitio NO debe transmitir. Respetarlo en cualquier cambio visual.
- **[docs/desarrollo.md](docs/desarrollo.md)** — Docker, comandos, estructura y mapa de secciones.

## Estructura

```
docs/              Documentación del proyecto y perfil de Victoria
public/            Archivos estáticos servidos tal cual (favicon, imágenes, CV en PDF…)
src/
  pages/           Rutas basadas en archivos (index.astro → /, página única por secciones)
  layouts/         Layout.astro: <head>, SEO, estilos globales
  components/      Una sección por componente (Hero, Resultados, Experiencia…)
  data/perfil.ts   TODO el contenido del sitio (textos, cifras, experiencia, contacto)
  styles/          global.css: tokens de diseño, fuentes, utilidades
```

Los valores entre `[corchetes]` o `XX` en `src/data/perfil.ts` son marcadores de posición: **no inventar** cifras, empresas ni datos de contacto; esperar la información real.

## Convenciones

- El contenido del sitio está en **español** (`<html lang="es">`).
- Preferir componentes `.astro` sin JavaScript en cliente; añadir islas interactivas solo si es necesario.
- Los datos del portafolio (proyectos, experiencia, etc.) deben vivir en content collections o archivos de datos, no hardcodeados en las páginas.
- Usar `astro:assets` (`<Image />`) para imágenes optimizadas.
- Cuidar accesibilidad (texto alternativo, contraste, HTML semántico) y SEO básico (title, description, Open Graph) en cada página.
- Verificar con `docker compose --profile prod build prod` antes de hacer commit.

## Git

- Mantener siempre un `.gitignore` robusto (build, dependencias, entornos con `!.env.example`, logs, tests, despliegue, editores, SO, temporales).
- **Las carpetas `.vscode/` y `.claude/` siempre se ignoran**: no se versionan nunca.
