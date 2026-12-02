// npm run build → copia o app (pasta app/) para dist/, sem precisar instalar nada.
// Tira o que não deve ir para o ar (chaves, .env, kits de terminal) e confere se o index.html está lá.
import { cpSync, rmSync, existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const ORIGEM = 'app', DESTINO = 'dist';
rmSync(DESTINO, { recursive: true, force: true });
cpSync(ORIGEM, DESTINO, { recursive: true, filter: (p) => !/(^|[\\/])(\.env[^\\/]*|node_modules|\.git)$/.test(p) });
if (!existsSync(join(DESTINO, 'index.html'))) { console.error('❌ Faltou o index.html dentro de app/'); process.exit(1); }
writeFileSync(join(DESTINO, '.nojekyll'), ''); // GitHub Pages: não esconder pastas com "_"
let n = 0, bytes = 0; const contar = (d) => { for (const e of readdirSync(d)) { const f = join(d, e); const s = statSync(f); if (s.isDirectory()) contar(f); else { n++; bytes += s.size; } } }; contar(DESTINO);
console.log('✅ dist pronta: ' + n + ' arquivos, ' + (bytes / 1048576).toFixed(1) + ' MB');
