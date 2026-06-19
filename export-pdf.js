const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require('puppeteer');

const rootDir = __dirname;
const isSpanish = process.argv.includes('-es') || process.argv.includes('--es');
const positionalArgs = process.argv.slice(2).filter((argument) => !argument.startsWith('-'));
const defaultInputName = isSpanish ? 'cv-es.html' : 'cv.html';
const inputName = positionalArgs[0] || defaultInputName;
const parsedInputName = path.parse(inputName);
const outputName = positionalArgs[1] || path.join(parsedInputName.dir, `${parsedInputName.name}.pdf`);
const inputPath = path.resolve(rootDir, inputName);
const printCssPath = path.join(rootDir, 'print.css');
const outputPath = path.resolve(rootDir, outputName);

function assertFileExists(filePath, label) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`${label} not found: ${filePath}`);
  }
}

async function main() {
  assertFileExists(inputPath, 'Input HTML');
  assertFileExists(printCssPath, 'Print CSS');

  if (path.extname(inputPath).toLowerCase() !== '.html') {
    throw new Error(`PDF input must be an HTML file: ${inputPath}`);
  }

  if (path.extname(outputPath).toLowerCase() !== '.pdf') {
    throw new Error(`PDF output must use the .pdf extension: ${outputPath}`);
  }

  const browser = await puppeteer.launch({
    headless: 'new',
    timeout: 120000,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
    ],
  });

  try {
    const page = await browser.newPage();

    await page.setViewport({
      width: 1240,
      height: 1754,
      deviceScaleFactor: 1,
    });

    await page.goto(pathToFileURL(inputPath).href, {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });

    await page.addStyleTag({ path: printCssPath });
    await page.evaluate(() => {
      document.querySelectorAll('ul.sc-kcoZcm, ul.hoqTkU').forEach((list) => {
        const replacement = document.createElement('div');
        replacement.className = `${list.className} pdf-highlights`.trim();

        Array.from(list.querySelectorAll('li')).forEach((item) => {
          const line = document.createElement('div');
          line.className = 'pdf-highlight-line';
          line.textContent = item.textContent.trim();
          replacement.appendChild(line);
        });

        list.replaceWith(replacement);
      });
    });
    await page.emulateMediaType('print');
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      await new Promise((resolve) => requestAnimationFrame(resolve));
      await new Promise((resolve) => requestAnimationFrame(resolve));
    });

    await page.pdf({
      path: outputPath,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      tagged: false,
      margin: {
        top: '10mm',
        right: '10mm',
        bottom: '10mm',
        left: '10mm',
      },
    });

    console.log(`PDF generated: ${outputPath}`);
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
