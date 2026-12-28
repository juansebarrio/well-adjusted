# Informe: cambios después del lanzamiento (feedback de lectoras)

## Redirects

Están en `vercel.json`. Los tres primeros son los cambios de URL; los dos últimos son consecuencia de ocultar los proyectos "Coming".

| Desde | Hacia | Código |
| --- | --- | --- |
| `/the-thinking` | `/about` | 301 |
| `/read-something` | `/essays` | 301 |
| `/read-something/:slug` (los tres ensayos) | `/essays/:slug` | 301 |
| `/projects/dinner-with-strangers` | `/projects` | 302 |
| `/projects/the-unsent-letters-archive` | `/projects` | 302 |

Los dos últimos no los pediste. Esas dos páginas existían y estaban en el sitemap; al ocultar los proyectos habrían quedado en 404. Les puse 302 (temporal) y no 301, porque vuelven cuando los proyectos estén listos y un 301 queda guardado en los navegadores. Cuando un proyecto pase a `live` hay que borrar su línea.

Los tres primeros también están en `astro.config.mjs` para que anden en local. Ahí no devuelven 301: son páginas que redirigen solas.

## Qué cambió, punto por punto

1. **Home, bloque superior.** Tagline nueva con el marcador sobre "Somebody has to translate.", lede, párrafo en cuerpo de texto, línea en mono con "institute" entre comillas tipográficas y byline en itálica. La pregunta se eliminó. Filed, Received y "Notice no. 0001…" quedan igual. Caption de la mascota: "fig. 1 — bb., intern." en todas las páginas.
2. **Menú y rutas.** About, Projects, Essays, Say hello. `/about`, `/essays`, `/essays/[slug]`. Canonical, `og:url`, sitemap y links internos siguen a las rutas nuevas.
3. **Sign-up.** "Get new essays by email" y "New essays, straight to your inbox." en la home y al pie de los ensayos. El checkbox y el label quedan.
4. **Home, proyectos.** Header "Projects", sin números de Specimen ni "Specimens 01–03", link "All projects →". Los proyectos `coming` no se muestran.
5. **Home, ensayos.** Header "Essays", "Latest essays.", sin los labels "Bulletin No. 001", link "All essays →".
6. **/projects.** Título "Projects", intro nueva, sin números.
7. **The Letter Office.** Copy nuevo completo, panel "Sign up", bloque "About your address", sin "Specimen 01" ni indicador Live en la página, "← All projects", meta description con el deck.
8. **Página de llegada.** `/projects/the-letter-office/thanks`, con `noindex`, fuera del sitemap y sin links desde el sitio.
9. **Say hello.** Sin el bloque "Field 03 — Correspondence" ni avisos. El mail se muestra solo si `CONTACT_EMAIL` está cargada.
10. **Imagen OG.** Se genera en cada build con la tagline nueva; el `og:image:alt` también.

## Decisiones que tomé y conviene que revises

- **En /projects queda un solo proyecto.** Filtré por `status: coming`, y eso oculta los seis que están así, no solo los dos que nombraste: también The Wrong Number Club, The Unfinished Business Club, The Museum of Things We Can't Throw Away y The Annual Gathering. La intro dice "Some are live. Some are coming." y en la página no se ve ninguno "coming".
- **La tarjeta de The Letter Office conserva el punto lima "Live"** en la home y en /projects. Lo saqué solo de su página, como pediste.
- **"Things the Institute runs, or intends to."** sigue como bajada de la sección de proyectos en la home, con su nota. No estaba en tu lista.
- **Meta description por defecto**: usaba el lede viejo ("An institute of one, investigating…"). Ahora usa el lede nuevo. La de /projects usa su intro nueva.
- **Pie de ensayos**: para que el título y el texto nuevos se vean ahí, el bloque pasó de la versión compacta a la completa. El label sigue siendo "Field 01 — Enrolment · The next one arrives by email".
- **Panel "Sign up" sin formulario**: si `LETTER_OFFICE_FORM_URL` no está cargada, se ve "Sign up" como label y el aviso en óxido, sin panel ni botón.
- **`TALLY_CONTACT_URL` ya no existe**: nada la lee. Si está cargada en Vercel se puede borrar.
- **El índice de ensayos** sigue titulado "Read something" y con los labels "Bulletin No. 001", como pediste. Queda distinto del menú, que dice "Essays".

## Cosas a mirar antes de dar por cerrado

- **Say hello depende de `CONTACT_EMAIL`.** Sin la variable la página muestra el título "Write to the Institute…" y ninguna forma de contacto. En producción está cargada y el mail se ve como link; conviene no borrarla, porque el bloque de dirección de The Letter Office dice "Email me and I'll delete it."
- **El precio.** La página ahora dice "$25 for the year". El formulario es un Google Form, que no cobra: el pago y el destino a `/thanks` los configura la clienta.
- **Botón "Enrol me" y la línea "Opens Substack…"** no cambiaron; no estaban en la lista.
- **Imagen OG en redes.** Las plataformas guardan la imagen vieja en caché por un tiempo. Un link ya compartido puede seguir mostrando "No one gets along." hasta que la refresquen.

## Verificación

- **Páginas a 390 y 1440** (home, /projects, /projects/the-letter-office, /thanks, /essays, /essays/the-serial-migrant, /about, /say-hello): sin scroll horizontal a 360, menú en una línea, axe sin violaciones.
- **Sitemap**: las nueve rutas nuevas, ninguna vieja, sin `/thanks`.
- **Lighthouse móvil en la home** (build de producción, local): 100 en performance, accesibilidad, best practices y SEO.
- **Textos viejos**: ninguna página publicada contiene "read-something", "the-thinking", "Specimen", "resident", "No one gets along" ni "Field 03".
- **Redirects, comprobados en `welladjustedbb.com` después del merge** (28 de diciembre):
  - `/the-thinking` → 301 a `/about`
  - `/read-something` → 301 a `/essays`
  - `/read-something/the-serial-migrant`, `/adjustment-and-other-suspicious-virtues` y `/the-family-group-chat` → 301 a su `/essays/…`
  - `/projects/dinner-with-strangers` y `/projects/the-unsent-letters-archive` → 302 a `/projects`
- **En producción** responden 200 la home, `/about`, `/essays`, `/essays/the-serial-migrant`, `/projects`, `/projects/the-letter-office`, `/projects/the-letter-office/thanks` (con `noindex`), `/say-hello`, el sitemap y `og.png`.

## Capturas

`home`, `projects`, `the-letter-office`, `the-letter-office-thanks`, `essays`, `essay-002-field-report`, `about` y `say-hello`, a 390 y 1440. Las de The Letter Office están hechas con la URL del formulario de la clienta, para que se vea el panel. Se borraron `read-something-*.png`, reemplazadas por `essays-*.png`.
