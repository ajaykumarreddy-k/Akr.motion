#!/usr/bin/env node
/**
 * Portable Deterministic Playwright + FFmpeg frame-by-frame renderer.
 * - Zero hardcoded OS paths (resolves ffmpeg via ffmpeg-static or PATH,
 *   and Chrome via Playwright's bundled Chromium or channel:'chrome').
 * - Serves entry directory over ephemeral 127.0.0.1 HTTP server so ES modules & frames/ load cleanly.
 * - Supports --audio <file> muxing (-c:a aac -b:a 192k) or --synth-audio (120 BPM Web Audio track).
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { runLayoutShiftCheck } from './check_layout_shift.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    entry: path.join(ROOT, 'assets/templates/starter-launch/index.html'),
    out: path.join(ROOT, 'output/sample_launch.mp4'),
    width: 1920,
    height: 1080,
    fps: 60,
    duration: 8.0,
    quality: 'final', // 'draft' | 'final'
    config: null,
    audio: null,
    synthAudio: true,
    checkLayout: false,
    sceneHits: [0.0, 2.5, 5.5],
  };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--entry' && args[i + 1]) opts.entry = path.resolve(args[++i]);
    else if (a === '--out' && args[i + 1]) opts.out = path.resolve(args[++i]);
    else if (a === '--config' && args[i + 1]) opts.config = path.resolve(args[++i]);
    else if (a === '--audio' && args[i + 1]) { opts.audio = path.resolve(args[++i]); opts.synthAudio = false; }
    else if (a === '--no-audio') { opts.synthAudio = false; opts.audio = null; }
    else if (a === '--synth-audio') opts.synthAudio = true;
    else if (a === '--width' && args[i + 1]) opts.width = Number(args[++i]) & ~1;
    else if (a === '--height' && args[i + 1]) opts.height = Number(args[++i]) & ~1;
    else if (a === '--fps' && args[i + 1]) opts.fps = Number(args[++i]);
    else if (a === '--duration' && args[i + 1]) opts.duration = Number(args[++i]);
    else if (a === '--quality' && args[i + 1]) opts.quality = args[++i];
    else if (a === '--check-layout') opts.checkLayout = true;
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
    const localPkg = path.join(ROOT, 'node_modules/playwright/index.mjs');
    if (fs.existsSync(localPkg)) return await import(pathToFileURL(localPkg).href);
    throw new Error('Playwright not found. Run `npm install` in akr-motion-launch-video/ or set NODE_PATH.');
  }
}

async function resolveFfmpeg() {
  try {
    const mod = await import('ffmpeg-static');
    if (mod.default && fs.existsSync(mod.default)) return mod.default;
  } catch {}
  if (process.env.NODE_PATH) {
    const envPkg = path.join(process.env.NODE_PATH, 'ffmpeg-static/index.js');
    if (fs.existsSync(envPkg)) {
      const mod = await import(pathToFileURL(envPkg).href);
      if (mod.default && fs.existsSync(mod.default)) return mod.default;
    }
  }
  return 'ffmpeg';
}

function startStaticServer(serveRoot) {
  const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.woff2': 'font/woff2',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
  };
  const server = http.createServer((req, res) => {
    const clean = decodeURIComponent((req.url || '/').split('?')[0]);
    const filePath = path.join(serveRoot, clean.replace(/^\/+/, ''));
    if (!filePath.startsWith(serveRoot) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port })));
}

// Ported from recration/lanch-test-1/src/render-video.mjs:L23-L132 (deterministic seeded noise)
async function synthesize120BpmAudio(page, wavPath, duration, sceneHits) {
  console.log('Synthesizing 120 BPM Web Audio soundtrack...');
  const base64Wav = await page.evaluate(async ({ duration, sceneHits }) => {
    const sr = 48000;
    const len = Math.ceil(duration * sr);
    const ctx = new OfflineAudioContext(2, len, sr);
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -12; comp.ratio.value = 4; comp.connect(ctx.destination);
    const master = ctx.createGain(); master.gain.value = 0.85; master.connect(comp);

    const noiseBuf = ctx.createBuffer(1, sr * 0.5, sr);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < nd.length; i++) {
      const h = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      nd[i] = (h - Math.floor(h)) * 2 - 1;
    }

    const beatDur = 0.5;
    const totalBeats = Math.floor(duration / beatDur);
    const bassNotes = [110.0, 87.31, 130.81, 98.0];
    const padChords = [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [261.63, 329.63, 392.0], [196.0, 246.94, 293.66]];

    for (let b = 0; b < totalBeats; b++) {
      const t = b * beatDur;
      if (t < duration - 0.5) {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(145, t); osc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
        g.gain.setValueAtTime(0.65, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(g).connect(master); osc.start(t); osc.stop(t + 0.25);

        const ht = t + 0.25;
        if (ht < duration - 0.1) {
          const src = ctx.createBufferSource(); src.buffer = noiseBuf;
          const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7500;
          const hg = ctx.createGain(); hg.gain.setValueAtTime(0.14, ht); hg.gain.exponentialRampToValueAtTime(0.001, ht + 0.055);
          src.connect(hp).connect(hg).connect(master); src.start(ht); src.stop(ht + 0.06);
        }
      }
      if (b % 4 === 0 && t < duration - 1.5) {
        padChords[Math.floor(b / 4) % 4].forEach((f) => {
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = 'triangle'; osc.frequency.setValueAtTime(f, t);
          g.gain.setValueAtTime(0.075, t); g.gain.exponentialRampToValueAtTime(0.001, t + 1.4);
          osc.connect(g).connect(master); osc.start(t); osc.stop(t + 1.45);
        });
      }
      const freq = bassNotes[Math.floor(b / 4) % 4];
      for (let sub = 0; sub < 2; sub++) {
        const st = t + sub * 0.25;
        if (st >= duration - 0.25) continue;
        const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.setValueAtTime(freq, st);
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(sub === 0 ? 520 : 780, st); lp.frequency.exponentialRampToValueAtTime(160, st + 0.2);
        const g = ctx.createGain(); g.gain.setValueAtTime(sub === 0 ? 0.16 : 0.22, st); g.gain.exponentialRampToValueAtTime(0.001, st + 0.22);
        osc.connect(lp).connect(g).connect(master); osc.start(st); osc.stop(st + 0.23);
      }
    }

    sceneHits.forEach((ht) => {
      if (ht <= 0.05 || ht >= duration - 0.25) return;
      const src = ctx.createBufferSource(); src.buffer = noiseBuf;
      const lp = ctx.createBiquadFilter(); lp.type = 'bandpass';
      lp.frequency.setValueAtTime(2200, ht); lp.frequency.exponentialRampToValueAtTime(300, ht + 0.18);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.24, ht); g.gain.exponentialRampToValueAtTime(0.001, ht + 0.22);
      src.connect(lp).connect(g).connect(master); src.start(ht); src.stop(ht + 0.23);
    });

    const rendered = await ctx.startRendering();
    const numCh = 2, numSamples = rendered.length, buf = new ArrayBuffer(44 + numSamples * numCh * 2), view = new DataView(buf);
    const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
    writeStr(0, 'RIFF'); view.setUint32(4, 36 + numSamples * numCh * 2, true); writeStr(8, 'WAVE');
    writeStr(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, numCh, true);
    view.setUint32(24, sr, true); view.setUint32(28, sr * numCh * 2, true); view.setUint16(32, numCh * 2, true); view.setUint16(34, 16, true);
    writeStr(36, 'data'); view.setUint32(40, numSamples * numCh * 2, true);
    const L = rendered.getChannelData(0), R = rendered.getChannelData(1);
    let offset = 44;
    for (let i = 0; i < numSamples; i++) {
      const l = Math.max(-1, Math.min(1, L[i])), r = Math.max(-1, Math.min(1, R[i]));
      view.setInt16(offset, l < 0 ? l * 0x8000 : l * 0x7FFF, true);
      view.setInt16(offset + 2, r < 0 ? r * 0x8000 : r * 0x7FFF, true);
      offset += 4;
    }
    const bytes = new Uint8Array(buf); let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }, { duration, sceneHits });

  fs.writeFileSync(wavPath, Buffer.from(base64Wav, 'base64'));
}

async function launchBrowser(chromium) {
  const args = ['--enable-webgl', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'];
  try {
    return await chromium.launch({ channel: 'chrome', headless: true, args });
  } catch {
    return await chromium.launch({ headless: true, args });
  }
}

async function main() {
  const opts = parseArgs();
  fs.mkdirSync(path.dirname(opts.out), { recursive: true });

  if (opts.checkLayout) {
    console.log('Running layout-shift check...');
    const clsRes = await runLayoutShiftCheck({ entry: opts.entry, width: opts.width, height: opts.height, fps: Math.min(30, opts.fps), duration: opts.duration, threshold: 0.01 });
    if (!clsRes.passed) throw new Error(`Layout shift failed: CLS=${clsRes.cls} > ${clsRes.threshold}`);
    console.log(`Layout-shift check passed (CLS=${clsRes.cls}).`);
  }

  const isDraft = opts.quality === 'draft';
  const fps = isDraft ? Math.min(30, opts.fps) : opts.fps;
  const subframes = isDraft ? 1 : 3;
  const totalSubframes = Math.round(opts.duration * fps * subframes);
  const subDt = 1 / (fps * subframes);

  const { chromium } = await loadPlaywright();
  const ffmpegBin = await resolveFfmpeg();
  const serveRoot = ROOT;
  const relEntry = '/' + path.relative(serveRoot, opts.entry).replace(/\\/g, '/');
  const { server, port } = await startStaticServer(serveRoot);
  const browser = await launchBrowser(chromium);

  let tempWav = null;
  try {
    const page = await browser.newPage({ viewport: { width: opts.width, height: opts.height }, deviceScaleFactor: 1 });
    await page.goto(`http://127.0.0.1:${port}${relEntry}`, { waitUntil: 'load' });
    if (opts.config && fs.existsSync(opts.config)) {
      const cfg = JSON.parse(fs.readFileSync(opts.config, 'utf8'));
      await page.evaluate((c) => window.setConfig && window.setConfig(c), cfg);
    }
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      if (window.readyPromise) await window.readyPromise;
    });

    let audioPath = opts.audio;
    if (!audioPath && opts.synthAudio) {
      tempWav = opts.out.replace(/\.mp4$/i, '.tmp.wav');
      await synthesize120BpmAudio(page, tempWav, opts.duration, opts.sceneHits);
      audioPath = tempWav;
    }

    const vf = subframes > 1 ? `tmix=frames=${subframes}:weights='1 1 1',fps=${fps}` : `fps=${fps}`;
    const ffArgs = [
      '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(fps * subframes),
      '-i', 'pipe:0',
      ...(audioPath ? ['-i', audioPath] : []),
      '-vf', vf, '-c:v', 'libx264',
      '-preset', isDraft ? 'veryfast' : 'medium', '-crf', isDraft ? '20' : '15',
      '-pix_fmt', 'yuv420p',
      ...(audioPath ? ['-c:a', 'aac', '-b:a', '192k', '-shortest'] : []),
      '-movflags', '+faststart', opts.out,
    ];

    console.log(`Rendering ${totalSubframes} subframes (${fps} fps, ${subframes}x tmix, ${opts.width}x${opts.height})...`);
    const ff = spawn(ffmpegBin, ffArgs, { stdio: ['pipe', 'ignore', 'pipe'] });
    let ffErr = '';
    ff.stderr.on('data', (d) => { ffErr += d.toString(); });

    for (let sf = 0; sf < totalSubframes; sf++) {
      await page.evaluate((t) => window.seek(t), sf * subDt);
      const buf = await page.screenshot({ type: 'jpeg', quality: isDraft ? 88 : 94 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (sf % Math.max(1, Math.floor(totalSubframes / 8)) === 0) {
        console.log(`Progress: ${Math.round((sf / totalSubframes) * 100)}% (${sf}/${totalSubframes})`);
      }
    }
    ff.stdin.end();

    await new Promise((resolve, reject) => {
      ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}: ${ffErr.slice(-500)}`))));
    });
    if (tempWav && fs.existsSync(tempWav)) fs.unlinkSync(tempWav);
    console.log(`Rendered -> ${opts.out}`);
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
