import http from 'node:http';
import fs from 'node:fs/promises';
import { existsSync, createReadStream, statSync } from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const ROOT = import.meta.dirname;
const PORT = 3479;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.m4a': 'audio/mp4', '.mp4': 'video/mp4', '.woff2': 'font/woff2',
};

const clients = new Set();
let activeJob = null;
function broadcast(event, data) {
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of clients) res.write(msg);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  if (req.method === 'GET' && url.pathname === '/api/events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write(`event: status\ndata: ${JSON.stringify({ busy: Boolean(activeJob) })}\n\n`);
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }
  if (req.method === 'POST' && url.pathname === '/api/export') {
    if (activeJob) { res.writeHead(409); res.end('Busy'); return; }
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
    const stamp = Date.now();
    await fs.mkdir(path.join(ROOT, 'output'), { recursive: true });
    const cfgPath = path.join(ROOT, 'output', `cfg_${stamp}.json`);
    await fs.writeFile(cfgPath, JSON.stringify(body, null, 2));
    const filename = `google_board_vision_${stamp}.mp4`;
    const child = spawn('node', ['src/export-cli.mjs', '--config', cfgPath, '--out', `output/${filename}`], { cwd: ROOT });
    activeJob = { filename, child };
    broadcast('status', { busy: true });
    const onData = (c) => c.toString().split(/\r?\n/).filter(Boolean).forEach((line) => broadcast('log', { line }));
    child.stdout.on('data', onData); child.stderr.on('data', onData);
    child.on('close', async (code) => {
      activeJob = null; broadcast('status', { busy: false });
      try { await fs.unlink(cfgPath); } catch {}
      if (code === 0) broadcast('done', { videoUrl: `/output/${filename}`, downloadUrl: `/download/${filename}`, filename });
      else broadcast('error', { message: `Exit ${code}` });
    });
    res.writeHead(202, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ started: true, filename }));
    return;
  }
  if (req.method === 'GET' && (url.pathname.startsWith('/output/') || url.pathname.startsWith('/download/'))) {
    const isDl = url.pathname.startsWith('/download/');
    const name = path.basename(url.pathname);
    const fp = path.join(ROOT, 'output', name);
    if (!existsSync(fp)) { res.writeHead(404); res.end('Not found'); return; }
    const stat = statSync(fp);
    res.writeHead(200, {
      'Content-Type': 'video/mp4',
      'Content-Length': stat.size,
      ...(isDl ? { 'Content-Disposition': `attachment; filename="${name}"` } : {}),
    });
    createReadStream(fp).pipe(res);
    return;
  }

  const rel = url.pathname === '/' ? '/index.html' : url.pathname;
  const fp = path.normalize(path.join(ROOT, rel));
  if (!fp.startsWith(ROOT) || !existsSync(fp)) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
  createReadStream(fp).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Google Board Vision Studio -> http://127.0.0.1:${PORT}`);
});
