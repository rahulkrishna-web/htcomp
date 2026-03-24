/**
 * HTComp Build Script (v1.1)
 * Generates separate Core and Full bundles for optimized performance.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC_CSS = path.join(ROOT, 'src/css');
const SRC_JS = path.join(ROOT, 'src/js');
const DIST = path.join(ROOT, 'dist');

if (!fs.existsSync(DIST)) fs.mkdirSync(DIST);

// Helper to read and wrap in comments
const read = (dir, file) => `\/* ${file} *\/\n` + fs.readFileSync(path.join(dir, file), 'utf8') + '\n';

// 1. Define Bundles
const CORE_CSS_FILES = [
  '_variables.css', 
  '_reset.css', 
  '_typography.css', 
  'layout.css', 
  'utilities.css'
];

const CORE_JS_FILES = [
  'pubsub.js',
  'core.js'
];

// 2. Build CSS Bundles
console.log('📦 Bundling CSS...');
let coreCss = '';
CORE_CSS_FILES.forEach(file => coreCss += read(SRC_CSS, file));

// Full CSS includes Core + All Components
let fullCss = coreCss;
const componentsDir = path.join(SRC_CSS, 'components');
const componentFiles = fs.readdirSync(componentsDir).filter(f => f.endsWith('.css'));
componentFiles.forEach(file => fullCss += read(componentsDir, file));

fs.writeFileSync(path.join(DIST, 'htcomp-core.css'), coreCss);
fs.writeFileSync(path.join(DIST, 'htcomp.css'), fullCss);
console.log('✅ CSS Bundles: dist/htcomp-core.css, dist/htcomp.css');

// 3. Build JS Bundles
console.log('📦 Bundling JS...');
let coreJs = '';
CORE_JS_FILES.forEach(file => coreJs += read(SRC_JS, file));

let fullJs = coreJs;
const jsComponentsDir = path.join(SRC_JS, 'components');
const jsComponentFiles = fs.readdirSync(jsComponentsDir).filter(f => f.endsWith('.js'));
jsComponentFiles.forEach(file => fullJs += read(jsComponentsDir, file));

fs.writeFileSync(path.join(DIST, 'htcomp-core.js'), coreJs);
fs.writeFileSync(path.join(DIST, 'htcomp.js'), fullJs);
console.log('✅ JS Bundles: dist/htcomp-core.js, dist/htcomp.js');
