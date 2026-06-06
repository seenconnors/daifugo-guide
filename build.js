/* build.js — copy the static site into dist/ for GitHub Pages.
   No bundling needed: the site is plain HTML/CSS/JS. This just
   assembles a clean, deployable folder and adds .nojekyll so
   Pages serves files/dirs starting with underscores untouched. */

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'dist');
const INCLUDE = ['index.html', 'css', 'js'];

function copy(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) copy(path.join(src, entry), path.join(dest, entry));
  } else {
    fs.copyFileSync(src, dest);
  }
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const item of INCLUDE) {
  const src = path.join(ROOT, item);
  if (fs.existsSync(src)) copy(src, path.join(OUT, item));
}
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log('Built static site -> dist/');
