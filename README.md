# well adjusted, bb.

La casa de "well adjusted, bb.": una revista independiente publicada por un instituto de una sola persona.
Astro estático + Tailwind + TypeScript. Sin CMS, sin base de datos, sin backend.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run check    # tipos
```

Requiere Node 22.23.4 o superior.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Ensayos | `content/essays/*.md` |
| Imágenes de los ensayos (exhibits) | `public/essays/<slug>/` |
| Proyectos (specimens) | `content/projects/*.md` |
| About (`/about`) | `content/pages/about.md` |
| Líneas de la home (lede, párrafo, línea en mono, byline, lema, nombre del instituto) | `content/pages/home.md` |
| Todo el resto del texto de interfaz | `src/copy.ts` (los borradores llevan `// DRAFT`) |
| Variables y constantes | `src/config.ts` |
| Colores, tipografía, componentes visuales | `src/styles/global.css` |

El nombre del archivo es el slug de la URL: `content/essays/mi-ensayo.md` → `/essays/mi-ensayo`.

## Agregar un ensayo

Un archivo nuevo en `content/essays/`. Cada ensayo se publica completo en `/essays/[slug]`
y aparece en el índice y en la home (los tres primeros por `order`).

```md
---
title: "How Many Times Can a Person Start Over Before It Becomes a Personality Disorder?"
deck: "A field report on migration, reinvention, and the administrative burden of having a self."
kind: "Field Report"
number: "002"
form: "WA-7/E"
filedUnder: "migration, reinvention, paperwork"
readingTime: "14 minutes"
status: final
order: 2
---

El texto, en Markdown.

Una nota se escribe así.[^1]

<figure class="exhibit"><img src="/essays/mi-ensayo/image1.png" alt="" loading="lazy"><figcaption>Exhibit A</figcaption></figure>

[^1]: **Un título opcional en negrita.** El texto de la nota.
```

| Campo | Qué es |
| --- | --- |
| `title` | Título |
| `deck` | Bajada, una línea |
| `kind` | `Bulletin`, `Field Report` o `Case Study`. Con `number` forma el rótulo: "Field Report No. 002" |
| `number` | Entre comillas, para que `"002"` conserve los ceros |
| `form` | Referencia del formulario: `WA-7/E` |
| `filedUnder` | "Filed under" |
| `readingTime` | Texto libre: `14 minutes` |
| `status` | `final` = publicado. `draft` (o sin el campo) = se ve en local y en previews, nunca en producción |
| `order` | Orden en el índice y en la home, de menor a mayor |

Las comillas y apóstrofes rectos se convierten solos en tipográficos.

**Notas.** `[^1]` en el texto y `[^1]: …` al final. En escritorio aparecen al margen al pasar el cursor
o con el foco del teclado; en móvil y al pie del ensayo salen como lista numerada.

**Pull quote.** Una cita con `>` sale grande y con el marcador lima. Los tres ensayos actuales no usan ninguna.

**Exhibits.** Son los `<figure class="exhibit">` que la autora coloca a mano. Para agregar imágenes:

1. Copiar los archivos a `public/essays/<slug>/`.
2. Correr `node scripts/optimize-images.mjs`. Limita el ancho a 1200 px, recomprime el archivo con el mismo nombre
   y genera un `.webp` al lado. Se puede correr de nuevo sin problema: saltea lo que ya está hecho.
3. Commitear las dos versiones de cada imagen.

El sitio arma solo el `<picture>` (webp con el original de respaldo) y le pone ancho y alto.
Si una imagen referenciada no existe, el build falla y dice cuál.

Los comentarios HTML (`<!-- … -->`) quedan en el archivo y no se publican.

## Agregar un proyecto

Un archivo nuevo en `content/projects/`.

```md
---
title: Dinner With Strangers
status: coming
order: 2
---
```

| Campo | Obligatorio | Qué es |
| --- | --- | --- |
| `title` | sí | Nombre |
| `status` | sí | `live` = se muestra. `coming` = oculto en todo el sitio hasta que esté listo |
| `blurb` | no | La descripción de una línea. Sale en la tarjeta (home y `/projects`), como bajada de la página y como descripción para buscadores |
| `cta` | no | Texto del link de la tarjeta |
| `order` | no | Orden en la grilla. Los tres primeros salen en la home |
| `page` | no | `false` = aparece en la grilla pero no tiene página propia |

Un proyecto `coming` no aparece en la home, ni en `/projects`, ni tiene página, ni entra al sitemap.
Para publicarlo: cambiar a `status: live`, agregar `blurb` y `cta`, y escribir el cuerpo en Markdown.
Si el proyecto es Dinner With Strangers o The Unsent Letters Archive, además hay que borrar su línea de `redirects`
en `vercel.json`: mientras están ocultos, sus direcciones viejas llevan a `/projects`.

El panel de inscripción, la nota sobre la dirección postal y la página `/projects/the-letter-office/thanks`
están atados a `the-letter-office` (`src/pages/projects/[slug].astro`). Si otro proyecto necesita formulario, se agrega ahí.

`/projects/the-letter-office/thanks` es la página de llegada después del pago. No está enlazada, lleva `noindex` y no entra al sitemap.

## About y home

`content/pages/about.md` es la página `/about`. `portrait` es la imagen que va al costado.
La última línea en cursiva del texto no se repite: la página cierra con esa frase en mono (`about.closing` en `src/copy.ts`).

`content/pages/home.md` tiene las líneas de la home: `lede`, `intro` (el párrafo), `run_by` (la línea en mono), `byline`, `motto` e `institute_name`.
La tagline está en `src/copy.ts` (`site.tagline` y `site.taglineMarked`), porque también la usa la imagen para compartir.
El nombre del instituto también sale en el pie de todas las páginas.

## Variables de entorno

Se cargan en Vercel → Settings → Environment Variables (y en `.env` para local; ver `.env.example`).
Todas son opcionales: si falta una, su bloque muestra un aviso en mono en vez de romperse (salvo `CONTACT_EMAIL`, que simplemente no muestra nada).

| Variable | Para qué | Ejemplo |
| --- | --- | --- |
| `SUBSTACK_URL` | Raíz de la publicación. El enrolment abre `{SUBSTACK_URL}/subscribe?email=…` | `https://algo.substack.com` |
| `INSTAGRAM_URL` | Link del pie | `https://instagram.com/…` |
| `CONTACT_EMAIL` | Mail en `/say-hello`. Sin esta variable la página no muestra ninguna dirección ni aviso | `hola@…` |
| `LETTER_OFFICE_FORM_URL` | Formulario de The Letter Office. Cualquier URL de formulario | `https://docs.google.com/forms/d/e/…/viewform` |
| `PLAUSIBLE_SRC` | Script de Plausible. Solo se carga en producción | `https://plausible.io/js/script.js` |

Son valores de build: después de cambiarlos hay que redeployar.

`LETTER_OFFICE_FORM_URL` decide sola cómo se muestra el formulario, según el dominio:

- **Google Forms** (`docs.google.com/forms`): un panel con el botón "Open the form →", que abre el formulario en una pestaña nueva. La URL se limpia sola: se quita `usp` y queda en `/viewform`.
- **Tally** (`tally.so`): el formulario va incrustado en la página.
- **Cualquier otra URL**: el mismo panel con botón, sin tocar la URL.
- **Vacía o inválida**: aviso en óxido y ningún botón.

Dos constantes en `src/config.ts`:

- `MASTHEAD_LOWERCASE`: `true` = "well adjusted, bb.". En `false` vuelve a mayúscula inicial.
- `ENROLMENT_MODE`: `'custom'` (formulario propio) o `'embed'` (iframe oficial de Substack, listo y apagado).

## Enrolment

El formulario es un `GET` plano hacia `{SUBSTACK_URL}/subscribe` con el campo `email`, en la misma pestaña.
Funciona sin JavaScript. No hay backend y no se guarda nada en este sitio.

## Analítica (Plausible)

Sitio `welladjustedbb.com`, el que ya existe. El script solo se incluye cuando `VERCEL_ENV=production`
y `PLAUSIBLE_SRC` está definida: los previews no cuentan visitas.

Goals a crear a mano en Plausible → Site settings → Goals → Add goal → Custom event:

| Goal | Propiedades | Cuándo se dispara |
| --- | --- | --- |
| `enrol_click` | `page` | Se envía el formulario de enrolment |
| `project_open` | `slug` | Click en una tarjeta de proyecto |
| `essay_open` | `slug`, `destination` (hoy siempre `site`) | Click en un ensayo, desde el índice o desde la home |
| `letter_office_signup` | `source` (`letter-office`) | Click en "Open the form" de The Letter Office. Si el formulario es de Tally, cuando Tally avisa que se envió |
| `contact_open` | ninguna | Click en el mail de `/say-hello` |

Para ver las propiedades en el panel hay que darlas de alta en Site settings → Custom properties:
`page`, `slug`, `destination`, `source`. Ningún evento lleva contenido, mails ni direcciones.

## Borradores

`status: draft` en un ensayo: se ve en `npm run dev` y en los previews de Vercel, con una etiqueta y `noindex`.
En producción no existe: ni en el índice, ni la página, ni en el sitemap.

Los previews además sirven un `robots.txt` que bloquea todo. Producción lo abre y publica el sitemap.

## Deploy

Vercel, proyecto `well-adjusted`. `main` es producción y despliega solo; cada rama y cada PR tienen su preview.
El dominio es `welladjustedbb.com`.

## Redirects

Están en `vercel.json`, que responde antes de servir cualquier archivo. Toda dirección que cambie necesita el suyo.

| Desde | Hacia | Código |
| --- | --- | --- |
| `/the-thinking` | `/about` | 301 |
| `/read-something` | `/essays` | 301 |
| `/read-something/:slug` | `/essays/:slug` | 301 |
| `/projects/dinner-with-strangers` | `/projects` | 302, mientras el proyecto esté oculto |
| `/projects/the-unsent-letters-archive` | `/projects` | 302, mientras el proyecto esté oculto |

Los tres primeros también están en `astro.config.mjs`, para que anden en local (`npm run dev` y `npm run preview`).
Ahí no devuelven 301: son páginas que redirigen solas.

## Lanzamiento

El sitio está publicado en `welladjustedbb.com` desde diciembre de 2026. bb quedó en `bb.welladjustedbb.com`, en su propio proyecto de Vercel.

Pendiente después del lanzamiento:

1. Cargar en Vercel las variables de entorno que falten y redeployar `main`.
2. Crear los goals de Plausible de la tabla de arriba.

## Capturas

`reports/`: las páginas y los tres ensayos a 390 y 1440 px, más `INFORME.md`.
