# 📋 Plano do projeto: assistente-juridico-02-12-B (2)

_Gerado em 02/12/2026, 07:03:40 — sem IA, lendo os arquivos._

## 📊 Visão geral
| Item | Valor |
|---|---|
| Arquivos | 306 |
| Linhas | 137.604 |
| Telas/páginas | 99 |
| Rotas do backend | 122 |
| Chamadas do app | 102 |
| Tabelas do banco | 16 |
| Variáveis de ambiente | 18 |

**Linguagens:** TypeScript (React) (146), Imagem (41), TypeScript (41), JavaScript (22), Outros (13), JSON (11), HTML (9), Imagem SVG (8), Markdown (6), CSS (3), YAML (2), Ícone (2), SQL (2)

## 🧩 Apps dentro deste projeto
- fonte-replit (@workspace/assistente-juridico)

## 💡 O que fazer (em ordem)
1. 🧹 Tirar a Replit de 12 arquivo(s) (🏗️ Preparar → Fazer tudo)
2. 🖥️ O projeto tem backend próprio: para funcionar fora da Replit ele precisa ficar ligado num servidor (Render, Railway, Vercel) ou virar funções
3. 🔐 Criar um .env.example com: AI_INTEGRATIONS_GEMINI_API_KEY, AI_INTEGRATIONS_GEMINI_BASE_URL, AI_INTEGRATIONS_OPENAI_API_KEY, AI_INTEGRATIONS_OPENAI_BASE_URL, APP_PASSWORD, BASE_PATH, BASE_URL, DATABASE_URL, DATAJUD_API_KEY, NODE_ENV, PDPJ_PEM_PRIVATE_KEY, PERPLEXITY_API_KEY… (os valores você coloca no servidor, nunca no código)
4. 🗄️ Precisa de banco de dados (16 tabela(s)) — Neon ou Supabase servem, grátis

## 🚀 Por onde começa
- `app/index.html`
- `fonte-replit/client/index.html`
- `fonte-replit/client/index.ts`
- `fonte-replit/client/src/App.tsx`
- `fonte-replit/client/src/main.tsx`
- `fonte-replit/index.html`
- `fonte-replit/server/index.ts`
- `fonte-replit/src/App.tsx`
- `fonte-replit/src/main.tsx`
- `index.html`

## ⌨️ Comandos (package.json)
| Pasta | Comando | O que roda |
|---|---|---|
| fonte-replit | `npm run dev` | `vite-node server/index.ts` |
| fonte-replit | `npm run dev:server` | `vite-node server/index.ts` |
| fonte-replit | `npm run start` | `vite-node server/index.ts` |
| fonte-replit | `npm run build` | `vite build` |
| fonte-replit | `npm run preview` | `vite preview` |
| fonte-replit | `npm run check` | `tsc --noEmit` |
| . | `npm run build` | `node scripts/montar.mjs` |
| . | `npm run start` | `node scripts/servir.mjs` |
| . | `npm run dev` | `node scripts/montar.mjs && node scripts/servir.mjs` |

## 📱 Telas e páginas
| Endereço | Arquivo |
|---|---|
| `/` | app/assets/index-C4zU3f5W.js |
| `/jurisprudencia` | app/assets/index-C4zU3f5W.js |
| `/playground` | app/assets/index-C4zU3f5W.js |
| `/token` | app/assets/index-C4zU3f5W.js |
| `/comparador` | app/assets/index-C4zU3f5W.js |
| `/auditoria` | app/assets/index-C4zU3f5W.js |
| `/consulta` | app/assets/index-C4zU3f5W.js |
| `/painel` | app/assets/index-C4zU3f5W.js |
| `/corporativo` | app/assets/index-C4zU3f5W.js |
| `/pdpj` | app/assets/index-C4zU3f5W.js |
| `/tramitacao` | app/assets/index-C4zU3f5W.js |
| `/filtrador` | app/assets/index-C4zU3f5W.js |
| `/previdenciario` | app/assets/index-C4zU3f5W.js |
| `/robo-djen` | app/assets/index-C4zU3f5W.js |
| `/codigo` | app/assets/index-C4zU3f5W.js |
| `/comunicacoes` | app/assets/index-C4zU3f5W.js |
| `/configuracoes` | app/assets/index-C4zU3f5W.js |
| `/` | fonte-replit/client/src/App.tsx |
| `/jurisprudencia` | fonte-replit/client/src/App.tsx |
| `/assistente` | fonte-replit/client/src/App.tsx |
| `/playground` | fonte-replit/client/src/App.tsx |
| `/token` | fonte-replit/client/src/App.tsx |
| `/comparador` | fonte-replit/client/src/App.tsx |
| `/auditoria` | fonte-replit/client/src/App.tsx |
| `/consulta` | fonte-replit/client/src/App.tsx |
| `/painel` | fonte-replit/client/src/App.tsx |
| `/corporativo` | fonte-replit/client/src/App.tsx |
| `/pdpj` | fonte-replit/client/src/App.tsx |
| `/tramitacao` | fonte-replit/client/src/App.tsx |
| `/filtrador` | fonte-replit/client/src/App.tsx |
| `/previdenciario` | fonte-replit/client/src/App.tsx |
| `/robo-djen` | fonte-replit/client/src/App.tsx |
| `/codigo` | fonte-replit/client/src/App.tsx |
| `/comunicacoes` | fonte-replit/client/src/App.tsx |
| `/configuracoes` | fonte-replit/client/src/App.tsx |
| `/` | fonte-replit/src/App.tsx |
| `/jurisprudencia` | fonte-replit/src/App.tsx |
| `/assistente` | fonte-replit/src/App.tsx |
| `/playground` | fonte-replit/src/App.tsx |
| `/token` | fonte-replit/src/App.tsx |
| `/comparador` | fonte-replit/src/App.tsx |
| `/auditoria` | fonte-replit/src/App.tsx |
| `/consulta` | fonte-replit/src/App.tsx |
| `/painel` | fonte-replit/src/App.tsx |
| `/corporativo` | fonte-replit/src/App.tsx |
| `/pdpj` | fonte-replit/src/App.tsx |
| `/tramitacao` | fonte-replit/src/App.tsx |
| `/filtrador` | fonte-replit/src/App.tsx |
| `/previdenciario` | fonte-replit/src/App.tsx |
| `/robo-djen` | fonte-replit/src/App.tsx |
| `/codigo` | fonte-replit/src/App.tsx |
| `/comunicacoes` | fonte-replit/src/App.tsx |
| `/configuracoes` | fonte-replit/src/App.tsx |
| `app/auditoria.html` | app/auditoria.html |
| `app/index.html` | app/index.html |
| `fonte-replit/client/index.html` | fonte-replit/client/index.html |
| `fonte-replit/client/public/auditoria.html` | fonte-replit/client/public/auditoria.html |
| `fonte-replit/client/public/comparador.html` | fonte-replit/client/public/comparador.html |
| `/auditoria-financeira` | fonte-replit/client/src/pages/auditoria-financeira.tsx |
| `/code-assistant` | fonte-replit/client/src/pages/code-assistant.tsx |
| `/comparador-juridico` | fonte-replit/client/src/pages/comparador-juridico.tsx |
| `/comunicacoes-cnj` | fonte-replit/client/src/pages/comunicacoes-cnj.tsx |
| `/configuracoes` | fonte-replit/client/src/pages/configuracoes.tsx |
| `/consulta-corporativo` | fonte-replit/client/src/pages/consulta-corporativo.tsx |
| `/consulta-pdpj` | fonte-replit/client/src/pages/consulta-pdpj.tsx |
| `/consulta-processual` | fonte-replit/client/src/pages/consulta-processual.tsx |
| `/filtrador` | fonte-replit/client/src/pages/filtrador.tsx |
| `/jurisprudencia` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| `/legal-assistant` | fonte-replit/client/src/pages/legal-assistant.tsx |
| `/login` | fonte-replit/client/src/pages/login.tsx |
| `/not-found` | fonte-replit/client/src/pages/not-found.tsx |
| `/painel-processos` | fonte-replit/client/src/pages/painel-processos.tsx |
| `/playground` | fonte-replit/client/src/pages/playground.tsx |
| `/previdenciario` | fonte-replit/client/src/pages/previdenciario.tsx |
| `/robo-djen` | fonte-replit/client/src/pages/robo-djen.tsx |
| `/token-generator` | fonte-replit/client/src/pages/token-generator.tsx |
| `/tramitacao` | fonte-replit/client/src/pages/tramitacao.tsx |
| `fonte-replit/index.html` | fonte-replit/index.html |
| `fonte-replit/public/auditoria.html` | fonte-replit/public/auditoria.html |
| `/auditoria-financeira` | fonte-replit/src/pages/auditoria-financeira.tsx |
| `/code-assistant` | fonte-replit/src/pages/code-assistant.tsx |
| `/comparador-juridico` | fonte-replit/src/pages/comparador-juridico.tsx |
| `/comunicacoes-cnj` | fonte-replit/src/pages/comunicacoes-cnj.tsx |
| `/configuracoes` | fonte-replit/src/pages/configuracoes.tsx |
| `/consulta-corporativo` | fonte-replit/src/pages/consulta-corporativo.tsx |
| `/consulta-pdpj` | fonte-replit/src/pages/consulta-pdpj.tsx |
| `/consulta-processual` | fonte-replit/src/pages/consulta-processual.tsx |
| `/filtrador` | fonte-replit/src/pages/filtrador.tsx |
| `/jurisprudencia` | fonte-replit/src/pages/jurisprudencia.tsx |
| `/legal-assistant` | fonte-replit/src/pages/legal-assistant.tsx |
| `/login` | fonte-replit/src/pages/login.tsx |
| `/not-found` | fonte-replit/src/pages/not-found.tsx |
| `/painel-processos` | fonte-replit/src/pages/painel-processos.tsx |
| `/playground` | fonte-replit/src/pages/playground.tsx |
| `/previdenciario` | fonte-replit/src/pages/previdenciario.tsx |
| `/robo-djen` | fonte-replit/src/pages/robo-djen.tsx |
| `/token-generator` | fonte-replit/src/pages/token-generator.tsx |
| `/tramitacao` | fonte-replit/src/pages/tramitacao.tsx |
| `index.html` | index.html |

## 🖥️ Rotas do backend
| Método | Rota | Arquivo |
|---|---|---|
| GET | `/api/conversations` | fonte-replit/server/replit_integrations/audio/routes.ts |
| GET | `/api/conversations/:id` | fonte-replit/server/replit_integrations/audio/routes.ts |
| POST | `/api/conversations` | fonte-replit/server/replit_integrations/audio/routes.ts |
| DELETE | `/api/conversations/:id` | fonte-replit/server/replit_integrations/audio/routes.ts |
| POST | `/api/conversations/:id/messages` | fonte-replit/server/replit_integrations/audio/routes.ts |
| GET | `/api/conversations` | fonte-replit/server/replit_integrations/chat/routes.ts |
| GET | `/api/conversations/:id` | fonte-replit/server/replit_integrations/chat/routes.ts |
| POST | `/api/conversations` | fonte-replit/server/replit_integrations/chat/routes.ts |
| DELETE | `/api/conversations/:id` | fonte-replit/server/replit_integrations/chat/routes.ts |
| POST | `/api/conversations/:id/messages` | fonte-replit/server/replit_integrations/chat/routes.ts |
| POST | `/api/generate-image` | fonte-replit/server/replit_integrations/image/routes.ts |
| GET | `/sw.js` | fonte-replit/server/routes.ts |
| GET | `/api/auth/check` | fonte-replit/server/routes.ts |
| POST | `/api/auth/login` | fonte-replit/server/routes.ts |
| POST | `/api/auth/logout` | fonte-replit/server/routes.ts |
| GET | `/parecer/:id` | fonte-replit/server/routes.ts |
| GET | `/api/tjmg/fatores` | fonte-replit/server/routes.ts |
| POST | `/api/pdpj/test-connection` | fonte-replit/server/routes.ts |
| GET | `/api/pdpj/status` | fonte-replit/server/routes.ts |
| POST | `/api/pdpj/comunicacoes` | fonte-replit/server/routes.ts |
| POST | `/api/pdpj/representados` | fonte-replit/server/routes.ts |
| POST | `/api/pdpj/habilitacao` | fonte-replit/server/routes.ts |
| POST | `/api/pdpj/pessoa` | fonte-replit/server/routes.ts |
| POST | `/api/webhooks/tramitacao` | fonte-replit/server/routes.ts |
| GET | `/api/demo-key-status` | fonte-replit/server/routes.ts |
| GET | `/api/demo-key-config` | fonte-replit/server/routes.ts |
| POST | `/api/demo-key-config` | fonte-replit/server/routes.ts |
| GET | `/api/perplexity-key-status` | fonte-replit/server/routes.ts |
| POST | `/api/demo-key-test` | fonte-replit/server/routes.ts |
| POST | `/api/tts` | fonte-replit/server/routes.ts |
| POST | `/api/voice-chat` | fonte-replit/server/routes.ts |
| USE | `/api` | fonte-replit/server/routes.ts |
| POST | `/api/share/parecer` | fonte-replit/server/routes.ts |
| GET | `/api/snippets` | fonte-replit/server/routes.ts |
| GET | `/api/snippets/:id` | fonte-replit/server/routes.ts |
| POST | `/api/snippets` | fonte-replit/server/routes.ts |
| PATCH | `/api/snippets/:id` | fonte-replit/server/routes.ts |
| DELETE | `/api/snippets/:id` | fonte-replit/server/routes.ts |
| GET | `/api/custom-actions` | fonte-replit/server/routes.ts |
| POST | `/api/custom-actions` | fonte-replit/server/routes.ts |
| PATCH | `/api/custom-actions/:id` | fonte-replit/server/routes.ts |
| DELETE | `/api/custom-actions/:id` | fonte-replit/server/routes.ts |
| GET | `/api/ementas` | fonte-replit/server/routes.ts |
| POST | `/api/ementas` | fonte-replit/server/routes.ts |
| PATCH | `/api/ementas/:id` | fonte-replit/server/routes.ts |
| DELETE | `/api/ementas/:id` | fonte-replit/server/routes.ts |
| POST | `/api/jurisprudencia/buscar` | fonte-replit/server/routes.ts |
| GET | `/api/ai-history` | fonte-replit/server/routes.ts |
| POST | `/api/ai-history` | fonte-replit/server/routes.ts |
| DELETE | `/api/ai-history/:id` | fonte-replit/server/routes.ts |
| DELETE | `/api/ai-history` | fonte-replit/server/routes.ts |
| GET | `/api/ai-usage-summary` | fonte-replit/server/routes.ts |
| POST | `/api/ai-usage-credit` | fonte-replit/server/routes.ts |
| GET | `/api/prompt-templates` | fonte-replit/server/routes.ts |
| POST | `/api/prompt-templates` | fonte-replit/server/routes.ts |
| PATCH | `/api/prompt-templates/:id` | fonte-replit/server/routes.ts |
| DELETE | `/api/prompt-templates/:id` | fonte-replit/server/routes.ts |
| GET | `/api/doc-templates` | fonte-replit/server/routes.ts |
| POST | `/api/doc-templates` | fonte-replit/server/routes.ts |
| PATCH | `/api/doc-templates/:id` | fonte-replit/server/routes.ts |
| DELETE | `/api/doc-templates/:id` | fonte-replit/server/routes.ts |
| POST | `/api/doc-templates/upload-docx` | fonte-replit/server/routes.ts |
| POST | `/api/export/word-with-template` | fonte-replit/server/routes.ts |
| POST | `/api/import/url` | fonte-replit/server/routes.ts |
| POST | `/api/upload/extract-text` | fonte-replit/server/routes.ts |
| POST | `/api/upload/transcribe` | fonte-replit/server/routes.ts |
| POST | `/api/ai/process` | fonte-replit/server/routes.ts |
| POST | `/api/ai/refine` | fonte-replit/server/routes.ts |
| POST | `/api/export/word` | fonte-replit/server/routes.ts |
| POST | `/api/jwt/generate` | fonte-replit/server/routes.ts |
| GET | `/api/jwt/status` | fonte-replit/server/routes.ts |
| GET | `/api/processos` | fonte-replit/server/routes.ts |
| GET | `/api/processos/:id` | fonte-replit/server/routes.ts |
| POST | `/api/processos` | fonte-replit/server/routes.ts |
| PATCH | `/api/processos/:id` | fonte-replit/server/routes.ts |
| DELETE | `/api/processos/:id` | fonte-replit/server/routes.ts |
| POST | `/api/datajud/consulta` | fonte-replit/server/routes.ts |
| POST | `/api/datajud/consulta-oab` | fonte-replit/server/routes.ts |
| GET | `/api/corporativo/advogado/cpf/:cpf` | fonte-replit/server/routes.ts |
| GET | `/api/corporativo/advogado/oab/:uf/:inscricao` | fonte-replit/server/routes.ts |
| GET | `/api/corporativo/magistrados/:tribunal` | fonte-replit/server/routes.ts |
| GET | `/api/datajud/tribunais` | fonte-replit/server/routes.ts |
| POST | `/api/cnj/comunicacoes` | fonte-replit/server/routes.ts |
| GET | `/api/cnj/comunicacoes/certidao/:hash` | fonte-replit/server/routes.ts |
| GET | `/api/settings/ai-config` | fonte-replit/server/routes.ts |
| PUT | `/api/settings/ai-config` | fonte-replit/server/routes.ts |
| POST | `/api/settings/database-reconnect` | fonte-replit/server/routes.ts |
| GET | `/api/settings/database-status` | fonte-replit/server/routes.ts |
| GET | `/api/settings/system-status` | fonte-replit/server/routes.ts |
| PUT | `/api/settings/app-password` | fonte-replit/server/routes.ts |
| PUT | `/api/settings/session-secret` | fonte-replit/server/routes.ts |
| POST | `/api/settings/test-ai-key` | fonte-replit/server/routes.ts |
| GET | `/api/settings/:key` | fonte-replit/server/routes.ts |
| PUT | `/api/settings/:key` | fonte-replit/server/routes.ts |
| GET | `/api/tramitacao/clientes` | fonte-replit/server/routes.ts |
| POST | `/api/tramitacao/clientes` | fonte-replit/server/routes.ts |
| GET | `/api/tramitacao/clientes/:id` | fonte-replit/server/routes.ts |
| PATCH | `/api/tramitacao/clientes/:id` | fonte-replit/server/routes.ts |
| GET | `/api/tramitacao/notas` | fonte-replit/server/routes.ts |
| POST | `/api/tramitacao/notas` | fonte-replit/server/routes.ts |
| DELETE | `/api/tramitacao/notas/:id` | fonte-replit/server/routes.ts |
| GET | `/api/tramitacao/usuarios` | fonte-replit/server/routes.ts |
| GET | `/api/tramitacao/test` | fonte-replit/server/routes.ts |
| GET | `/api/tramitacao/publicacoes` | fonte-replit/server/routes.ts |
| POST | `/api/tramitacao/sync-publicacoes` | fonte-replit/server/routes.ts |
| PATCH | `/api/tramitacao/publicacoes/:id/lida` | fonte-replit/server/routes.ts |
| POST | `/api/code/run` | fonte-replit/server/routes.ts |
| POST | `/api/previdenciario/extrair` | fonte-replit/server/routes.ts |
| GET | `/api/pesquisa/oab` | fonte-replit/server/routes.ts |
| GET | `/api/pesquisa/processo` | fonte-replit/server/routes.ts |
| GET | `/api/djen/config` | fonte-replit/server/routes.ts |
| PUT | `/api/djen/config` | fonte-replit/server/routes.ts |
| GET | `/api/djen/clientes` | fonte-replit/server/routes.ts |
| POST | `/api/djen/clientes` | fonte-replit/server/routes.ts |
| DELETE | `/api/djen/clientes/:id` | fonte-replit/server/routes.ts |
| GET | `/api/djen/publicacoes` | fonte-replit/server/routes.ts |
| GET | `/api/djen/execucoes` | fonte-replit/server/routes.ts |
| POST | `/api/djen/executar` | fonte-replit/server/routes.ts |
| POST | `/api/djen/gerar-token` | fonte-replit/server/routes.ts |
| GET | `/api/corporativo/advogado/oab/:uf/:numero` | fonte-replit/server/routes.ts |
| POST | `/api/code-assistant` | fonte-replit/server/routes.ts |
| POST | `/api/git-push` | fonte-replit/server/routes.ts |

## 📡 O que o app pede ao servidor
| Método | Endereço | Onde |
|---|---|---|
| POST | `/chat/completions` | app/assets/index-C4zU3f5W.js |
| POST | `/api/code/run` | app/assets/index-C4zU3f5W.js |
| POST | `/api/tts` | app/assets/index-C4zU3f5W.js |
| POST | `/api/voice-chat` | app/assets/index-C4zU3f5W.js |
| POST | `/api/doc-templates/upload-docx` | app/assets/index-C4zU3f5W.js |
| POST | `/api/export/word-with-template` | app/assets/index-C4zU3f5W.js |
| POST | `/api/jurisprudencia/buscar` | app/assets/index-C4zU3f5W.js |
| POST | `/api/code-assistant` | app/assets/index-C4zU3f5W.js |
| POST | `/api/upload/transcribe` | app/assets/index-C4zU3f5W.js |
| POST | `/api/ai/process` | app/assets/index-C4zU3f5W.js |
| POST | `/api/ai/refine` | app/assets/index-C4zU3f5W.js |
| POST | `/api/git-push` | app/assets/index-C4zU3f5W.js |
| GET | `/api/jwt/status` | app/assets/index-C4zU3f5W.js |
| POST | `/api/jwt/generate` | app/assets/index-C4zU3f5W.js |
| POST | `/api/datajud/consulta` | app/assets/index-C4zU3f5W.js |
| POST | `/api/datajud/consulta-oab` | app/assets/index-C4zU3f5W.js |
| GET | `/api/corporativo/advogado/cpf/${R}` | app/assets/index-C4zU3f5W.js |
| GET | `/api/corporativo/advogado/oab/${d}/${R}` | app/assets/index-C4zU3f5W.js |
| GET | `/api/corporativo/magistrados/${w}` | app/assets/index-C4zU3f5W.js |
| GET | `/api/pdpj/status` | app/assets/index-C4zU3f5W.js |
| POST | `/api/pdpj/test-connection` | app/assets/index-C4zU3f5W.js |
| POST | `/api/pdpj/comunicacoes` | app/assets/index-C4zU3f5W.js |
| POST | `/api/pdpj/representados` | app/assets/index-C4zU3f5W.js |
| POST | `/api/pdpj/habilitacao` | app/assets/index-C4zU3f5W.js |
| POST | `/api/pdpj/pessoa` | app/assets/index-C4zU3f5W.js |
| GET | `/api/tramitacao/test` | app/assets/index-C4zU3f5W.js |
| GET | `/api/tramitacao/clientes?page=${d}&per_page=20` | app/assets/index-C4zU3f5W.js |
| GET | `/api/tramitacao/clientes/${h.id}` | app/assets/index-C4zU3f5W.js |
| GET | `/api/tramitacao/usuarios` | app/assets/index-C4zU3f5W.js |
| GET | `/api/djen/config` | app/assets/index-C4zU3f5W.js |
| POST | `/api/djen/gerar-token` | app/assets/index-C4zU3f5W.js |
| GET | `/api/pesquisa/oab?${A}` | app/assets/index-C4zU3f5W.js |
| GET | `/api/pesquisa/processo?${A}` | app/assets/index-C4zU3f5W.js |
| POST | `/api/upload/extract-text` | app/assets/index-C4zU3f5W.js |
| POST | `/api/cnj/comunicacoes` | app/assets/index-C4zU3f5W.js |
| POST | `/api/settings/test-ai-key` | app/assets/index-C4zU3f5W.js |
| GET | `/api/snippets` | app/assets/index-C4zU3f5W.js |
| GET | `/api/custom-actions` | app/assets/index-C4zU3f5W.js |
| GET | `/api/ementas` | app/assets/index-C4zU3f5W.js |
| GET | `/api/ai-history` | app/assets/index-C4zU3f5W.js |
| GET | `/api/prompt-templates` | app/assets/index-C4zU3f5W.js |
| GET | `/api/doc-templates` | app/assets/index-C4zU3f5W.js |
| GET | `/api/processos` | app/assets/index-C4zU3f5W.js |
| GET | `/api/settings/tramitacao_token` | app/assets/index-C4zU3f5W.js |
| GET | `/api/tramitacao/notas` | app/assets/index-C4zU3f5W.js |
| GET | `/api/tramitacao/publicacoes` | app/assets/index-C4zU3f5W.js |
| GET | `/api/djen/clientes` | app/assets/index-C4zU3f5W.js |
| GET | `/api/djen/publicacoes` | app/assets/index-C4zU3f5W.js |
| GET | `/api/auth/check` | fonte-replit/client/src/App.tsx |
| GET | `/api/settings/ai-config` | fonte-replit/client/src/pages/configuracoes.tsx |
| GET | `/api/settings/system-status` | fonte-replit/client/src/pages/configuracoes.tsx |
| PUT | `/api/settings/ai-config` | fonte-replit/client/src/pages/configuracoes.tsx |
| POST | `/api/settings/database-reconnect` | fonte-replit/client/src/pages/configuracoes.tsx |
| PUT | `/api/settings/app-password` | fonte-replit/client/src/pages/configuracoes.tsx |
| PUT | `/api/settings/session-secret` | fonte-replit/client/src/pages/configuracoes.tsx |
| POST | `/api/import/url` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| POST | `/api/prompt-templates` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| PATCH | `/api/prompt-templates/${id}` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/prompt-templates/${id}` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| POST | `/api/doc-templates` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| PATCH | `/api/doc-templates/${id}` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/doc-templates/${id}` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/ai-history/${id}` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/ai-history` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| POST | `/api/custom-actions` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| PATCH | `/api/custom-actions/${id}` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/custom-actions/${id}` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| POST | `/api/ementas` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| PATCH | `/api/ementas/${id}` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/ementas/${id}` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| POST | `/api/ai-history` | fonte-replit/client/src/pages/jurisprudencia.tsx |
| GET | `/api/demo-key-status` | fonte-replit/client/src/pages/legal-assistant.tsx |
| GET | `/api/demo-key-config` | fonte-replit/client/src/pages/legal-assistant.tsx |
| POST | `/api/demo-key-config` | fonte-replit/client/src/pages/legal-assistant.tsx |
| GET | `/api/ai-usage-summary` | fonte-replit/client/src/pages/legal-assistant.tsx |
| POST | `/api/ai-usage-credit` | fonte-replit/client/src/pages/legal-assistant.tsx |
| POST | `/api/demo-key-test` | fonte-replit/client/src/pages/legal-assistant.tsx |
| POST | `/api/auth/login` | fonte-replit/client/src/pages/login.tsx |
| DELETE | `/api/processos/${id}` | fonte-replit/client/src/pages/painel-processos.tsx |
| PATCH | `/api/processos/${id}` | fonte-replit/client/src/pages/painel-processos.tsx |
| POST | `/api/processos` | fonte-replit/client/src/pages/painel-processos.tsx |
| POST | `/api/snippets` | fonte-replit/client/src/pages/playground.tsx |
| DELETE | `/api/snippets/${id}` | fonte-replit/client/src/pages/playground.tsx |
| PATCH | `/api/snippets/${id}` | fonte-replit/client/src/pages/playground.tsx |
| POST | `/api/previdenciario/extrair` | fonte-replit/client/src/pages/previdenciario.tsx |
| PUT | `/api/djen/config` | fonte-replit/client/src/pages/robo-djen.tsx |
| POST | `/api/djen/clientes` | fonte-replit/client/src/pages/robo-djen.tsx |
| DELETE | `/api/djen/clientes/${id}` | fonte-replit/client/src/pages/robo-djen.tsx |
| POST | `/api/djen/executar` | fonte-replit/client/src/pages/robo-djen.tsx |
| PUT | `/api/settings/tramitacao_token` | fonte-replit/client/src/pages/tramitacao.tsx |
| POST | `/api/tramitacao/notas` | fonte-replit/client/src/pages/tramitacao.tsx |
| DELETE | `/api/tramitacao/notas/${id}` | fonte-replit/client/src/pages/tramitacao.tsx |
| POST | `/api/tramitacao/sync-publicacoes` | fonte-replit/client/src/pages/tramitacao.tsx |
| PATCH | `/api/tramitacao/publicacoes/${id}/lida` | fonte-replit/client/src/pages/tramitacao.tsx |
| GET | `/domicilio-eletronico/api/v1/representados` | fonte-replit/server/routes.ts |
| GET | `/domicilio-eletronico/api/v1/habilita/verificar/${documento}` | fonte-replit/server/routes.ts |
| GET | `/domicilio-eletronico/api/v1/${endpoint}/${documento}` | fonte-replit/server/routes.ts |
| GET | `/advogado/oab/${cpf}` | fonte-replit/server/routes.ts |
| GET | `/advogado/oab/${uf.toUpperCase()}/${inscricao.replace(/\D/g, ` | fonte-replit/server/routes.ts |
| GET | `/magistrado?siglaTribunal=${tribunal}` | fonte-replit/server/routes.ts |
| GET | `/comunicacao/${hash}/certidao` | fonte-replit/server/routes.ts |
| GET | `/api/...` | fonte-replit/src/lib/offline-api.ts |

## 🔌 O que falta no backend
✅ Tudo que o app chama tem rota no projeto (ou o app não usa servidor).

## 💤 Rotas que o app não usa
- GET `/api/conversations` — fonte-replit/server/replit_integrations/audio/routes.ts
- GET `/api/conversations/:id` — fonte-replit/server/replit_integrations/audio/routes.ts
- POST `/api/conversations` — fonte-replit/server/replit_integrations/audio/routes.ts
- DELETE `/api/conversations/:id` — fonte-replit/server/replit_integrations/audio/routes.ts
- POST `/api/conversations/:id/messages` — fonte-replit/server/replit_integrations/audio/routes.ts
- GET `/api/conversations` — fonte-replit/server/replit_integrations/chat/routes.ts
- GET `/api/conversations/:id` — fonte-replit/server/replit_integrations/chat/routes.ts
- POST `/api/conversations` — fonte-replit/server/replit_integrations/chat/routes.ts
- DELETE `/api/conversations/:id` — fonte-replit/server/replit_integrations/chat/routes.ts
- POST `/api/conversations/:id/messages` — fonte-replit/server/replit_integrations/chat/routes.ts
- POST `/api/generate-image` — fonte-replit/server/replit_integrations/image/routes.ts
- GET `/sw.js` — fonte-replit/server/routes.ts
- POST `/api/auth/logout` — fonte-replit/server/routes.ts
- GET `/parecer/:id` — fonte-replit/server/routes.ts
- GET `/api/tjmg/fatores` — fonte-replit/server/routes.ts
- POST `/api/webhooks/tramitacao` — fonte-replit/server/routes.ts
- GET `/api/perplexity-key-status` — fonte-replit/server/routes.ts
- POST `/api/share/parecer` — fonte-replit/server/routes.ts
- POST `/api/export/word` — fonte-replit/server/routes.ts
- GET `/api/datajud/tribunais` — fonte-replit/server/routes.ts
- GET `/api/cnj/comunicacoes/certidao/:hash` — fonte-replit/server/routes.ts
- GET `/api/settings/database-status` — fonte-replit/server/routes.ts
- GET `/api/settings/:key` — fonte-replit/server/routes.ts
- PUT `/api/settings/:key` — fonte-replit/server/routes.ts
- GET `/api/djen/execucoes` — fonte-replit/server/routes.ts

## 🗄️ Banco de dados
- **conversations** — fonte-replit/shared/models/chat.ts
- **messages** — fonte-replit/shared/models/chat.ts
- **users** — fonte-replit/shared/schema.ts
- **snippets** — fonte-replit/shared/schema.ts
- **custom_actions** — fonte-replit/shared/schema.ts
- **ementas** — fonte-replit/shared/schema.ts
- **ai_history** — fonte-replit/shared/schema.ts
- **prompt_templates** — fonte-replit/shared/schema.ts
- **doc_templates** — fonte-replit/shared/schema.ts
- **shared_pareceres** — fonte-replit/shared/schema.ts
- **processos_monitorados** — fonte-replit/shared/schema.ts
- **app_settings** — fonte-replit/shared/schema.ts
- **tramitacao_publicacoes** — fonte-replit/shared/schema.ts
- **djen_clientes** — fonte-replit/shared/schema.ts
- **djen_publicacoes** — fonte-replit/shared/schema.ts
- **djen_execucoes** — fonte-replit/shared/schema.ts

## 🔐 Variáveis de ambiente (configurar no servidor)
- `AI_INTEGRATIONS_GEMINI_API_KEY`
- `AI_INTEGRATIONS_GEMINI_BASE_URL`
- `AI_INTEGRATIONS_OPENAI_API_KEY`
- `AI_INTEGRATIONS_OPENAI_BASE_URL`
- `APP_PASSWORD`
- `BASE_PATH`
- `BASE_URL`
- `DATABASE_URL`
- `DATAJUD_API_KEY`
- `NODE_ENV`
- `PDPJ_PEM_PRIVATE_KEY`
- `PERPLEXITY_API_KEY`
- `PORT`
- `PUBLIC_API_KEY`
- `PUBLIC_API_MODEL`
- `PUBLIC_API_URL`
- `SESSION_SECRET`
- `VITE_OFFLINE_MODE`

_Só os nomes. Os valores (chaves, senhas) nunca vão no código nem no GitHub._

## 🤖 IA usada
- Google Gemini
- OpenAI (ChatGPT)
- api.groq.com
- openrouter.ai
- api.anthropic.com
- api.openai.com
- generativelanguage.googleapis.com
- console.groq.com
- platform.openai.com
- api.openrouter.ai

## 🌐 Serviços de fora que ele acessa
- aistudio.google.com
- api-publica.datajud.cnj.jus.br
- api.anthropic.com
- api.bcb.gov.br
- api.groq.com
- api.openai.com
- api.openrouter.ai
- api.perplexity.ai
- api.together.xyz
- api.x.ai
- cdnjs.cloudflare.com
- cna.oab.org.br
- comunicaapi.pje.jus.br
- console.groq.com
- datajud-wiki.cnj.jus.br
- domicilio-eletronico.pdpj.jus.br
- elevenlabs.io
- gateway.cloud.pje.jus.br
- gateway.stg.cloud.pje.jus.br
- generativelanguage.googleapis.com
- gonative.io
- goo.gl
- hcomunicaapi.cnj.jus.br
- huggingface.co
- jurisprudencia.cnj.jus.br
- neon.tech
- ns.adobe.com
- openrouter.ai
- perplexity.ai
- planilha.tramitacaointeligente.com.br
- platform.openai.com
- prosemirror.net
- purl.oclc.org
- radix-ui.com
- seu-app.replit.app
- seu-issuer.example
- stuk.github.io
- together.ai
- unpkg.com
- virtserver.swaggerhub.com
- www.apache.org
- www.appsmakerstore.com
- www.cnj.jus.br
- www.debit.com.br
- www.perplexity.ai
- www.xfa.org

## 📦 Peças principais (dependências)
`@google/genai` · `@hookform/resolvers` · `@radix-ui/react-accordion` · `@radix-ui/react-alert-dialog` · `@radix-ui/react-aspect-ratio` · `@radix-ui/react-avatar` · `@radix-ui/react-checkbox` · `@radix-ui/react-collapsible` · `@radix-ui/react-context-menu` · `@radix-ui/react-dialog` · `@radix-ui/react-dropdown-menu` · `@radix-ui/react-hover-card` · `@radix-ui/react-label` · `@radix-ui/react-menubar` · `@radix-ui/react-navigation-menu` · `@radix-ui/react-popover` · `@radix-ui/react-progress` · `@radix-ui/react-radio-group` · `@radix-ui/react-scroll-area` · `@radix-ui/react-select` · `@radix-ui/react-separator` · `@radix-ui/react-slider` · `@radix-ui/react-slot` · `@radix-ui/react-switch` · `@radix-ui/react-tabs` · `@radix-ui/react-toast` · `@radix-ui/react-toggle` · `@radix-ui/react-toggle-group` · `@radix-ui/react-tooltip` · `@tanstack/react-query` · `@tiptap/core` · `@tiptap/extension-color` · `@tiptap/extension-font-family` · `@tiptap/extension-highlight` · `@tiptap/extension-link` · `@tiptap/extension-table` · `@tiptap/extension-table-cell` · `@tiptap/extension-table-header` · `@tiptap/extension-table-row` · `@tiptap/extension-text-align` · `@tiptap/extension-text-style` · `@tiptap/extension-underline` · `@tiptap/pm` · `@tiptap/react` · `@tiptap/starter-kit` · `class-variance-authority` · `clsx` · `cmdk` · `date-fns` · `docx` · `embla-carousel-react` · `framer-motion` · `input-otp` · `lucide-react` · `mammoth` · `next-themes` · `openai` · `pdfjs-dist` · `react` · `react-day-picker` · `react-dom` · `react-hook-form` · `react-icons` · `react-resizable-panels` · `recharts` · `tailwind-merge` · `tailwindcss-animate` · `vaul` · `wouter` · `zod`

## 🧹 Arquivos com coisa da Replit
- app/assets/regras-fieis.js
- app/service-worker.js
- fonte-replit/client/replit_integrations/audio/index.ts
- fonte-replit/client/src/pages/code-assistant.tsx
- fonte-replit/client/src/pages/configuracoes.tsx
- fonte-replit/client/src/pages/legal-assistant.tsx
- fonte-replit/server/replit_integrations/audio/client.ts
- fonte-replit/server/replit_integrations/batch/utils.ts
- fonte-replit/server/replit_integrations/image/client.ts
- fonte-replit/server/routes.ts
- fonte-replit/src/lib/regras-fieis.js
- service-worker.js

## 🔁 Roteiro para recriar fora da Replit
1. Importar o projeto no Mini SK e tocar em 🏗️ Preparar → ✅ Fazer tudo (tira a Replit, cria os arquivos que faltam).
2. Backend: escolher onde ele vai ficar ligado (Render/Railway grátis) — ou pedir à IA para transformar as rotas em funções do Netlify/Vercel, usando a tabela "O que falta no backend".
3. Banco: criar no Neon ou Supabase e colocar o endereço na variável de ambiente do servidor.
4. Variáveis: cadastrar 18 variável(is) no servidor (lista acima).
5. Testar a prévia; se der erro, 🤖 Mandar os erros para a IA.
6. App: 📲 Instalável (PWA), 📦 APK ou 🖥️ Desktop (.exe) pelo 🏗️ Preparar.

## 🌳 Árvore de arquivos
```
├─ 📁 .github/
│  └─ 📁 workflows/
│     ├─ apk.yml
│     └─ pagina.yml
├─ 📁 app/
│  ├─ 📁 assets/
│  │  ├─ _commonjs-dynamic-modules-TDtrdbi3.js
│  │  ├─ auditoria-embutida.js
│  │  ├─ index-BgWec8kM.js
│  │  ├─ index-C4zU3f5W.js
│  │  ├─ index-DyR0HLhG.css
│  │  ├─ mammoth.browser-CKl07MBh.js
│  │  ├─ pdf-gh-BrLFn.js
│  │  ├─ pdf.worker-BgryrOlp.mjs
│  │  ├─ regras-fieis.js
│  │  ├─ tiptap-C0-As83Z.js
│  │  ├─ ui-oIe3ZHB5.js
│  │  └─ vendor-B26YdgYl.js
│  ├─ 📁 icons/
│  │  ├─ apple-touch-icon.png
│  │  ├─ icon-128.png
│  │  ├─ icon-144.png
│  │  ├─ icon-152.png
│  │  ├─ icon-16.png
│  │  ├─ icon-180.png
│  │  ├─ icon-192.png
│  │  ├─ icon-32.png
│  │  ├─ icon-384.png
│  │  ├─ icon-48.png
│  │  ├─ icon-512.png
│  │  ├─ icon-72.png
│  │  ├─ icon-96.png
│  │  ├─ icon.svg
│  │  ├─ maskable-192.png
│  │  ├─ maskable-512.png
│  │  └─ maskable.svg
│  ├─ _redirects
│  ├─ 404.html
│  ├─ auditoria.html
│  ├─ favicon.ico
│  ├─ favicon.svg
│  ├─ icon-192.png
│  ├─ icon-512.png
│  ├─ icon.svg
│  ├─ index.html
│  ├─ manifest.json
│  ├─ manifest.webmanifest
│  ├─ opengraph.jpg
│  ├─ service-worker.js
│  └─ sw.js
├─ 📁 assinatura/
│  ├─ debug.keystore
│  └─ LEIA-ME.txt
├─ 📁 fonte-replit/
│  ├─ 📁 api/
│  │  └─ .ts
│  ├─ 📁 client/
│  │  ├─ 📁 public/
│  │  │  ├─ auditoria.html
│  │  │  ├─ codigo-formatacao.txt
│  │  │  ├─ comparador.html
│  │  │  ├─ favicon.png
│  │  │  ├─ icon-192.png
│  │  │  ├─ icon-384.png
│  │  │  ├─ icon-512.png
│  │  │  ├─ icon-96.png
│  │  │  ├─ manifest.json
│  │  │  └─ sw.js
│  │  ├─ 📁 replit_integrations/
│  │  │  └─ 📁 audio/
│  │  │     ├─ audio-playback-worklet.js
│  │  │     ├─ audio-utils.ts
│  │  │     ├─ index.ts
│  │  │     ├─ useAudioPlayback.ts
│  │  │     ├─ useVoiceRecorder.ts
│  │  │     └─ useVoiceStream.ts
│  │  ├─ 📁 src/
│  │  │  ├─ 📁 components/
│  │  │  │  ├─ 📁 ui/
│  │  │  │  │  ├─ accordion.tsx
│  │  │  │  │  ├─ alert-dialog.tsx
│  │  │  │  │  ├─ alert.tsx
│  │  │  │  │  ├─ aspect-ratio.tsx
│  │  │  │  │  ├─ avatar.tsx
│  │  │  │  │  ├─ badge.tsx
│  │  │  │  │  ├─ breadcrumb.tsx
│  │  │  │  │  ├─ button.tsx
│  │  │  │  │  ├─ calendar.tsx
│  │  │  │  │  ├─ card.tsx
│  │  │  │  │  ├─ carousel.tsx
│  │  │  │  │  ├─ chart.tsx
│  │  │  │  │  ├─ checkbox.tsx
│  │  │  │  │  ├─ collapsible.tsx
│  │  │  │  │  ├─ command.tsx
│  │  │  │  │  ├─ context-menu.tsx
│  │  │  │  │  ├─ dialog.tsx
│  │  │  │  │  ├─ drawer.tsx
│  │  │  │  │  ├─ dropdown-menu.tsx
│  │  │  │  │  ├─ form.tsx
│  │  │  │  │  ├─ hover-card.tsx
│  │  │  │  │  ├─ input-otp.tsx
│  │  │  │  │  ├─ input.tsx
│  │  │  │  │  ├─ label.tsx
│  │  │  │  │  ├─ menubar.tsx
│  │  │  │  │  ├─ navigation-menu.tsx
│  │  │  │  │  ├─ pagination.tsx
│  │  │  │  │  ├─ popover.tsx
│  │  │  │  │  ├─ progress.tsx
│  │  │  │  │  ├─ radio-group.tsx
│  │  │  │  │  ├─ resizable.tsx
│  │  │  │  │  ├─ scroll-area.tsx
│  │  │  │  │  ├─ select.tsx
│  │  │  │  │  ├─ separator.tsx
│  │  │  │  │  ├─ sheet.tsx
│  │  │  │  │  ├─ sidebar.tsx
│  │  │  │  │  ├─ skeleton.tsx
│  │  │  │  │  ├─ slider.tsx
│  │  │  │  │  ├─ switch.tsx
│  │  │  │  │  ├─ table.tsx
│  │  │  │  │  ├─ tabs.tsx
│  │  │  │  │  ├─ textarea.tsx
│  │  │  │  │  ├─ toast.tsx
│  │  │  │  │  ├─ toaster.tsx
│  │  │  │  │  ├─ toggle-group.tsx
│  │  │  │  │  ├─ toggle.tsx
│  │  │  │  │  └─ tooltip.tsx
│  │  │  │  ├─ pwa-install.tsx
│  │  │  │  ├─ theme-provider.tsx
│  │  │  │  ├─ theme-toggle.tsx
│  │  │  │  └─ tiptap-editor.tsx
│  │  │  ├─ 📁 hooks/
│  │  │  │  ├─ use-mobile.tsx
│  │  │  │  └─ use-toast.ts
│  │  │  ├─ 📁 lib/
│  │  │  │  ├─ queryClient.ts
│  │  │  │  └─ utils.ts
│  │  │  ├─ 📁 pages/
│  │  │  │  ├─ auditoria-financeira.tsx
│  │  │  │  ├─ code-assistant.tsx
│  │  │  │  ├─ comparador-juridico.tsx
│  │  │  │  ├─ comunicacoes-cnj.tsx
│  │  │  │  ├─ configuracoes.tsx
│  │  │  │  ├─ consulta-corporativo.tsx
│  │  │  │  ├─ consulta-pdpj.tsx
│  │  │  │  ├─ consulta-processual.tsx
│  │  │  │  ├─ filtrador.tsx
│  │  │  │  ├─ jurisprudencia.tsx
│  │  │  │  ├─ legal-assistant.tsx
│  │  │  │  ├─ legal-assistant.tsx.recovered
│  │  │  │  ├─ login.tsx
│  │  │  │  ├─ not-found.tsx
│  │  │  │  ├─ painel-processos.tsx
│  │  │  │  ├─ playground.tsx
│  │  │  │  ├─ previdenciario.tsx
│  │  │  │  ├─ robo-djen.tsx
│  │  │  │  ├─ token-generator.tsx
│  │  │  │  └─ tramitacao.tsx
│  │  │  ├─ App.tsx
│  │  │  ├─ index.css
│  │  │  └─ main.tsx
│  │  ├─ api.ts
│  │  ├─ index.html
│  │  └─ index.ts
│  ├─ 📁 migrations/
│  │  ├─ 📁 meta/
│  │  │  ├─ _journal.json
│  │  │  └─ 0000_snapshot.json
│  │  └─ 0000_init.sql
│  ├─ 📁 public/
│  │  ├─ auditoria-embutida.js
│  │  ├─ auditoria.html
│  │  ├─ favicon.svg
│  │  ├─ icon-192.png
│  │  ├─ icon-512.png
│  │  ├─ icon.svg
│  │  ├─ manifest.webmanifest
│  │  ├─ opengraph.jpg
│  │  └─ sw.js
│  ├─ 📁 script/
│  │  └─ build.ts
│  ├─ 📁 server/
│  │  ├─ 📁 replit_integrations/
│  │  │  ├─ 📁 audio/
│  │  │  │  ├─ client.ts
│  │  │  │  ├─ index.ts
│  │  │  │  └─ routes.ts
│  │  │  ├─ 📁 batch/
│  │  │  │  ├─ index.ts
│  │  │  │  └─ utils.ts
│  │  │  ├─ 📁 chat/
│  │  │  │  ├─ index.ts
│  │  │  │  ├─ routes.ts
│  │  │  │  └─ storage.ts
│  │  │  └─ 📁 image/
│  │  │     ├─ client.ts
│  │  │     ├─ index.ts
│  │  │     └─ routes.ts
│  │  ├─ db.ts
│  │  ├─ djen.ts
│  │  ├─ index.ts
│  │  ├─ local-config.ts
│  │  ├─ routes.ts
│  │  ├─ static.ts
│  │  ├─ storage.ts
│  │  └─ vite.ts
│  ├─ 📁 shared/
│  │  ├─ 📁 models/
│  │  │  └─ chat.ts
│  │  ├─ 📁 shared/
│  │  │  └─ schema.ts
│  │  └─ schema.ts
│  ├─ 📁 src/
│  │  ├─ 📁 components/
│  │  │  ├─ 📁 ui/
│  │  │  │  ├─ accordion.tsx
│  │  │  │  ├─ alert-dialog.tsx
│  │  │  │  ├─ alert.tsx
│  │  │  │  ├─ aspect-ratio.tsx
│  │  │  │  ├─ avatar.tsx
│  │  │  │  ├─ badge.tsx
│  │  │  │  ├─ breadcrumb.tsx
│  │  │  │  ├─ button.tsx
│  │  │  │  ├─ calendar.tsx
│  │  │  │  ├─ card.tsx
│  │  │  │  ├─ carousel.tsx
│  │  │  │  ├─ chart.tsx
│  │  │  │  ├─ checkbox.tsx
│  │  │  │  ├─ collapsible.tsx
│  │  │  │  ├─ command.tsx
│  │  │  │  ├─ context-menu.tsx
│  │  │  │  ├─ dialog.tsx
│  │  │  │  ├─ drawer.tsx
│  │  │  │  ├─ dropdown-menu.tsx
│  │  │  │  ├─ form.tsx
│  │  │  │  ├─ hover-card.tsx
│  │  │  │  ├─ input-otp.tsx
│  │  │  │  ├─ input.tsx
│  │  │  │  ├─ label.tsx
│  │  │  │  ├─ menubar.tsx
│  │  │  │  ├─ navigation-menu.tsx
│  │  │  │  ├─ pagination.tsx
│  │  │  │  ├─ popover.tsx
│  │  │  │  ├─ progress.tsx
│  │  │  │  ├─ radio-group.tsx
│  │  │  │  ├─ resizable.tsx
│  │  │  │  ├─ scroll-area.tsx
│  │  │  │  ├─ select.tsx
│  │  │  │  ├─ separator.tsx
│  │  │  │  ├─ sheet.tsx
│  │  │  │  ├─ sidebar.tsx
│  │  │  │  ├─ skeleton.tsx
│  │  │  │  ├─ slider.tsx
│  │  │  │  ├─ switch.tsx
│  │  │  │  ├─ table.tsx
│  │  │  │  ├─ tabs.tsx
│  │  │  │  ├─ textarea.tsx
│  │  │  │  ├─ toast.tsx
│  │  │  │  ├─ toaster.tsx
│  │  │  │  ├─ toggle-group.tsx
│  │  │  │  ├─ toggle.tsx
│  │  │  │  └─ tooltip.tsx
│  │  │  ├─ pwa-install.tsx
│  │  │  ├─ theme-provider.tsx
│  │  │  ├─ theme-toggle.tsx
│  │  │  └─ tiptap-editor.tsx
│  │  ├─ 📁 hooks/
│  │  │  ├─ use-mobile.tsx
│  │  │  └─ use-toast.ts
│  │  ├─ 📁 lib/
│  │  │  ├─ offline-api.ts
│  │  │  ├─ queryClient.ts
│  │  │  ├─ regras-fieis.js
│  │  │  └─ utils.ts
│  │  ├─ 📁 pages/
│  │  │  ├─ auditoria-financeira.tsx
│  │  │  ├─ code-assistant.tsx
│  │  │  ├─ comparador-juridico.tsx
│  │  │  ├─ comunicacoes-cnj.tsx
│  │  │  ├─ configuracoes.tsx
│  │  │  ├─ consulta-corporativo.tsx
│  │  │  ├─ consulta-pdpj.tsx
│  │  │  ├─ consulta-processual.tsx
│  │  │  ├─ filtrador.tsx
│  │  │  ├─ jurisprudencia.tsx
│  │  │  ├─ legal-assistant.tsx
│  │  │  ├─ legal-assistant.tsx.recovered
│  │  │  ├─ login.tsx
│  │  │  ├─ not-found.tsx
│  │  │  ├─ painel-processos.tsx
│  │  │  ├─ playground.tsx
│  │  │  ├─ previdenciario.tsx
│  │  │  ├─ robo-djen.tsx
│  │  │  ├─ token-generator.tsx
│  │  │  └─ tramitacao.tsx
│  │  ├─ App.tsx
│  │  ├─ index.css
│  │  ├─ main.tsx
│  │  └─ vite-env.d.ts
│  ├─ .gitignore
│  ├─ components.json
│  ├─ drizzle.config.ts
│  ├─ index.html
│  ├─ MANUAL_APK_ANDROID.md
│  ├─ MANUAL_APK_ORIENTADO.md
│  ├─ netlify.toml
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ postcss.config.js
│  ├─ README.md
│  ├─ RELATORIO_CORRECOES.md
│  ├─ SECURITY.md
│  ├─ TABELAS_SQL.sql
│  ├─ tailwind.config.ts
│  ├─ tsconfig.json
│  └─ vite.config.ts
├─ 📁 icons/
│  ├─ apple-touch-icon.png
│  ├─ icon-128.png
│  ├─ icon-144.png
│  ├─ icon-152.png
│  ├─ icon-16.png
│  ├─ icon-180.png
│  ├─ icon-192.png
│  ├─ icon-32.png
│  ├─ icon-384.png
│  ├─ icon-48.png
│  ├─ icon-512.png
│  ├─ icon-72.png
│  ├─ icon-96.png
│  ├─ icon.svg
│  ├─ maskable-192.png
│  ├─ maskable-512.png
│  └─ maskable.svg
├─ 📁 scripts/
│  ├─ montar.mjs
│  └─ servir.mjs
├─ .gitignore
├─ capacitor.config.json
├─ favicon.ico
├─ index.html
├─ LEIA-ME.md
├─ manifest.json
├─ netlify.toml
├─ package.json
└─ service-worker.js
```
