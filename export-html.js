const fs = require('fs');
const path = require('path');
const theme = require('jsonresume-theme-architects-portfolio');

const rootDir = __dirname;
const isSpanish = process.argv.includes('-es') || process.argv.includes('--es');
const inputPath = path.join(rootDir, isSpanish ? 'resume-es.json' : 'resume.json');
const outputPath = path.join(rootDir, isSpanish ? 'cv-es.html' : 'cv.html');

const spanishHtmlReplacements = new Map([
  ['>Experience<', '>Experiencia<'],
  ['>Skills<', '>Habilidades<'],
  ['>Education<', '>Formación<'],
  ['>Projects<', '>Proyectos<'],
  ['>Certificates<', '>Certificaciones<'],
  ['>Languages<', '>Idiomas<'],
  ['>Interests<', '>Intereses<'],
]);

const spanishMonthReplacements = new Map([
  ['Jan', 'ene.'],
  ['Feb', 'feb.'],
  ['Mar', 'mar.'],
  ['Apr', 'abr.'],
  ['May', 'may.'],
  ['Jun', 'jun.'],
  ['Jul', 'jul.'],
  ['Aug', 'ago.'],
  ['Sep', 'sept.'],
  ['Oct', 'oct.'],
  ['Nov', 'nov.'],
  ['Dec', 'dic.'],
]);

function assertFileExists(filePath, label) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`${label} not found: ${filePath}`);
  }
}

function localizeHtmlToSpanish(html) {
  let localizedHtml = html;

  for (const [source, target] of spanishHtmlReplacements) {
    localizedHtml = localizedHtml.replaceAll(source, target);
  }

  for (const [source, target] of spanishMonthReplacements) {
    localizedHtml = localizedHtml.replace(
      new RegExp(`\\b${source}\\b`, 'g'),
      target,
    );
  }

  return localizedHtml;
}

function main() {
  assertFileExists(inputPath, 'Resume JSON');

  const resume = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  const html = isSpanish
    ? localizeHtmlToSpanish(theme.render(resume))
    : theme.render(resume);

  fs.writeFileSync(outputPath, html, 'utf8');
  console.log(`HTML generated: ${outputPath}`);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
