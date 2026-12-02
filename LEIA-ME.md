# Assistente IA Jurídico (versão da Replit) — 02/12-B

**Novo 02/12-B:** abre em QUALQUER endereço (antes ficava em branco na página do GitHub, que fica dentro de uma pasta) e o APK sai com **assinatura fixa** (acaba o "erro de assinatura" nas próximas vezes — na primeira, desinstale o antigo).

A sua versão da Replit, funcionando **sem servidor** (Netlify, APK, PWA), agora com:

1. **Regras fiéis do servidor**: os botões resumir, revisar, refinar, simplificar, minuta, analisar e os 3 modos
   (estrito, redação, interativo) usam o MESMO texto do `server/routes.ts` (SYSTEM_PROMPT_BASE + ACTION_PROMPTS),
   com esforço, tamanho, histórico do advogado e ementas selecionadas.
2. **Chat do jurídico (refinar)**: vai a conversa inteira + o documento atual, como no servidor.
3. **Campo Livre com memória**: manda a conversa inteira (antes ia só a mensagem — e vazia).
4. **Chave da Claude (sk-ant-…)**: chama a Claude direto, com a licença de navegador (sem erro de CORS).
5. **Auditoria Master de verdade** embutida (a versão nova só tinha a capa).

Nada vai para nuvem: as chaves e os dados ficam no aparelho.

## Pastas
- `app/` → o app pronto (é ele que vai para o ar e para o APK).
- `fonte-replit/` → o código-fonte com as mesmas correções (para dar build de novo na Replit ou no Netlify).

## Usar
- **Netlify** (site): suba este projeto. Ele já tem `netlify.toml` (comando `npm run build`, pasta `dist`).
- **Página pelo GitHub**: Settings → Pages → Source: "GitHub Actions"; depois Actions → "Publicar como página" → Run workflow. O endereço fica usuario.github.io/NOME-DO-PROJETO/.
- **APK pelo GitHub**: Actions → "Gerar APK (Android)" → Run workflow → o APK fica em Artifacts.
  O token do GitHub precisa ter **repo** e **workflow**.
- **No computador**: `npm start` → abre em http://127.0.0.1:5173.
- **Código-fonte no Netlify**: suba a pasta `fonte-replit` (já tem `netlify.toml` com o modo sem servidor ligado).
