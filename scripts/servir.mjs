// npm start → abre a pasta dist (com as rotas do app, igual o Netlify) em http://127.0.0.1:5173
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname, normalize } from 'node:path';
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.py': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8' };
createServer(async (q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = join('dist', normalize(p).replace(/^([\\/]|\.\.)+/, ''));
  let b; try { b = await readFile(f); } catch { b = await readFile(join('dist', 'index.html')).catch(() => null); if (b) { r.writeHead(200, { 'Content-Type': TIPOS['.html'] }); return r.end(b); } }
  try { if (!b) throw 0; r.writeHead(200, { 'Content-Type': TIPOS[extname(f).toLowerCase()] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end('não achei'); }
}).listen(5173, '127.0.0.1', () => console.log('▶ Abra http://127.0.0.1:5173'));
