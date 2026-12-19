# Portafolio profesional — Victoria Valencia

Sitio web de portafolio profesional para Victoria Valencia, construido con [Astro](https://astro.build) (v7, plantilla minimal, TypeScript strict). Sitio estático.

@AGENTS.md

## Comandos

| Comando           | Acción                                          |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Instala dependencias                            |
| `npm run dev`     | Servidor de desarrollo en `localhost:4321`      |
| `npm run build`   | Compila el sitio a `./dist/`                    |
| `npm run preview` | Previsualiza el build localmente                |
| `npx astro check` | Verificación de tipos (requiere `@astrojs/check`) |

Requiere Node `>=22.23.4` (ver `engines` en `package.json`).

## Estructura

```
public/            Archivos estáticos servidos tal cual (favicon, imágenes, CV en PDF…)
src/
  pages/           Rutas basadas en archivos (index.astro → /)
  layouts/         Layouts compartidos (crear cuando haga falta)
  components/      Componentes .astro reutilizables
  content/         Content collections (proyectos, experiencia…) cuando se agreguen
  styles/          Estilos globales
```

## Convenciones

- El contenido del sitio está en **español** (`<html lang="es">`).
- Preferir componentes `.astro` sin JavaScript en cliente; añadir islas interactivas solo si es necesario.
- Los datos del portafolio (proyectos, experiencia, etc.) deben vivir en content collections o archivos de datos, no hardcodeados en las páginas.
- Usar `astro:assets` (`<Image />`) para imágenes optimizadas.
- Cuidar accesibilidad (texto alternativo, contraste, HTML semántico) y SEO básico (title, description, Open Graph) en cada página.
- Verificar con `npm run build` antes de hacer commit.
