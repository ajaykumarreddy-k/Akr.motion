#!/usr/bin/env node
/**
 * Convert a raw screen recording (or generate a deterministic sample clip)
 * into a constant-FPS JPEG frame sequence in <project>/frames/ + frames/meta.json.
 *
 * Usage:
 *   node scripts/prep_recording.mjs --input raw.mp4 --out-dir assets/templates/starter-launch/frames --fps 60
 *   node scripts/prep_recording.mjs --generate-sample --out-dir assets/templates/starter-launch/frames --fps 60 --duration 4
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const WORKSPACE_ROOT = path.resolve(ROOT, '..');

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    input: null,
    outDir: path.join(ROOT, 'frames'),
    fps: 60,
    duration: 4.0,
    width: 1280,
    height: 720,
    generateSample: false,
    quality: 3, // ffmpeg -q:v (2..5, lower is higher quality)
  };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--input' && args[i + 1]) opts.input = path.resolve(args[++i]);
    else if (a === '--out-dir' && args[i + 1]) opts.outDir = path.resolve(args[++i]);
    else if (a === '--fps' && args[i + 1]) opts.fps = Number(args[++i]);
    else if (a === '--duration' && args[i + 1]) opts.duration = Number(args[++i]);
    else if (a === '--width' && args[i + 1]) opts.width = Number(args[++i]) & ~1;
    else if (a === '--height' && args[i + 1]) opts.height = Number(args[++i]) & ~1;
    else if (a === '--quality' && args[i + 1]) opts.quality = Number(args[++i]);
    else if (a === '--generate-sample') opts.generateSample = true;
  }
  return opts;
}

async function resolveFfmpeg() {
  const candidates = [
    path.join(ROOT, 'node_modules/ffmpeg-static/index.js'),
    path.join(WORKSPACE_ROOT, 'recration/3d-view-any-site/node_modules/ffmpeg-static/index.js'),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) {
      const mod = await import(pathToFileURL(c).href);
      if (mod.default && fs.existsSync(mod.default)) return mod.default;
    }
  }
  return 'ffmpeg';
}

function runFfmpeg(bin, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(bin, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    p.stderr.on('data', (d) => { err += d.toString(); });
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}: ${err.slice(-600)}`))));
  });
}

async function getFirstFrameDims(ffmpegBin, framePath) {
  return new Promise((resolve) => {
    const p = spawn(ffmpegBin, ['-i', framePath], { stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    p.stderr.on('data', (d) => { err += d.toString(); });
    p.on('close', () => {
      const m = err.match(/,\s*(\d{2,5})x(\d{2,5})[\s,]/);
      resolve(m ? { w: Number(m[1]), h: Number(m[2]) } : { w: 1280, h: 720 });
    });
  });
}

async function main() {
  const opts = parseArgs();
  fs.rmSync(opts.outDir, { recursive: true, force: true });
  fs.mkdirSync(opts.outDir, { recursive: true });

  const ffmpegBin = await resolveFfmpeg();
  const pattern = path.join(opts.outDir, 'frame_%05d.jpg');

  if (opts.generateSample) {
    console.log(`Generating ${opts.duration}s @ ${opts.fps}fps sample recording (${opts.width}x${opts.height})...`);
    await runFfmpeg(ffmpegBin, [
      '-y',
      '-f', 'lavfi',
      '-i', `testsrc2=size=${opts.width}x${opts.height}:rate=${opts.fps}:duration=${opts.duration}`,
      '-q:v', String(opts.quality),
      pattern,
    ]);
  } else {
    if (!opts.input || !fs.existsSync(opts.input)) {
      throw new Error(`Input recording not found: ${opts.input}`);
    }
    console.log(`Extracting constant ${opts.fps}fps JPEG sequence from ${opts.input}...`);
    await runFfmpeg(ffmpegBin, [
      '-y',
      '-i', opts.input,
      '-vf', `fps=${opts.fps}`,
      '-q:v', String(opts.quality),
      pattern,
    ]);
  }

  const files = fs.readdirSync(opts.outDir).filter((f) => /^frame_\d+\.jpg$/.test(f)).sort();
  if (files.length === 0) throw new Error('No frames extracted.');

  const dims = await getFirstFrameDims(ffmpegBin, path.join(opts.outDir, files[0]));
  const meta = {
    fps: opts.fps,
    count: files.length,
    w: dims.w,
    h: dims.h,
    duration: Number((files.length / opts.fps).toFixed(3)),
    pattern: 'frame_%05d.jpg',
  };
  fs.writeFileSync(path.join(opts.outDir, 'meta.json'), JSON.stringify(meta, null, 2));
  console.log(`Prepared ${meta.count} frames (${meta.w}x${meta.h} @ ${meta.fps}fps) -> ${opts.outDir}/meta.json`);
}

main().catch((e) => { console.error(e); process.exit(1); });
