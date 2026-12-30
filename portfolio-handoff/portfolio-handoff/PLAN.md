# Portfolio de Roberto Ochoa: plan de construcción

Sitio personal de una sola página. Objetivo: que un reclutador entienda en un minuto quién es Roberto, qué ha construido y qué ha ganado, y que él pueda agregar un proyecto editando un solo archivo.

## Qué hay en esta carpeta

| Ruta | Para qué sirve |
|---|---|
| `diseno/escritorio.html` | Diseño final a 1280 px. **Es la fuente de verdad** de colores, medidas, SVG y transiciones. |
| `diseno/celular.html` | Diseño final a 390 px, probado en 360 y 430. |
| `diseno/capturas/` | Imágenes para comparar el resultado. No sacar medidas de aquí. |
| `contenido/sitio.json` | Todos los textos y datos: los 20 proyectos, en español e inglés. |
| `imagenes/` | Foto de portada (`hero.jpg`) y `proyectos/<id>/` con las imágenes de cada proyecto. |
| `infra/` | Función de CloudFront y flujo de GitHub Actions para publicar en AWS. |

Los HTML son maquetas con estilos en línea. Hay que copiar su apariencia, no su estructura de código.

## Decisiones

Por confirmar con Roberto antes de la fase 1. Si no responde, usar la propuesta.

| Tema | Propuesta |
|---|---|
| Tecnología | Astro con TypeScript, **salida estática** (sin servidor), CSS propio con variables, sin framework de UI |
| Idioma | **Decidido:** español en `/`, inglés en `/en/`, con botón visible en el menú para cambiar. No redirigir según el idioma del navegador |
| Publicación | AWS: S3 privado con CloudFront delante. Ver «Publicar en AWS» |
| ParkSync | Es un proyecto escolar en equipo. Confirmar el nombre y que se puede mostrar |

Los textos en inglés de `sitio.json` son un borrador: Roberto debe revisarlos.

## Contenido: agregar un proyecto

Todo sale de `sitio.json`. Ningún componente lleva nombres, textos ni números escritos a mano.

**Pasos para Roberto:**

1. Crear `proyectos/<id>/` en la carpeta de imágenes y poner ahí la portada.
2. Agregar un bloque a `proyectos` en `sitio.json`.
3. Hacer `git push`. El sitio se publica solo.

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
  "repo": "https://github.com/Roberto0611/mi-proyecto"
}
```

| Campo | Regla |
|---|---|
| `id` | Obligatorio y único. Es también el nombre de su carpeta de imágenes |
| `seccion` | `destacado` (panel grande), `tarjeta` (tarjeta chica) u `oculto` (no sale en proyectos, pero sí cuenta) |
| `texto` | Obligatorio en los dos idiomas si no está `oculto` |
| `evento` | Un texto, o `{es, en}` si cambia con el idioma |
| `lugar` | 1, 2 o 3. Si existe, el proyecto entra solo a la vitrina, aunque esté `oculto` |
| `portada` | Archivo dentro de `proyectos/<id>/`. Si falta, se usa `ilustracion`; si tampoco hay, una portada de color con el nombre |
| `color` | Opcional, solo para destacados: `marino`, `cielo`, `azul` o `amarillo`. Si falta, se alternan |
| `repo`, `demo` | Opcionales. Si faltan, no aparece el enlace |

**Se calcula solo, no se escribe:**

- La vitrina: proyectos con `lugar`, ordenados por lugar y luego por su orden en el archivo. Puede variar un poco del orden de las capturas y está bien.
- Los números de la portada y del subtítulo de la vitrina: `podios`, `primeros` y `proyectos`. Hoy deben dar 8, 4 y 20.

**Validación:** la compilación debe fallar con un mensaje claro si falta un campo obligatorio, se repite un `id` o no existe el archivo de portada.

**La página debe aguantar más contenido:** probar con 1, 4 y 7 destacados, con 1 a 9 tarjetas, con vitrinas de 5 y 11 premios, y con nombres largos.

## Imágenes

- Van en `src/assets/proyectos/<id>/`. Usar los `id` de `sitio.json`, que coinciden con las carpetas del JSON original de Roberto (`images/<id>/`).
- Roberto tiene más capturas en su carpeta `images/` (CoDriver, SensoLab, SafeEarth, Meteórica, Capital Life y otras). En la fase 1, pedirle que la copie completa y proponerle una portada por proyecto. Este paquete solo trae tres.
- Astro las convierte a AVIF o WebP en varios tamaños al compilar. Roberto pone el PNG o JPG original, sin optimizarlo a mano.
- Resolver el nombre que viene del JSON con `import.meta.glob`, para no tener que importar cada imagen.

## Diseño

**Idea:** Roberto está sentado sobre las nubes. La foto es una ventana en arco y la nieve de la foto se convierte en la página.

**Colores**

| Variable | Valor | Uso |
|---|---|---|
| `--marino` | `#0a1733` | Texto, vitrina, botón principal |
| `--nieve` | `#f5f8fd` | Fondo general |
| `--cielo` | `#8db8ff` | Portada, cierre, línea de tiempo |
| `--cielo-claro` | `#b9d3ff` | Nubes |
| `--hielo` | `#e1ecff` | Tarjetas de la línea de tiempo |
| `--monte` | `#5d8ff0` | Montañas del cierre |
| `--azul` | `#2450b8` | Acentos, enlaces, panel de SafeEarth |
| `--amarillo` | `#ffd95a` | Solo para lo importante: contacto, primeros lugares, HAVY |
| `--gris` | `#4d5a75` | Texto secundario sobre claro |
| `--gris-claro` | `#b3c2e0` | Texto secundario sobre marino |
| `--marino-suave` | `#172a55` | Tarjetas de segundo y tercer lugar |

**Letra:** Anton para nombre, títulos y números. Plus Jakarta Sans (400 a 800) para lo demás. Alojarlas en el propio sitio (por ejemplo con Fontsource), no desde Google.

**Secciones, en orden:** portada, habilidades, proyectos, vitrina, mi camino, cierre con contacto.

## Transiciones

Suaves, tipo Apple y poco cargadas. **Nada se mueve solo en bucle.** Todo responde al scroll, al cursor o a la carga.

- **Carga:** el nombre sube desde abajo y el resto aparece con un desvanecido corto.
- **Portada al salir:** la foto se acerca un poco, el cielo se aclara y la nieve sube.
- **Proyectos:** los cuatro paneles se apilan con `position: sticky`, cada uno un poco más abajo que el anterior.
- **Secciones:** entran con un deslizamiento corto.
- **Mi camino:** la línea se traza al bajar.
- **Cursor:** la imagen del panel hace zoom de 1.05.

Se usa CSS `animation-timeline` dentro de `@supports`. Donde no exista, el contenido debe verse completo y quieto. Respetar `prefers-reduced-motion`.

## Adaptación a pantallas

Una sola estructura HTML que se adapta. No duplicar la página para celular.

- **Hasta 700 px:** diseño de celular.
- **700 a 1100 px:** intermedio, sin maqueta. Conservar el orden del celular, con tarjetas a dos columnas.
- **Desde 1100 px:** diseño de escritorio, contenido centrado a 1280 px máximo y fondos de lado a lado.
- El nombre va en una línea en escritorio y en dos en celular. Usar tamaño fluido para que nunca se corte.
- Los paneles apilados deben caber en una laptop de 720 px de alto. Si la ventana es más baja que el panel, desactivar el apilado.

## Estructura sugerida

```
src/
  content/sitio.json
  assets/hero.jpg
  assets/proyectos/<id>/portada.*
  styles/            variables y estilos globales
  components/        Portada, Habilidades, PanelProyecto, TarjetaProyecto,
                     Vitrina, Camino, Cierre, Icono, Nube
  components/ilustraciones/   CoDriver, SafeEarth, Havy, Standby
  layouts/Base.astro
  pages/index.astro, pages/en/index.astro
```

Las ilustraciones e iconos son SVG en línea dentro de los HTML del diseño. Pasar cada uno a su componente.

## Fases

Terminar y revisar cada fase con Roberto antes de seguir.

1. **Base.** Proyecto Astro estático, variables, letras, esquema que valida `sitio.json`, imágenes por carpeta, números y vitrina calculados, y las dos rutas de idioma. Listo cuando compila, muestra todos los textos sin estilo final y agregar un proyecto de prueba funciona solo con el JSON y una imagen.
2. **Página quieta.** Todas las secciones en escritorio y celular, sin transiciones. Listo cuando coincide con las capturas a 1280 y 390 px.
3. **Transiciones.** Las de la lista de arriba. Listo cuando funciona en Chrome y Safari, y en Firefox se ve completa aunque sea sin efectos.
4. **Detalles.** Imágenes optimizadas, título y descripción, imagen para compartir en redes, ícono de pestaña, página 404, `sitemap` y `hreflang`.
5. **Publicar.** AWS con S3 y CloudFront, despliegue automático desde GitHub y un README corto que explique cómo agregar un proyecto.

## Publicar en AWS

`astro build` genera la carpeta `dist/` con HTML, CSS e imágenes. Eso es todo lo que se sube.

```
GitHub Actions  ->  S3 (privado)  ->  CloudFront (HTTPS, caché)  ->  visitante
```

**Por qué CloudFront y no solo S3:** el sitio web de S3 por sí solo no da HTTPS y obliga a dejar el bucket público.

**Configuración, una sola vez:**

1. Bucket S3 con el acceso público bloqueado. No activar el alojamiento web de S3.
2. Distribución de CloudFront con Origin Access Control hacia el bucket, redirección a HTTPS, compresión y `index.html` como objeto raíz.
3. Asociar `infra/cloudfront-index.js` al evento *viewer request*. Sin esta función, `/en/` da error, porque CloudFront solo resuelve `index.html` en la raíz.
4. Respuestas de error 403 y 404 hacia `/404.html` con código 404.
5. Rol de IAM para GitHub mediante OIDC, limitado a este repositorio y a su rama `main`. Permisos solo sobre este bucket y para invalidar esta distribución. **No guardar llaves de AWS en GitHub.**
6. Copiar `infra/deploy.yml` a `.github/workflows/` y definir en GitHub las variables `AWS_REGION`, `AWS_ROLE_ARN`, `S3_BUCKET` y `CLOUDFRONT_DISTRIBUTION_ID`.
7. Opcional: dominio propio. El certificado de ACM tiene que estar en `us-east-1`.

Usar la cuenta personal de AWS de Roberto, no la de Runa, y crear una alerta de presupuesto. Claude Code debe mostrar los comandos o la plantilla y esperar su visto bueno antes de crear recursos.

Como el resultado es estático, también se puede mover a Vercel, Netlify o GitHub Pages sin cambiar el código.

## Criterios de aceptación

- Agregar un proyecto solo requiere editar `sitio.json` y, si acaso, sumar una imagen. No se toca ningún componente.
- `dist/` funciona como archivos estáticos, sin servidor ni funciones propias.
- No hay desplazamiento horizontal ni texto cortado entre 320 y 1920 px.
- Se puede usar con teclado, con foco visible, y los botones miden al menos 44 px en celular.
- El texto cumple contraste AA y las imágenes tienen descripción.
- Lighthouse de 95 o más en celular en rendimiento, accesibilidad, buenas prácticas y SEO.
- Si `repo` es `null`, no aparece «Ver código».

## Cuidados

- **No subir al repositorio el JSON original de proyectos.** Incluye notas personales y datos internos de Runa. El sitio solo usa `contenido/sitio.json`.
- No agregar cifras de Runa ni nombres de sus plataformas internas.
- No inventar métricas, premios ni enlaces. Si falta un dato, preguntar.
- La cifra de mejora de CoDriver no coincide entre fuentes (37.4 % y 33.5 %). No publicarla hasta que Roberto la confirme.
- «8 podios» incluye una game jam y un reto de prototipado. No cambiarlo por «8 hackathons ganados».
