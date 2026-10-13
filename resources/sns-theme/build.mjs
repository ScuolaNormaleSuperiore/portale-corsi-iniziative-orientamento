import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import * as sass from 'sass';
import {build as esbuild} from 'esbuild';

const root = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(root, '../..');
const publicCss = path.join(repoRoot, 'public/sns/css');
const publicJs = path.join(repoRoot, 'public/sns/js');
const bootstrapItaliaRoot = path.join(repoRoot, 'resources/bootstrap-italia');
const bootstrapItaliaScss = path.join(bootstrapItaliaRoot, 'src/scss/bootstrap-italia.scss');
const designTokensSource = path.join(root, 'vendor/design-tokens-italia.css');

if (!fs.existsSync(bootstrapItaliaScss)) {
  console.error('Missing Bootstrap Italia sources at resources/bootstrap-italia/');
  process.exit(1);
}

fs.mkdirSync(publicCss, {recursive: true});

const result = sass.compile(path.join(root, 'styles/bootstrap-sns.scss'), {
  loadPaths: [path.join(root, 'styles'), path.join(repoRoot, 'resources/bootstrap-italia/node_modules')],
  style: 'compressed',
  logger: {warn() {}, debug() {}},
});

fs.writeFileSync(path.join(publicCss, 'bootstrap-italia.min.css'), result.css);

for (const file of ['sns-brand.css', 'sns-legacy-forms.css']) {
  fs.copyFileSync(path.join(root, 'css', file), path.join(publicCss, file));
}

const themeAssetsDir = path.join(root, 'assets');
const publicAssetsDir = path.join(repoRoot, 'public/sns/assets');
if (fs.existsSync(themeAssetsDir)) {
  fs.cpSync(themeAssetsDir, publicAssetsDir, {recursive: true});
}

if (fs.existsSync(designTokensSource)) {
  fs.copyFileSync(designTokensSource, path.join(publicCss, 'design-tokens-italia.css'));
} else {
  console.warn('design-tokens-italia.css not found; skip copying design tokens.');
}

fs.mkdirSync(publicJs, {recursive: true});

await esbuild({
  entryPoints: [path.join(root, 'js/bootstrap-bundle.entry.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  globalName: 'bootstrap',
  legalComments: 'none',
  outfile: path.join(publicJs, 'bootstrap-italia.bundle.min.js'),
  absWorkingDir: root,
  nodePaths: [path.join(bootstrapItaliaRoot, 'node_modules')],
  loader: {'.svg': 'text'},
});

console.log('Built SNS theme → public/sns/css/ and public/sns/js/bootstrap-italia.bundle.min.js');
