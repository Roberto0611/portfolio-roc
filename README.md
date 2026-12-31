# Portfolio de Roberto Ochoa

Sitio personal de una sola página, en español (`/`) e inglés (`/en/`). Hecho con [Astro](https://astro.build) y 100 % estático: `npm run build` genera la carpeta `dist/` con HTML, CSS e imágenes, lista para subirse a S3 + CloudFront.

## Correrlo

Requiere Node 22.12 o más nuevo.

```sh
npm install
npm run dev       # http://localhost:4321 con recarga automática
npm run build     # genera dist/
npm run preview   # sirve dist/ para revisarlo antes de publicar
```

## Agregar un proyecto

Todo el contenido sale de [`src/content/sitio.json`](src/content/sitio.json). No hay que tocar ningún componente.

1. Crea la carpeta `src/assets/proyectos/<id>/` y pon ahí la portada (PNG o JPG original, sin optimizar: Astro la convierte sola).
2. Agrega un bloque a `proyectos` en `sitio.json`:

   ```json
   {
     "id": "mi-proyecto",
     "nombre": "Mi Proyecto",
     "seccion": "tarjeta",
     "fecha": "2027-02",
     "evento": "HackMTY 2027",
     "lugar": 1,
     "texto": { "es": "Qué hace, en una frase.", "en": "What it does, in one sentence." },
     "stack": ["Go", "AWS Lambda", "React"],
     "portada": "portada.png",
     "alt": { "es": "Qué se ve en la imagen", "en": "What the image shows" },
     "repo": "https://github.com/Roberto0611/mi-proyecto"
   }
   ```

3. `git push`.

| Campo | Regla |
|---|---|
| `id` | Obligatorio y único. Es también el nombre de su carpeta de imágenes |
| `seccion` | `destacado` (panel grande), `tarjeta` (tarjeta chica) u `oculto` (no sale en proyectos, pero cuenta en los números) |
| `texto` | Obligatorio en `es` y `en` si no está `oculto` |
| `evento` | Un texto, o `{ "es": …, "en": … }` si cambia con el idioma |
| `lugar` | 1, 2 o 3. Si existe, el proyecto entra solo a la vitrina, aunque esté `oculto` |
| `portada` | Archivo dentro de `src/assets/proyectos/<id>/`. Si falta, se usa `ilustracion`; si tampoco hay, una portada de color con el nombre |
| `ilustracion` | `codriver`, `safeearth`, `havy` o `standby` |
| `alt` | Descripción de la imagen en `es` y `en`. Obligatoria si el proyecto se ve y tiene `portada` o `ilustracion` |
| `color` | Opcional, solo para destacados: `marino`, `cielo`, `azul` o `amarillo`. Si falta, se alternan |
| `repo`, `demo` | Opcionales. Si faltan o son `null`, no aparece el enlace |

Se calculan solos: la vitrina (ordenada por lugar) y los números de la portada (podios, primeros lugares y proyectos).

Si falta un campo obligatorio, se repite un `id` o no existe la portada, `npm run build` falla y dice qué proyecto y qué campo corregir.

## Estructura

```
src/
  content/sitio.json          todos los textos y datos
  assets/                     hero.jpg y proyectos/<id>/
  lib/sitio.ts                validación, números y vitrina
  components/                 una sección por archivo, más iconos e ilustraciones
  layouts/Base.astro
  pages/index.astro, pages/en/index.astro
  styles/global.css           colores, letras y cortes de pantalla
portfolio-handoff/            diseño original y plan (solo referencia)
```

El diseño de referencia está en `portfolio-handoff/portfolio-handoff/diseno/`. El `sitio.json` de esa carpeta es la copia original: el que usa el sitio es el de `src/content/`.

## Publicar

Al compilar para publicar, define `SITIO_URL` con la dirección pública (por ejemplo `SITIO_URL=https://dxxxx.cloudfront.net npm run build`). De ahí salen la canónica, `hreflang`, `sitemap.xml`, `robots.txt` y la imagen para redes; sin ella apuntan a localhost y el build lo avisa.

También se generan solos: `/og.jpg` (imagen para redes, a partir de `src/assets/hero.jpg`), `/apple-touch-icon.png` (desde `public/favicon.svg`) y `/404.html`. El título de la pestaña y los textos de la 404 están en `interfaz` de `sitio.json`.

Pendiente (fase 5): S3 privado con CloudFront delante y despliegue automático con GitHub Actions al hacer `push` a `main`. Los detalles están en el [plan](portfolio-handoff/portfolio-handoff/PLAN.md#publicar-en-aws).
