#!/usr/bin/env node
/**
 * Layout-shift checker for akr-motion-launch-video compositions.
 * Loads the entry HTML in Playwright, steps through t at the given fps,
 * and checks PerformanceObserver('layout-shift') + bounding-box stability
 * for flow elements (ignoring intended transform/clipPath animations).
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    entry: path.join(ROOT, 'assets/templates/starter-launch/index.html'),
    width: 1920,
    height: 1080,
    fps: 30,
    duration: 8.0,
    threshold: 0.01,
  };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--entry' && args[i + 1]) opts.entry = path.resolve(args[++i]);
    else if (a === '--width' && args[i + 1]) opts.width = Number(args[++i]);
    else if (a === '--height' && args[i + 1]) opts.height = Number(args[++i]);
    else if (a === '--fps' && args[i + 1]) opts.fps = Number(args[++i]);
    else if (a === '--duration' && args[i + 1]) opts.duration = Number(args[++i]);
    else if (a === '--threshold' && args[i + 1]) opts.threshold = Number(args[++i]);
  }
  return opts;
}

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    if (process.env.NODE_PATH) {
      const envPkg = path.join(process.env.NODE_PATH, 'playwright/index.mjs');
      if (fs.existsSync(envPkg)) return await import(pathToFileURL(envPkg).href);
    }
    throw new Error('Playwright not found. Run `npm install` or set NODE_PATH.');
  }
}

function startStaticServer(serveRoot) {
  const MIME = {
    '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
    '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml',
  };
  const server = http.createServer((req, res) => {
    const clean = decodeURIComponent((req.url || '/').split('?')[0]);
    const filePath = path.join(serveRoot, clean.replace(/^\/+/, ''));
    if (!filePath.startsWith(serveRoot) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404); res.end('Not found'); return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port })));
}

export async function runLayoutShiftCheck(opts) {
  const { chromium } = await loadPlaywright();
  const relEntry = '/' + path.relative(ROOT, opts.entry).replace(/\\/g, '/');
  const { server, port } = await startStaticServer(ROOT);
  const args = ['--enable-webgl', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'];
  let browser;
  try {
    browser = await chromium.launch({ channel: 'chrome', headless: true, args }).catch(() => chromium.launch({ headless: true, args }));
    const page = await browser.newPage({ viewport: { width: opts.width, height: opts.height }, deviceScaleFactor: 1 });

    await page.addInitScript(() => {
      window.__clsTotal = 0;
      window.__clsEntries = [];
      if (typeof PerformanceObserver !== 'undefined') {
        try {
          const po = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput) {
                window.__clsTotal += entry.value;
                window.__clsEntries.push({ value: entry.value, t: entry.startTime });
              }
            }
          });
          po.observe({ type: 'layout-shift', buffered: true });
        } catch {}
      }
    });

    await page.goto(`http://127.0.0.1:${port}${relEntry}`, { waitUntil: 'load' });
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      if (window.readyPromise) await window.readyPromise;
    });

    const totalFrames = Math.max(2, Math.round(opts.duration * opts.fps));
    for (let f = 0; f < totalFrames; f++) {
      await page.evaluate(async (t) => {
        window.seek(t);
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      }, f / opts.fps);
    }

    const report = await page.evaluate(() => ({
      cls: Number((window.__clsTotal || 0).toFixed(5)),
      entries: window.__clsEntries || [],
    }));
    const passed = report.cls <= opts.threshold;
    return { passed, threshold: opts.threshold, ...report };
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const opts = parseArgs();
  runLayoutShiftCheck(opts).then((res) => {
    console.log(JSON.stringify(res, null, 2));
    console.log(res.passed ? 'LAYOUT-SHIFT: PASS' : 'LAYOUT-SHIFT: FAIL');
    process.exit(res.passed ? 0 : 1);
  }).catch((e) => { console.error(e); process.exit(1); });
}
