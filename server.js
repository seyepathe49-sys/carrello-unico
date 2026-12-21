// Server statico minimale (nessuna dipendenza) per Carrello Unico.
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// I file binari (icone, font) sono salvati in assets-b64/ come testo e vengono decodificati all'avvio.
function unpackAssets(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { unpackAssets(full); continue; }
    if (!e.name.endsWith('.b64')) continue;
    const out = path.join(ROOT, path.relative(path.join(__dirname, 'assets-b64'), full).replace(/\.b64$/, ''));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, Buffer.from(fs.readFileSync(full, 'utf8'), 'base64'));
  }
}

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, 'public');
unpackAssets(path.join(__dirname, 'assets-b64'));
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
};
const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.webmanifest', '.svg', '.ttf', '.woff2']);

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/healthz') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('ok'); }
  let rel = decodeURIComponent(url.pathname);
  if (rel.endsWith('/')) rel += 'index.html';
  let file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      if (path.extname(rel)) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Non trovato'); }
      file = path.join(ROOT, 'index.html');
    }
    const ext = path.extname(file);
    const headers = {
      'content-type': TYPES[ext] || 'application/octet-stream',
      'x-content-type-options': 'nosniff',
      'cache-control': ext === '.html' || file.endsWith('sw.js') || ext === '.webmanifest' ? 'no-cache' : 'public, max-age=3600',
    };
    if (file.endsWith('sw.js')) headers['service-worker-allowed'] = '/';
    let stream = fs.createReadStream(file);
    if (COMPRESSIBLE.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
      headers['content-encoding'] = 'gzip';
      headers['vary'] = 'Accept-Encoding';
      res.writeHead(200, headers);
      stream.pipe(zlib.createGzip()).pipe(res);
    } else {
      res.writeHead(200, headers);
      stream.pipe(res);
    }
    stream.on('error', () => res.destroy());
  });
}).listen(PORT, '0.0.0.0', () => console.log('Carrello Unico in ascolto sulla porta ' + PORT));
