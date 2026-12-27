// Pre-render the display equations. GitHub Pages serves the generated
// HTML and local fonts directly, with no browser-side math JavaScript.
const fs = require('node:fs');
const path = require('node:path');
const katex = require('katex');

const root = path.resolve(__dirname, '..');
const equations = [
  { id: 'wasserstein', page: 'work/geometry-language/index.html' },
  { id: 'ntk', page: 'work/neural-foundations/index.html' },
  { id: 'lipschitz', page: 'work/neural-foundations/index.html' },
];
for (const equation of equations) {
  const page = path.join(root, equation.page);
  const tex = fs.readFileSync(path.join(root, `math/${equation.id}.tex`), 'utf8').trim();
  const html = katex.renderToString(tex, {
    displayMode: true,
    output: 'htmlAndMathml',
    throwOnError: true,
    strict: 'error',
    trust: false,
  });
  const source = fs.readFileSync(page, 'utf8');
  const marker = new RegExp(`<!-- ${equation.id}:start -->[\\s\\S]*?<!-- ${equation.id}:end -->`, 'g');
  if ([...source.matchAll(marker)].length !== 1) {
    throw new Error(`Expected one ${equation.id} equation placeholder.`);
  }
  fs.writeFileSync(page, source.replace(marker, () =>
    `<!-- ${equation.id}:start -->\n${html}\n<!-- ${equation.id}:end -->`));
}

const dist = path.join(path.dirname(require.resolve('katex/package.json')), 'dist');
const target = path.join(root, 'assets/vendor/katex');
fs.mkdirSync(path.join(target, 'fonts'), { recursive: true });
fs.copyFileSync(path.join(dist, 'katex.min.css'), path.join(target, 'katex.min.css'));
fs.copyFileSync(path.join(dist, '../LICENSE'), path.join(target, 'LICENSE'));
fs.cpSync(path.join(dist, 'fonts'), path.join(target, 'fonts'), { recursive: true });
console.log('Rendered the mathematical equations and copied local KaTeX assets.');
