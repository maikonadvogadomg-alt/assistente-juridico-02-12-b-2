-- ============================================================
-- ASSISTENTE JURÍDICO IA — Script de Criação de Tabelas
-- PostgreSQL (Neon, Supabase, ou qualquer Postgres 14+)
-- ============================================================
-- Execute este script no seu banco de dados PostgreSQL para
-- criar todas as tabelas necessárias para o servidor ativo.
-- No modo offline/APK, os dados ficam no localStorage.
-- ============================================================

-- Extensão para UUID
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ── Usuários ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id          VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  username    TEXT NOT NULL UNIQUE,
  password    TEXT NOT NULL
);

-- ── Configurações do App ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS app_settings (
  key         TEXT PRIMARY KEY,
  value       TEXT NOT NULL,
  updated_at  TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ── Snippets (Playground) ────────────────────────────────────
CREATE TABLE IF NOT EXISTS snippets (
  id    VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL DEFAULT 'Untitled',
  html  TEXT NOT NULL DEFAULT '',
  css   TEXT NOT NULL DEFAULT '',
  js    TEXT NOT NULL DEFAULT '',
  mode  TEXT NOT NULL DEFAULT 'html'
);

-- ── Ações Personalizadas ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS custom_actions (
  id          VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  label       TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  prompt      TEXT NOT NULL
);

-- ── Ementas ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ementas (
  id        VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo    TEXT NOT NULL,
  categoria TEXT NOT NULL DEFAULT 'Geral',
  texto     TEXT NOT NULL
);

-- ── Templates de Prompt ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS prompt_templates (
  id        VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo    TEXT NOT NULL,
  categoria TEXT NOT NULL DEFAULT 'Geral',
  texto     TEXT NOT NULL
);

-- ── Templates de Documento ───────────────────────────────────
CREATE TABLE IF NOT EXISTS doc_templates (
  id            VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo        TEXT NOT NULL,
  categoria     TEXT NOT NULL DEFAULT 'Geral',
  conteudo      TEXT NOT NULL,
  docx_base64   TEXT,
  docx_filename TEXT
);

-- ── Histórico de IA ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ai_history (
  id             VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  action         TEXT NOT NULL,
  input_preview  TEXT NOT NULL DEFAULT '',
  result         TEXT NOT NULL,
  model          TEXT DEFAULT '',
  provider       TEXT DEFAULT '',
  input_tokens   INTEGER DEFAULT 0,
  output_tokens  INTEGER DEFAULT 0,
  estimated_cost REAL DEFAULT 0,
  chat_history   JSONB,
  created_at     TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ── Pareceres Compartilhados ─────────────────────────────────
CREATE TABLE IF NOT EXISTS shared_pareceres (
  id         VARCHAR PRIMARY KEY,
  html       TEXT NOT NULL,
  processo   TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ── Processos Monitorados (Painel) ───────────────────────────
CREATE TABLE IF NOT EXISTS processos_monitorados (
  id                       VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  numero                   TEXT NOT NULL,
  tribunal                 TEXT NOT NULL,
  apelido                  TEXT NOT NULL DEFAULT '',
  classe                   TEXT NOT NULL DEFAULT '',
  orgao_julgador           TEXT NOT NULL DEFAULT '',
  data_ajuizamento         TEXT NOT NULL DEFAULT '',
  ultima_movimentacao      TEXT NOT NULL DEFAULT '',
  ultima_movimentacao_data TEXT NOT NULL DEFAULT '',
  assuntos                 TEXT NOT NULL DEFAULT '',
  status                   TEXT NOT NULL DEFAULT 'ativo',
  created_at               TIMESTAMP DEFAULT NOW() NOT NULL,
  updated_at               TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ── Tramitação — Publicações ─────────────────────────────────
CREATE TABLE IF NOT EXISTS tramitacao_publicacoes (
  id                       VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  ext_id                   TEXT NOT NULL UNIQUE,
  idempotency_key          TEXT,
  numero_processo          TEXT NOT NULL DEFAULT '',
  numero_processo_mascara  TEXT NOT NULL DEFAULT '',
  tribunal                 TEXT NOT NULL DEFAULT '',
  orgao                    TEXT NOT NULL DEFAULT '',
  classe                   TEXT NOT NULL DEFAULT '',
  texto                    TEXT NOT NULL DEFAULT '',
  disponibilizacao_date    TEXT NOT NULL DEFAULT '',
  publicacao_date          TEXT NOT NULL DEFAULT '',
  inicio_prazo_date        TEXT NOT NULL DEFAULT '',
  link_tramitacao          TEXT NOT NULL DEFAULT '',
  link_tribunal            TEXT NOT NULL DEFAULT '',
  destinatarios            TEXT NOT NULL DEFAULT '[]',
  advogados                TEXT NOT NULL DEFAULT '[]',
  lida                     TEXT NOT NULL DEFAULT 'nao',
  created_at               TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ── Robô DJEN — Clientes ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS djen_clientes (
  id              VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  nome_completo   TEXT NOT NULL,
  email           TEXT NOT NULL DEFAULT '',
  tratamento      TEXT NOT NULL DEFAULT '',
  nome_caso       TEXT NOT NULL DEFAULT '',
  numero_processo TEXT NOT NULL,
  created_at      TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ── Robô DJEN — Publicações ──────────────────────────────────
CREATE TABLE IF NOT EXISTS djen_publicacoes (
  id              VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  execucao_id     TEXT NOT NULL DEFAULT '',
  numero_processo TEXT NOT NULL,
  texto           TEXT NOT NULL DEFAULT '',
  inicio_sessao   TEXT NOT NULL DEFAULT '',
  fim_sessao      TEXT NOT NULL DEFAULT '',
  prazo_oral      TEXT NOT NULL DEFAULT '',
  link_documento  TEXT NOT NULL DEFAULT '',
  cliente_id      TEXT NOT NULL DEFAULT '',
  cliente_nome    TEXT NOT NULL DEFAULT '',
  email_status    TEXT NOT NULL DEFAULT 'nao_enviado',
  created_at      TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ── Robô DJEN — Execuções ────────────────────────────────────
CREATE TABLE IF NOT EXISTS djen_execucoes (
  id                 VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  status             TEXT NOT NULL DEFAULT 'executando',
  total_publicacoes  TEXT NOT NULL DEFAULT '0',
  processadas        TEXT NOT NULL DEFAULT '0',
  com_erro           TEXT NOT NULL DEFAULT '0',
  ignoradas          TEXT NOT NULL DEFAULT '0',
  log                TEXT NOT NULL DEFAULT '',
  created_at         TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ── Conversas (Chat) ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS conversations (
  id         SERIAL PRIMARY KEY,
  title      TEXT NOT NULL DEFAULT 'Nova Conversa',
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ── Mensagens (Chat) ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS messages (
  id              SERIAL PRIMARY KEY,
  conversation_id INTEGER NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  role            TEXT NOT NULL,
  content         TEXT NOT NULL,
  created_at      TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ── Índices para performance ──────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_ai_history_created_at ON ai_history(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_processos_numero ON processos_monitorados(numero);
CREATE INDEX IF NOT EXISTS idx_tram_pubs_ext_id ON tramitacao_publicacoes(ext_id);
CREATE INDEX IF NOT EXISTS idx_tram_pubs_lida ON tramitacao_publicacoes(lida);
CREATE INDEX IF NOT EXISTS idx_djen_pubs_processo ON djen_publicacoes(numero_processo);
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id);

-- ============================================================
-- FIM DO SCRIPT
-- ============================================================
-- Como usar:
-- 1. No Neon (neon.tech): abra o SQL Editor e cole este script
-- 2. No Supabase: vá em SQL Editor e execute
-- 3. No pgAdmin/DBeaver: conecte ao banco e execute
-- 4. Na página de Configurações do app: cole a DATABASE_URL
--    do seu banco no campo "URL do Banco de Dados"
-- ============================================================
