// Builds Tadesse_CV_short.pdf (in the repository root) from cv/cv-short.html.
//
//   node cv/build-short.js                 # dated today
//   node cv/build-short.js "March 1, 2027" # or with an explicit "updated" date
//
// Needs Playwright with Chromium, like build.js.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const here = __dirname;
const out = path.join(here, '..', 'Tadesse_CV_short.pdf');
const updated = process.argv[2] ||
  new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

const font = fs.readFileSync(path.join(here, 'fonts', 'lmroman10-regular.otf')).toString('base64');
const footer = `
  <style>
    @font-face { font-family: LMRf; src: url(data:font/otf;base64,${font}); }
    .f { font-family: LMRf, serif; font-size: 7.5pt; color: #8a8a8a; width: 100%;
         margin: 0 0.6in; display: flex; justify-content: space-between; }
    .f b { font-weight: 400; color: #2a6db6; }
  </style>
  <div class="f">
    <span>Birkneh T. Tadesse, short CV (updated ${updated})</span>
    <span>Page <span class="pageNumber"></span> of <b class="totalPages"></b></span>
  </div>`;

(async () => {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const page = await browser.newPage();
  await page.goto('file://' + path.join(here, 'cv-short.html'), { waitUntil: 'networkidle' });
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.pdf({
    path: out,
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: footer,
  });
  await browser.close();
  console.log('Wrote ' + out + ' (updated ' + updated + ')');

  // Point every short-CV link at a new ?v= so browsers fetch the new PDF instead of a cached one.
  const v = new Date().toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '-');
  const root = path.join(here, '..');
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory() && !e.name.startsWith('.') && e.name !== 'cv') return walk(p);
    if (!e.name.endsWith('.html')) return;
    const s = fs.readFileSync(p, 'utf8');
    const t = s.replace(/Tadesse_CV_short\.pdf(\?v=[^"]*)?"/g, 'Tadesse_CV_short.pdf?v=' + v + '"');
    if (t !== s) fs.writeFileSync(p, t);
  });
  walk(root);
})();
