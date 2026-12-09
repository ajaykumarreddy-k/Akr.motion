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
import { spawn, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');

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
  const sysCheck = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' });
  if (sysCheck.status === 0) return 'ffmpeg';
  try {
    const mod = await import('ffmpeg-static');
    if (mod.default && fs.existsSync(mod.default)) return mod.default;
  } catch {}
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
    const total = Math.round(opts.duration * opts.fps);
    const frameBytes = opts.width * opts.height * 3;
    const buf = Buffer.allocUnsafe(frameBytes);
    await new Promise((resolve, reject) => {
      const ff = spawn(ffmpegBin, [
        '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${opts.width}x${opts.height}`,
        '-r', String(opts.fps), '-i', 'pipe:0', '-q:v', String(opts.quality), pattern,
      ], { stdio: ['pipe', 'ignore', 'pipe'] });
      let err = '';
      ff.stderr.on('data', (d) => { err += d.toString(); });
      ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}: ${err.slice(-500)}`))));
      (async () => {
        for (let f = 0; f < total; f++) {
          const shift = Math.floor((f / total) * 255);
          for (let y = 0; y < opts.height; y += 8) {
            const r = (Math.floor((y / opts.height) * 200) + shift) & 255;
            const g = (120 + shift) & 255;
            const b = (220 - Math.floor((y / opts.height) * 160)) & 255;
            for (let dy = 0; dy < 8 && y + dy < opts.height; dy++) {
              const rowOff = (y + dy) * opts.width * 3;
              for (let x = 0; x < opts.width; x++) {
                const i = rowOff + x * 3;
                buf[i] = r; buf[i + 1] = g; buf[i + 2] = b;
              }
            }
          }
          if (!ff.stdin.write(buf)) await new Promise((res) => ff.stdin.once('drain', res));
        }
        ff.stdin.end();
      })().catch(reject);
    });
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
