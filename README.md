# CV Generator with JSON Resume

This project generates an HTML and PDF resume from JSON files. It includes English and Spanish versions, uses the [`jsonresume-theme-architects-portfolio`](https://www.npmjs.com/package/jsonresume-theme-architects-portfolio) theme to build the HTML, and uses Puppeteer to export it to PDF.

[Leer en español](#generador-de-cv-con-json-resume)

## Requirements

- [Node.js](https://nodejs.org/) 22.12 or later.
- npm.
- Git, if you want to version or publish the resume with GitHub Pages.

Check the installed versions with:

```bash
node --version
npm --version
git --version
```

## Main files

- `resume.json`: English resume content.
- `resume-es.json`: Spanish resume content.
- `resume.template.json`: annotated template with placeholders to start a resume from scratch.
- `print.css`: print styles applied when generating PDFs.
- `export-html.js`: loads the corresponding JSON file and generates the HTML.
- `export-pdf.js`: opens the HTML with Puppeteer, applies `print.css`, and generates an A4 PDF.
- `package.json`: project dependencies and available commands.

## Create or edit the resume

Edit `resume.json` for the English version or `resume-es.json` for the Spanish version. Both files follow the [JSON Resume](https://jsonresume.org/schema/) structure and organize the information into sections such as:

- `basics`: name, professional profile, contact details, location, and social profiles.
- `work`: work experience.
- `education`: education.
- `certificates`: certifications.
- `skills`: skills and technologies.
- `languages`: languages.
- `projects`: projects.
- `interests`: interests.

Dates should preferably use the ISO format:

```json
{
  "startDate": "2025-04-01",
  "endDate": "2026-05-31"
}
```

If a job or project is ongoing, you can omit `endDate`.

Before generating the resume, make sure the edited file contains valid JSON: properties and text must use double quotes, and there must be no comma after the last item in an object or array.

## Content guidelines

These guidelines follow the "Resumes and Cover Letters" guide from Harvard's Mignone Center for Career Success. A `resume.template.json` file with annotated placeholders is included as a starting point if you want to write your resume from scratch.

- Start every `highlights` entry with a strong action verb (e.g. "Led", "Built", "Reduced") instead of describing a duty.
- Do not use personal pronouns ("I", "my"). Write each highlight as a phrase, not a full sentence: "Led a team of 9 engineers...", not "I led a team...".
- Quantify results whenever possible (percentages, time saved, users served, revenue impact).
- List entries within `work`, `education`, and `projects` in reverse chronological order (most recent first) and avoid gaps between dates.
- Do not include a photo, age, or gender anywhere in the resume.
- Aim for one page; two pages at most for very senior profiles. Being selective about which highlights and projects to include matters more than listing everything.

## Install dependencies

Run this command from the project root:

```bash
npm ci
```

This installs the exact dependency versions recorded in `package-lock.json`. Installing Puppeteer may also download the browser required to generate PDFs.

## Generate HTML

Generate the English version with:

```bash
npm run html
```

The output is `cv.html`.

Generate the Spanish version with:

```bash
npm run html:es
```

The output is `cv-es.html`. In addition to using the content from `resume-es.json`, this command translates the known section titles and month names produced by the theme.

The generated HTML files are standalone and can be opened directly in a browser.

### Generate HTML from a custom resume file

To maintain multiple resume variants—for example, one for backend roles and another for frontend roles—pass the JSON filename to the generic command:

```bash
npm run html:file -- resume-backend.json
```

When the input follows the `resume-*.json` convention, the output uses the corresponding `cv-*.html` name. The example above generates `cv-backend.html`.

You can also specify an explicit output filename as the second argument:

```bash
npm run html:file -- candidate.json custom-resume.html
```

To apply the built-in Spanish localization for section titles and month names, add `--es`:

```bash
npm run html:file -- resume-backend-es.json cv-backend-es.html --es
```

## Generate PDF

The PDF is generated from an existing HTML file. You must therefore run the HTML command for the same language first.

English version:

```bash
npm run html
npm run pdf
```

The output is `cv.pdf`.

Spanish version:

```bash
npm run html:es
npm run pdf:es
```

The output is `cv-es.pdf`.

If you run a PDF command without generating its HTML first, the process will fail with an error indicating that the input file is missing.

### Generate PDF from a custom HTML file

Pass the corresponding HTML filename to the generic PDF command:

```bash
npm run pdf:file -- cv-backend.html
```

This generates `cv-backend.pdf`. To choose a different output filename, provide it as the second argument:

```bash
npm run pdf:file -- custom-resume.html jhon-doe-backend.pdf
```

Each resume variant is generated independently, so you can repeat these commands for as many JSON files and roles as needed.

## Customize the appearance

The base HTML appearance comes from the `jsonresume-theme-architects-portfolio` package. To replace the theme or change how the web version is generated, review `export-html.js` and the corresponding dependency in `package.json`.

PDF-specific visual changes are made in `print.css`. It controls details such as:

- Typography and font sizes.
- Colors, borders, and spacing.
- Margins and page size.
- Page breaks and section layout.
- The number of columns used for skills and other blocks.

After changing `print.css`, you do not need to regenerate the HTML unless its content has changed. Run `npm run pdf` or `npm run pdf:es` again.

Technical export settings such as the A4 format, margins, viewport, and transformations performed before printing are defined in `export-pdf.js`.

## Generated files

| Command | Input | Output |
| --- | --- | --- |
| `npm run html` | `resume.json` | `cv.html` |
| `npm run html:es` | `resume-es.json` | `cv-es.html` |
| `npm run html:file -- resume-name.json` | Custom JSON file | Inferred or explicitly named HTML file |
| `npm run pdf` | `cv.html` + `print.css` | `cv.pdf` |
| `npm run pdf:es` | `cv-es.html` + `print.css` | `cv-es.pdf` |
| `npm run pdf:file -- cv-name.html` | Custom HTML + `print.css` | Inferred or explicitly named PDF file |

## Publish the resume with GitHub Pages

GitHub Pages looks for an entry file named `index.html`. First generate the language you want to publish, then copy it to that filename.

To publish the English version:

```bash
npm run html
```

On PowerShell:

```powershell
Copy-Item cv.html index.html
```

On macOS or Linux:

```bash
cp cv.html index.html
```

To publish the Spanish version:

```bash
npm run html:es
```

On PowerShell:

```powershell
Copy-Item cv-es.html index.html
```

On macOS or Linux:

```bash
cp cv-es.html index.html
```

Only one version can be used as `index.html`; choose the one you want as the home page. You can also keep and publish `cv.html` and `cv-es.html` so that each version remains accessible through its filename.

### Push the files to the repository

With the Git repository and GitHub remote already configured, run:

```bash
git add index.html README.md
git commit -m "Publish resume with GitHub Pages"
git push origin main
```

To publish both original language files as well:

```bash
git add index.html cv.html cv-es.html README.md
git commit -m "Publish resume versions"
git push origin main
```

### Enable GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings**.
3. Select **Pages** from the sidebar.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the **main** branch and the **/ (root)** folder.
6. Save the configuration and wait for GitHub to finish the deployment.

The page will normally be available at:

```text
https://username.github.io/repository/
```

If the repository is named `username.github.io`, the address will be `https://username.github.io/`.

### Update the published resume

Whenever the content changes:

1. Update `resume.json` or `resume-es.json`.
2. Generate the corresponding HTML again.
3. Copy that file over `index.html`.
4. Commit and push the changes:

```bash
git add index.html
git commit -m "Update published resume"
git push origin main
```

GitHub Pages will publish the new version after processing the change.

---

# Generador de CV con JSON Resume

[Read in English](#cv-generator-with-json-resume)

Este proyecto genera un currículum en HTML y PDF a partir de archivos JSON. Incluye versiones en inglés y español, utiliza el tema [`jsonresume-theme-architects-portfolio`](https://www.npmjs.com/package/jsonresume-theme-architects-portfolio) para construir el HTML y Puppeteer para exportarlo a PDF.

## Requisitos

- [Node.js](https://nodejs.org/) 22.12 o superior.
- npm.
- Git, si se quiere versionar o publicar el CV en GitHub Pages.

Puedes comprobar las versiones instaladas con:

```bash
node --version
npm --version
git --version
```

## Archivos principales

- `resume.json`: contenido del currículum en inglés.
- `resume-es.json`: contenido del currículum en español.
- `resume.template.json`: plantilla anotada con placeholders para empezar un currículum desde cero.
- `print.css`: estilos de impresión aplicados al generar los PDF.
- `export-html.js`: carga el JSON correspondiente y genera el HTML.
- `export-pdf.js`: abre el HTML con Puppeteer, aplica `print.css` y genera el PDF en formato A4.
- `package.json`: contiene las dependencias y los comandos disponibles.

## Crear o modificar el currículum

Edita `resume.json` para la versión inglesa o `resume-es.json` para la versión española. Ambos archivos siguen la estructura de [JSON Resume](https://jsonresume.org/schema/) y organizan la información en secciones como:

- `basics`: nombre, perfil profesional, contacto, ubicación y redes.
- `work`: experiencia laboral.
- `education`: educación.
- `certificates`: certificaciones.
- `skills`: habilidades y tecnologías.
- `languages`: idiomas.
- `projects`: proyectos.
- `interests`: intereses.

Las fechas deben escribirse preferentemente en formato ISO:

```json
{
  "startDate": "2025-04-01",
  "endDate": "2026-05-31"
}
```

Si un trabajo o proyecto continúa actualmente, se puede omitir `endDate`.

Antes de generar el CV, asegúrate de que el archivo editado sea JSON válido: las propiedades y textos deben usar comillas dobles, y no debe haber una coma después del último elemento de un objeto o lista.

## Recomendaciones de contenido

Estas recomendaciones siguen la guía "Resumes and Cover Letters" del Mignone Center for Career Success de Harvard. Se incluye un archivo `resume.template.json` con placeholders anotados como punto de partida si querés escribir tu currículum desde cero.

- Empezá cada elemento de `highlights` con un verbo de acción fuerte (por ejemplo "Lideré", "Construí", "Reduje") en lugar de describir una responsabilidad.
- Redactá cada highlight como una frase de logro, no como una oración narrativa completa: usá el verbo conjugado directamente ("Lideré un equipo de 9 ingenieros..."), sin agregar el pronombre explícito "Yo".
- Cuantificá los resultados siempre que sea posible (porcentajes, tiempo ahorrado, usuarios alcanzados, impacto en ingresos).
- Ordená las entradas de `work`, `education` y `projects` de forma cronológica inversa (la más reciente primero) y evitá huecos entre fechas.
- No incluyas foto, edad ni género en ningún lugar del currículum.
- Apuntá a una página; dos como máximo para perfiles muy senior. Elegir bien qué logros y proyectos incluir importa más que listarlos todos.

## Instalar las dependencias

Desde la carpeta raíz del proyecto, ejecuta:

```bash
npm ci
```

Este comando instala las versiones registradas en `package-lock.json`. La instalación de Puppeteer también puede descargar el navegador necesario para crear los PDF.

## Generar el HTML

Para generar la versión inglesa:

```bash
npm run html
```

El resultado será `cv.html`.

Para generar la versión española:

```bash
npm run html:es
```

El resultado será `cv-es.html`. Además del contenido de `resume-es.json`, este comando traduce al español los títulos y meses conocidos que entrega el tema.

Los archivos HTML generados son independientes y se pueden abrir directamente en un navegador.

### Generar HTML desde un currículum personalizado

Para mantener múltiples variantes del currículum —por ejemplo, una para roles backend y otra para frontend— pasa el nombre del archivo JSON al comando genérico:

```bash
npm run html:file -- resume-backend.json
```

Cuando la entrada sigue la convención `resume-*.json`, la salida utiliza el nombre correspondiente `cv-*.html`. El ejemplo anterior genera `cv-backend.html`.

También puedes indicar un nombre de salida explícito como segundo argumento:

```bash
npm run html:file -- candidate.json custom-resume.html
```

Para aplicar la localización incorporada de títulos y meses al español, agrega `--es`:

```bash
npm run html:file -- resume-backend-es.json cv-backend-es.html --es
```

## Generar el PDF

El PDF se genera desde el HTML existente. Por este motivo, primero debes ejecutar el comando HTML del mismo idioma.

Versión inglesa:

```bash
npm run html
npm run pdf
```

El resultado será `cv.pdf`.

Versión española:

```bash
npm run html:es
npm run pdf:es
```

El resultado será `cv-es.pdf`.

Si se ejecuta un comando PDF sin haber generado antes su HTML, el proceso terminará con un error indicando que falta el archivo de entrada.

### Generar PDF desde un HTML personalizado

Pasa el nombre del archivo HTML correspondiente al comando genérico de PDF:

```bash
npm run pdf:file -- cv-backend.html
```

Esto genera `cv-backend.pdf`. Para elegir otro nombre de salida, indícalo como segundo argumento:

```bash
npm run pdf:file -- custom-resume.html jhon-doe-backend.pdf
```

Cada variante se genera de forma independiente, por lo que puedes repetir estos comandos para tantos archivos JSON y roles como necesites.

## Personalizar la apariencia

La apariencia base del HTML proviene del paquete `jsonresume-theme-architects-portfolio`. Para cambiar el tema utilizado o modificar la generación web, revisa `export-html.js` y la dependencia correspondiente en `package.json`.

Los ajustes visuales del PDF se realizan en `print.css`. Allí se pueden modificar, entre otros detalles:

- Tipografía y tamaños de texto.
- Colores, bordes y espaciado.
- Márgenes y tamaño de página.
- Saltos de página y distribución de las secciones.
- Cantidad de columnas para habilidades y otros bloques.

Después de cambiar `print.css`, no es necesario regenerar el HTML si su contenido no cambió; basta con volver a ejecutar `npm run pdf` o `npm run pdf:es`.

Los parámetros técnicos de la exportación, como el formato A4, los márgenes, el viewport y las transformaciones previas a imprimir, están definidos en `export-pdf.js`.

## Archivos generados

| Comando | Entrada | Salida |
| --- | --- | --- |
| `npm run html` | `resume.json` | `cv.html` |
| `npm run html:es` | `resume-es.json` | `cv-es.html` |
| `npm run html:file -- resume-name.json` | Archivo JSON personalizado | HTML inferido o nombrado explícitamente |
| `npm run pdf` | `cv.html` + `print.css` | `cv.pdf` |
| `npm run pdf:es` | `cv-es.html` + `print.css` | `cv-es.pdf` |
| `npm run pdf:file -- cv-name.html` | HTML personalizado + `print.css` | PDF inferido o nombrado explícitamente |

## Publicar el CV en GitHub Pages

GitHub Pages busca un archivo de entrada llamado `index.html`. Genera primero el idioma que quieras publicar y cópialo con ese nombre.

Para publicar la versión inglesa:

```bash
npm run html
```

En PowerShell:

```powershell
Copy-Item cv.html index.html
```

En macOS o Linux:

```bash
cp cv.html index.html
```

Para publicar la versión española:

```bash
npm run html:es
```

En PowerShell:

```powershell
Copy-Item cv-es.html index.html
```

En macOS o Linux:

```bash
cp cv-es.html index.html
```

Solo una de las dos versiones debe ocupar `index.html`; elige la que quieras mostrar como página principal. Puedes conservar y subir también `cv.html` y `cv-es.html` para acceder a ellos mediante sus nombres de archivo.

### Subir los archivos al repositorio

Con el repositorio Git y el remoto de GitHub ya configurados, ejecuta:

```bash
git add index.html README.md
git commit -m "Publicar CV en GitHub Pages"
git push origin main
```

Si también quieres publicar las dos versiones con sus nombres originales:

```bash
git add index.html cv.html cv-es.html README.md
git commit -m "Publicar versiones del CV"
git push origin main
```

### Activar GitHub Pages

1. Abre el repositorio en GitHub.
2. Entra en **Settings**.
3. Selecciona **Pages** en el menú lateral.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama **main** y la carpeta **/ (root)**.
6. Guarda la configuración y espera a que GitHub complete el despliegue.

La página quedará disponible normalmente en:

```text
https://usuario.github.io/repositorio/
```

Si el repositorio se llama `usuario.github.io`, la dirección será directamente `https://usuario.github.io/`.

### Actualizar el CV publicado

Cada vez que cambies el contenido:

1. Actualiza `resume.json` o `resume-es.json`.
2. Vuelve a generar el HTML correspondiente.
3. Copia ese archivo sobre `index.html`.
4. Confirma y sube los cambios:

```bash
git add index.html
git commit -m "Actualizar CV publicado"
git push origin main
```

GitHub Pages publicará la nueva versión después de procesar el cambio.
