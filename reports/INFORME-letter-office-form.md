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

**No tengo la URL del Google Form.** La variable no está cargada en Vercel, así que el preview y producción muestran el aviso, no el botón. Las capturas del panel están hechas con una URL de ejemplo.

Para activarlo: cargar `LETTER_OFFICE_FORM_URL` en Vercel (Production y Preview) y redeployar.

## Verificación

- **Página a 390 y 1440**, con formulario y sin formulario: sin scroll horizontal, axe sin violaciones.
- **Click**: abre la URL normalizada en pestaña nueva; la página original no navega.
- **Evento**: verificado en local, no en el preview. Dos motivos: Plausible solo se carga en producción (los previews no lo incluyen, por diseño) y `PLAUSIBLE_SRC` tampoco está cargada. Lo que probé: un build de producción con un script que hace de Plausible. Al hacer click sale un POST a `/api/event` con `{"n":"letter_office_signup","p":{"source":"letter-office"}}` y dominio `welladjustedbb.com`. Que el evento llegue al panel real de Plausible queda por comprobar cuando estén las dos variables.
- `astro check`: 0 errores.

## A tener en cuenta

- **El evento cambió de significado.** Con Tally se disparaba cuando el formulario se enviaba. Con Google Forms se dispara al hacer click en el botón: cuenta gente que abrió el formulario, no inscripciones. Google no avisa cuando alguien termina.
- **Propiedad nueva en Plausible**: hay que dar de alta `source` como custom property para verla en el panel.
- **Texto de la página.** El paso 1 dice "You fill in the form below." Con el botón el formulario ya no está abajo sino en otra pestaña. No lo toqué porque es copy.
- **La nota sobre la dirección postal** sigue diciendo que la guarda "the form provider". Ahora es Google; conviene que la clienta confirme el texto.

## Capturas

- `the-letter-office-390.png`, `the-letter-office-1440.png`: la página completa con el panel (URL de ejemplo).
- `detail-letter-office-form-…`: el panel.
- `detail-letter-office-no-form-…`: el aviso, que es lo que se ve hoy.
