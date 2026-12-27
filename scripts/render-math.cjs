// Pre-render the single display equation. GitHub Pages serves the generated
// HTML and local fonts directly, with no browser-side math JavaScript.
const fs = require('node:fs');
const path = require('node:path');
const katex = require('katex');

const root = path.resolve(__dirname, '..');
const page = path.join(root, 'work/geometry-language/index.html');
const tex = fs.readFileSync(path.join(root, 'math/wasserstein.tex'), 'utf8').trim();
const html = katex.renderToString(tex, {
  displayMode: true,
  output: 'htmlAndMathml',
  throwOnError: true,
  strict: 'error',
  trust: false,
});
const source = fs.readFileSync(page, 'utf8');
const marker = /<!-- wasserstein:start -->[\s\S]*?<!-- wasserstein:end -->/g;
if ([...source.matchAll(marker)].length !== 1) {
  throw new Error('Expected one Wasserstein equation placeholder.');
}
fs.writeFileSync(page, source.replace(marker, () =>
  `<!-- wasserstein:start -->\n${html}\n<!-- wasserstein:end -->`));

const dist = path.join(path.dirname(require.resolve('katex/package.json')), 'dist');
const target = path.join(root, 'assets/vendor/katex');
fs.mkdirSync(path.join(target, 'fonts'), { recursive: true });
fs.copyFileSync(path.join(dist, 'katex.min.css'), path.join(target, 'katex.min.css'));
fs.copyFileSync(path.join(dist, '../LICENSE'), path.join(target, 'LICENSE'));
fs.cpSync(path.join(dist, 'fonts'), path.join(target, 'fonts'), { recursive: true });
console.log('Rendered the Wasserstein definition and copied local KaTeX assets.');
