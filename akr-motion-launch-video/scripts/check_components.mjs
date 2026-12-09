#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { pathToFileURL, fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const COMP_DIR = path.join(ROOT, 'assets', 'components');
const UTILS = new Set(['easings.js', 'lemoLib.js', 'themeHelper.js', 'RecordingPlayer.js']);

// Minimal DOM shim for headless Node invocation of render(0, {}, theme)
if (typeof globalThis.document === 'undefined') {
  const makeEl = () => ({
    style: {},
    classList: { add() {}, remove() {}, toggle() {} },
    dataset: {},
    append() {},
    appendChild() {},
    setAttribute() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
  });
  globalThis.document = {
    createElement: makeEl,
    createElementNS: makeEl,
    querySelector: () => null,
    querySelectorAll: () => [],
  };
}

const files = fs.readdirSync(COMP_DIR).filter((f) => f.endsWith('.js')).sort();
const validNames = new Set(files.map((f) => f.replace(/\.js$/, '')));
const failures = [];
let checkedRenderables = 0;

for (const file of files) {
  const fullPath = path.join(COMP_DIR, file);
  const src = fs.readFileSync(fullPath, 'utf8');
  if (UTILS.has(file)) {
    try {
      await import(pathToFileURL(fullPath).href);
    } catch (err) {
      failures.push(`[IMPORT-UTIL] ${file}: ${err.message}`);
    }
    continue;
  }

  checkedRenderables++;
  if (!/\bresolveTheme\b/.test(src)) {
    failures.push(`[NO-RESOLVE-THEME] ${file}: does not call resolveTheme(theme)`);
  }

  let mod;
  try {
    mod = await import(pathToFileURL(fullPath).href);
  } catch (err) {
    failures.push(`[IMPORT] ${file}: ${err.message}`);
    continue;
  }

  if (typeof mod.render !== 'function') {
    failures.push(`[NO-RENDER] ${file}: missing exported render(t, params, theme)`);
    continue;
  }

  if (mod.render.length < 1) {
    failures.push(`[SIGNATURE] ${file}: render() takes ${mod.render.length} required/declared args`);
  }

  try {
    mod.render(0, {}, { accent: '#123456', bg: '#654321', ink: '#111111' });
  } catch (err) {
    failures.push(`[RENDER-CALL] ${file}: threw on render(0, {}, theme): ${err.message}`);
  }
}

// Scan SKILL.md, references/*.md, and assets/examples/*.md for component references
const mdFiles = [
  path.join(ROOT, 'SKILL.md'),
  ...fs.readdirSync(path.join(ROOT, 'references')).filter((f) => f.endsWith('.md')).map((f) => path.join(ROOT, 'references', f)),
  ...fs.readdirSync(path.join(ROOT, 'assets', 'examples')).filter((f) => f.endsWith('.md')).map((f) => path.join(ROOT, 'assets', 'examples', f)),
];

// Known non-component CamelCase tokens / class names / UI names that appear in docs
const IGNORE_NAMES = new Set([
  'DOM', 'CSS', 'JSON', 'HTML', 'RGB', 'RGBA', 'HEX', 'HSL', 'SVG', 'PNG', 'JPG', 'JPEG', 'MP4', 'AAC', 'FPS',
  'CLS', 'GLSL', 'WebGL2', 'Playwright', 'Chromium', 'Chrome', 'Node', 'Python', 'FFmpeg', 'GSAP', 'ThreeJS',
  'TypeScript', 'JavaScript', 'YouTube', 'LinkedIn', 'Reels', 'TikTok', 'README', 'SKILL', 'PASS', 'FAIL',
  'GOOD', 'OK', 'AVOID', 'INTAKE', 'ANALYZE', 'STYLE', 'DIRECTION', 'STORYBOARD', 'COMPOSE', 'REVIEW',
  'RENDER', 'VERIFY', 'REVISE', 'DELIVER', 'OPEN', 'QUESTIONS', 'PerformanceObserver', 'FontFace',
  'StompGLRenderer', 'AuroraMeshRenderer', 'LyricCanvasRenderer', 'RibbonGLRenderer',
  'RecordingPlayer', 'OrbitControls', 'PerspectiveCamera', 'WebGLRenderer',
  'BebasNeue', 'SixCaps', 'PlayfairDisplayBlack',
]);

// Known legacy/stale component aliases that MUST be flagged if found
const KNOWN_STALE = [
  'KineticStompAndShaderBg',
  'ModularPanelSlide',
  'AuroraMeshKinetic',
  'WaterDropletLyric',
  'SplitToneStarIrisLyric',
  'RibbonText',
  'KineticStomp',
];

for (const mdPath of mdFiles) {
  const rel = path.relative(ROOT, mdPath).replace(/\\/g, '/');
  const content = fs.readFileSync(mdPath, 'utf8');
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    // 1. Flag known stale names anywhere
    for (const stale of KNOWN_STALE) {
      if (new RegExp(`\\b${stale}\\b`).test(line)) {
        failures.push(`[STALE-NAME] ${rel}:L${idx + 1}: "${stale}" has no matching .js file`);
      }
    }

    // 2. Check explicit component .js references like components/FooBar.js
    const jsMatches = line.matchAll(/components\/([A-Za-z0-9_]+)\.js\b/g);
    for (const m of jsMatches) {
      const name = m[1];
      if (!validNames.has(name)) {
        failures.push(`[MISSING-JS] ${rel}:L${idx + 1}: "components/${name}.js" not found in assets/components/`);
      }
    }

    // 3. Check catalog section headings "## N. ComponentName" in 02-animation-catalog.md
    if (rel === 'references/02-animation-catalog.md') {
      const catMatch = line.match(/^##\s+\d+\.\s+([A-Za-z0-9_]+)/);
      if (catMatch) {
        const name = catMatch[1];
        if (!validNames.has(name)) {
          failures.push(`[CATALOG-NAME] ${rel}:L${idx + 1}: catalog heading "${name}" has no matching assets/components/${name}.js`);
        }
      }
    }

    // 4. Check backticked CamelCase component names in Component / Animation columns or lists
    if (rel.startsWith('assets/examples/') || rel === 'references/11-style-packs.md' || rel === 'references/13-shot-library.md') {
      const btMatches = line.matchAll(/`((?:[A-Z]|3D)[A-Za-z0-9]*(?:[A-Z][a-z0-9]+)+[A-Za-z0-9]*)`/g);
      for (const m of btMatches) {
        const name = m[1];
        if (IGNORE_NAMES.has(name) || validNames.has(name)) continue;
        failures.push(`[UNMATCHED-COMP] ${rel}:L${idx + 1}: \`${name}\` has no matching assets/components/${name}.js`);
      }
    }
  });
}

console.log(`Checked ${checkedRenderables} renderable components (+ ${UTILS.size} utils = ${files.length} files in assets/components/).`);
console.log(`Scanned ${mdFiles.length} markdown files for component name consistency.`);

if (failures.length > 0) {
  console.error(`\nFAILURES (${failures.length}):`);
  for (const f of failures) console.error('  ' + f);
  process.exit(1);
}

console.log('CHECK_COMPONENTS: PASS');
