# Informe: formulario de The Letter Office

## Qué cambió

- **Variable**: `TALLY_LETTER_OFFICE_URL` pasa a llamarse `LETTER_OFFICE_FORM_URL` en el código, `.env.example` y README. No queda ninguna referencia al nombre viejo. Los informes anteriores de `reports/` no lo mencionaban por nombre, así que no hubo nada que cambiar ahí.
- **Página** `/projects/the-letter-office`: donde iba el embed de Tally ahora hay un panel durazno con filete azul arriba, el label "Field 02 — The Letter Office · Enrolment", la línea en serif, el botón "Open the form →" y el microcopy.
- **Botón**: abre el formulario en pestaña nueva (`target="_blank"`, `rel="noopener"`). Para lectores de pantalla agrega "(opens in a new tab)".
- **Evento**: `letter_office_signup` con `{source: "letter-office"}` al hacer click.

## Cómo decide qué mostrar

Por el dominio de la URL:

| URL | Qué muestra |
| --- | --- |
| `docs.google.com/forms/…` | Panel con botón. Quita `usp` y deja `/viewform` limpio |
| `forms.gle/…` (link corto de Google) | Panel con botón, URL sin tocar |
| `tally.so/…` | El embed de antes, incrustado en la página |
| Cualquier otra URL http(s) | Panel con botón, URL sin tocar. El microcopy dice "Opens the form in a new tab." en vez de "Opens a Google Form." |
| Vacía, o algo que no es una URL http(s) | Aviso "Notice: the office has no form yet (LETTER_OFFICE_FORM_URL)." y ningún botón |

Ejemplos de normalización probados:

- `…/viewform?usp=sf_link` → `…/viewform`
- `…/viewform?usp=dialog&entry.1=x#frag` → `…/viewform?entry.1=x` (solo se quita `usp`; un campo precargado se conserva)
- `…/forms/d/ID/edit?usp=sharing` → `…/forms/d/ID/viewform`

## Lo que falta para verlo andando

**Falta cargar la variable en Vercel.** La URL del Google Form ya está (la mandó la clienta el 17/12): `https://docs.google.com/forms/d/e/1FAIpQLSdyFmRQ2hBMma-t4lexQsawtT_vpc81t7WGsQ9OARX3iCk4XQ/viewform`. Mientras `LETTER_OFFICE_FORM_URL` no esté cargada, el sitio muestra el aviso, no el botón. Un build local con esa URL arma el botón con ese mismo link. Las capturas del panel están hechas con una URL de ejemplo.

Para activarlo:

1. Cargar `LETTER_OFFICE_FORM_URL` en Vercel (Production y Preview) con la URL completa, con `https://` adelante. Sin el `https://` el sitio la toma como inválida y muestra el aviso.
2. Redeployar: es un valor de build.
3. Si en Vercel quedó cargada `TALLY_LETTER_OFFICE_URL`, ya no se lee y se puede borrar.

Producción hoy corre `main`, que todavía lee el nombre viejo. Al mergear este PR, producción pasa a leer `LETTER_OFFICE_FORM_URL`; si para entonces no está cargada, la página pública muestra el aviso.

## Verificación

- **Página a 390 y 1440**, con formulario y sin formulario: sin scroll horizontal, axe sin violaciones.
- **Click**: abre la URL normalizada en pestaña nueva; la página original no navega.
- **Evento**: verificado en local, no en el preview. Dos motivos: Plausible solo se carga en producción (los previews no lo incluyen, por diseño) y `PLAUSIBLE_SRC` tampoco está cargada. Lo que probé: un build de producción con un script que hace de Plausible. Al hacer click sale un POST a `/api/event` con `{"n":"letter_office_signup","p":{"source":"letter-office"}}` y dominio `welladjustedbb.com`. Que el evento llegue al panel real de Plausible queda por comprobar cuando estén las dos variables.
- `astro check`: 0 errores.

## A tener en cuenta

- **El evento cambió de significado.** Con Tally se disparaba cuando el formulario se enviaba. Con Google Forms se dispara al hacer click en el botón: cuenta gente que abrió el formulario, no inscripciones. Google no avisa cuando alguien termina. El número real de inscripciones es la cantidad de respuestas en el Google Form. Si en Plausible el goal ya existe con datos de antes, los números de un lado y del otro de este cambio no se pueden comparar.
- **Qué clicks cuenta.** Click normal y Enter con el teclado. No cuenta el click del medio ni "abrir en pestaña nueva" desde el menú contextual, así que el número queda apenas por debajo de las aperturas reales.
- **Propiedad nueva en Plausible**: hay que dar de alta `source` como custom property para verla en el panel.
- **Texto de la página.** El paso 1 dice "You fill in the form below." Con el botón el formulario ya no está abajo sino en otra pestaña. No lo toqué porque es copy.
- **La nota sobre la dirección postal** sigue diciendo que la guarda "the form provider". Ahora es Google; conviene que la clienta confirme el texto.

## Revisión del 18 de diciembre

Revisión del PR sobre el commit `c9e10f2`, que está al día con `main`.

- **Preview** (`well-adjusted-git-feat-letter-off-1e7f38-juansebarrios-projects.vercel.app/projects/the-letter-office`): deploy listo, responde 200. Muestra el label "Field 02 — The Letter Office · Enrolment" y el aviso "Notice: the office has no form yet (LETTER_OFFICE_FORM_URL)."; no hay botón. Confirma que la variable no está cargada para Preview.
- **Variables en Vercel**: no se pudieron listar desde acá (la cuenta conectada no tiene permiso para leerlas), así que Production queda sin confirmar. Se ve en Vercel → well-adjusted → Settings → Environment Variables.
- **Build local con una URL de ejemplo**, modo producción y un script que hace de Plausible, a 390 y 1440: sin scroll horizontal; el botón abre `…/viewform` sin `usp` en pestaña nueva, la página original no navega y la pestaña nueva no tiene acceso a la original; sale `letter_office_signup` con `{source: "letter-office"}`, una sola vez por click.
- `astro check`: 0 errores. No queda ninguna referencia a `TALLY_LETTER_OFFICE_URL` fuera de este informe.
- **Sigue sin probar**: el formulario real (no hay URL) y la llegada del evento al panel real de Plausible.

Casos raros de la normalización, ninguno bloquea:

- Una URL sin `https://` adelante se trata como inválida: aviso, sin botón.
- Un link de Google Forms que termina en `/formResponse` o `/preview` queda mal armado (`…/preview/viewform`). El link normal de "Enviar" termina en `/viewform` y anda bien.
- Un link de edición (`/forms/d/ID/edit`) se convierte en `/forms/d/ID/viewform`, que solo abre si el formulario está publicado y acepta respuestas.

## Capturas

- `the-letter-office-390.png`, `the-letter-office-1440.png`: la página completa con el panel (URL de ejemplo).
- `detail-letter-office-form-…`: el panel.
- `detail-letter-office-no-form-…`: el aviso, que es lo que se ve hoy.
