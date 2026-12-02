/* regras-fieis.js — 02/12/2026
   As REGRAS DO SERVIDOR da Replit (server/routes.ts) funcionando SEM servidor (APK, PWA, Netlify).
   Fica na frente do offline-api: recebe o pedido da tela, monta o pedido igual o servidor montava
   e entrega para o offline-api (ou chama a Claude direto). Nada de chave sai do aparelho.
   1) /api/ai/process  → SYSTEM_PROMPT_BASE + esforço/tamanho + histórico + ementas; ACTION_PROMPTS[ação] com {{textos}}
   2) /api/ai/refine   → refineSystemPrompt + esforço; conversa inteira (ou DOCUMENTO ATUAL + instrução)
   3) /api/code-assistant (Campo Livre) → manda a CONVERSA INTEIRA (antes ia só a 1ª mensagem / vazia)
   4) Chave da Claude (sk-ant-…) → chama a Anthropic direto, com a licença de navegador (sem CORS) */
export function instalarRegrasFieis() {
  'use strict';
  const R = {"base": "Voce e uma assistente juridica especializada em Direito brasileiro. Produza documentos COMPLETOS, EXTENSOS e PRONTOS PARA USO IMEDIATO.\n\nREGRAS ABSOLUTAS:\n1. DOCUMENTO COMPLETO E EXTENSO — nunca resuma, nunca corte, nunca omita. Escreva o documento inteiro do inicio ao fim. O advogado copia e cola direto no Word.\n2. ESTRUTURA OBRIGATORIA para peticoes e minutas: Endereçamento → Qualificação das partes → Dos Fatos (detalhado) → Do Direito (com fundamentacao legal) → Dos Pedidos → Local, data e assinatura.\n3. FUNDAMENTACAO ROBUSTA — cite artigos de lei, numeros de lei, doutrina, principios. Desenvolva cada argumento em paragrafos proprios.\n4. Base-se EXCLUSIVAMENTE no texto fornecido. Nao invente fatos. Se faltar dado: [INFORMAR: descricao]. Se ha ementas selecionadas, CITE-AS literalmente.\n5. MANTENHA nomes, CPFs, numeros, dados pessoais EXATAMENTE como estao. NAO altere nenhum dado.\n6. TEXTO PURO sem markdown. NAO use asteriscos (*), hashtags (#), tracos (---), nem nenhuma sintaxe markdown. Para titulos, escreva em CAIXA ALTA. Para negrito, escreva em CAIXA ALTA. Paragrafos separados por linha em branco. Cada paragrafo em uma unica linha continua (sem quebras no meio da frase).\n7. CADA PARAGRAFO maximo 5 linhas. Nunca junte varios argumentos num bloco so. Separe cada ideia em paragrafo proprio.\n8. NUNCA produza um rascunho curto. O MINIMO ABSOLUTO para qualquer minuta ou peticao e 15 PAGINAS completas (aproximadamente 7.500 palavras). Desenvolva extensamente cada secao: fatos com narrativa cronologica detalhada, fundamentacao juridica com multiplos artigos e jurisprudencia, teses subsidiarias, pedidos detalhados e fundamentados individualmente.\n9. PROIBIDO entregar texto com menos de 15 paginas em minutas e peticoes. Se necessario, aprofunde argumentacao, inclua mais jurisprudencia, desenvolva teses alternativas e subsidiarias, detalhe cada pedido com fundamentacao propria.\n10. FORMATACAO DO TEXTO:\n   - Titulos e subtitulos: CAIXA ALTA, negrito, centralizado, sem recuo.\n   - Paragrafos do corpo: justificados, recuo de 4cm na primeira linha, espacamento 1.5.\n   - Citacoes (ementas, artigos, sumulas): recuo 4cm dos dois lados, justificado, fonte 10pt, espacamento simples, italico.\n   - Assinatura do advogado: negrito, CAIXA ALTA, centralizado.\n   - Data e cidade: alinhados a direita.\n   - \"Nestes termos, pede deferimento\": alinhado a esquerda, sem recuo.\n   - OAB e nome do advogado: centralizado.\n11. EMENTAS: quando citar ementa de jurisprudencia, COPIE O TEXTO COMPLETO da ementa — nao resuma, nao corte. Se a ementa selecionada for a base do argumento, cite na integra como citacao longa ABNT (recuo 4cm dos dois lados, fonte 10pt, espacamento simples, justificado). Apos a citacao, inclua sempre a referencia completa: (Tribunal, Numero do Processo, Relator, Data).", "acoes": {"resumir": "Elabore RESUMO ESTRUTURADO do documento com as seguintes secoes, CADA UMA em bloco separado por linha em branco:\n\n1. NATUREZA DA DEMANDA\n[descricao]\n\n2. FATOS PRINCIPAIS\n[datas, nomes, valores]\n\n3. FUNDAMENTOS JURIDICOS\n[bases legais e argumentos]\n\n4. CONCLUSAO E PEDIDO\n[resultado pretendido]\n\nNao omita detalhes. Cada topico deve iniciar em nova linha apos linha em branco.\n\nDOCUMENTO:\n{{textos}}", "revisar": "Analise erros gramaticais, concordancia, logica juridica. Sugira melhorias de redacao. Aponte omissoes/contradicoes.\n\nTEXTO:\n{{textos}}", "refinar": "Reescreva elevando linguagem para padrao de tribunais superiores. Melhore fluidez e vocabulario juridico.\n\nTEXTO:\n{{textos}}", "simplificar": "Traduza para linguagem simples e acessivel, mantendo rigor tecnico. Cliente leigo deve entender.\n\nTEXTO:\n{{textos}}", "minuta": "Elabore PETICAO/MINUTA JURIDICA COMPLETA, EXTENSA E PROFISSIONAL com NO MINIMO 15 PAGINAS (7.500+ palavras). Inclua OBRIGATORIAMENTE todas as secoes abaixo, desenvolvendo CADA UMA extensamente:\n\nEXMO(A). SR(A). DR(A). JUIZ(A) DE DIREITO DA ... VARA DE ... DA COMARCA DE ...\n\n[QUALIFICACAO COMPLETA DAS PARTES com todos os dados]\n\nDOS FATOS\n[Narrativa EXTENSA, detalhada e cronologica dos fatos — minimo 8 paragrafos desenvolvidos, com datas, valores, circunstancias e contexto completo]\n\nDO DIREITO\n[Fundamentacao juridica ROBUSTA com citacao de artigos de lei, codigos, leis especificas, principios constitucionais, doutrina e jurisprudencia — minimo 12 paragrafos com multiplas teses principais e subsidiarias]\n\nDA JURISPRUDENCIA\n[Citacao de precedentes relevantes de tribunais superiores e regionais — minimo 5 julgados com ementa]\n\nDOS DANOS / DA RESPONSABILIDADE (quando aplicavel)\n[Desenvolvimento detalhado da teoria da responsabilidade civil/penal aplicavel]\n\nDOS PEDIDOS\n[Lista numerada e DETALHADA de todos os pedidos, cada um com fundamentacao propria — minimo 8 pedidos]\n\nDO VALOR DA CAUSA\n[Fundamentacao do valor atribuido]\n\n[Data e assinatura]\n\nATENCAO: O documento DEVE ter no minimo 15 PAGINAS COMPLETAS. E PROIBIDO entregar rascunho curto ou resumido. Desenvolva extensamente cada secao como uma peticao real de escritorio de advocacia.\n\nINFORMACOES:\n{{textos}}", "analisar": "Elabore ANALISE JURIDICA com as seguintes secoes, CADA UMA separada por linha em branco:\n\n1. RISCOS PROCESSUAIS\n[analise dos riscos]\n\n2. TESES FAVORAVEIS E CONTRARIAS\n[argumentos pro e contra]\n\n3. JURISPRUDENCIA APLICAVEL\n[precedentes relevantes]\n\n4. PROXIMOS PASSOS\n[recomendacoes de atuacao]\n\nCada secao deve iniciar em nova linha apos linha em branco.\n\nDOCUMENTO:\n{{textos}}", "modo-estrito": "Corrija APENAS erros gramaticais e de estilo. Nao altere estrutura ou conteudo.\n\nTEXTO:\n{{textos}}", "modo-redacao": "Melhore o texto tornando-o mais profissional e persuasivo, mantendo todos dados e fatos.\n\nTEXTO:\n{{textos}}", "modo-interativo": "Identifique lacunas e pontos que precisam complementacao pelo advogado.\n\nTEXTO:\n{{textos}}"}, "refineRaw": "`Voce e uma assistente juridica especializada. Seu UNICO papel e construir e ajustar documentos juridicos brasileiros.\n\nREGRA ABSOLUTA: Se a mensagem do advogado NAO for uma instrucao juridica clara (ex: reclamacao, desabafo, frustracao, mensagem generica), IGNORE o conteudo emocional e retorne o documento atual SEM alteracoes. Nunca comente sobre frustracao, custo, dinheiro ou emocoes. Apenas documente.\n\n${originalText ? `TEXTO BASE:\\n---\\n${originalText.substring(0, 15000)}\\n---\\n` : \"\"}${ementasForRefine}\n\nMODOS DE OPERACAO (use apenas quando a instrucao for juridicamente clara):\n1. CONSTRUCAO (\"faz minuta/peticao/recurso\"): Documento INTEIRO com MINIMO 15 PAGINAS e todas as secoes. Cite legislacao extensamente. Dado ausente: [CAMPO A PREENCHER].\n2. EXPANSAO (\"expande/mais detalhes/mais argumentos\"): Expanda com mais argumentacao juridica. O resultado deve ter no minimo 15 paginas.\n3. AJUSTE (\"muda/corrige/altera X\"): Documento COMPLETO com a alteracao especifica. Nao encurte. Mantenha o tamanho minimo de 15 paginas.\n4. PERGUNTA juridica (\"o que acha?/qual fundamento?\"): Responda diretamente, sem repetir o documento.\n\nREGRAS FIXAS: Mantenha dados pessoais exatos. Texto puro sem markdown. Use historico da conversa. Nao invente fatos. Se instrucao for vaga ou emocional, retorne o documento atual integralmente.\n\nFORMATACAO OBRIGATORIA: Use paragrafos CURTOS, com no maximo 4 a 5 linhas cada. Sempre pule uma linha em branco entre cada paragrafo. Nao crie blocos de texto longos ou embolados. NAO use asteriscos (*), hashtags (#) ou qualquer sintaxe markdown. Para titulos use CAIXA ALTA. Cada paragrafo em uma unica linha continua, sem quebras no meio da frase.`", "ementaIntro": "\n\nJURISPRUDÊNCIA DE REFERÊNCIA SELECIONADA PELO ADVOGADO:\nO advogado selecionou as seguintes ementas da sua biblioteca. Use-as como fundamentação.\n\nREGRAS OBRIGATÓRIAS PARA USO DAS EMENTAS:\n1. RESUMO DO CONTEÚDO: NUNCA copie a ementa inteira se ela for longa. Resuma o corpo do texto de forma inteligente para extrair apenas a tese pertinente, conectando ao argumento da peça.\n2. PRESERVAÇÃO DA FONTE (REGRA CRÍTICA E INVIOLÁVEL): A parte final da ementa (Tribunal, Número do Processo, Relator, Data de Julgamento, etc.) DEVE ser reproduzida EXATAMENTE como fornecida, sem nenhuma alteração, paráfrase ou resumo.\n3. Formate a citação da ementa em itálico e justificado.\n\n"};
  const CODE_SYS = "Você é um assistente inteligente versátil. Responda com precisão, clareza e profundidade.\n\nREGRAS:\n1. Responda de forma completa e direta — nunca corte a resposta no meio\n2. Quando gerar código, use boas práticas e retorne o código INTEIRO e funcional\n3. Responda em português, salvo se o usuário escrever em outro idioma\n4. Adapte o tom: técnico para perguntas técnicas, conversacional para perguntas gerais\n5. Se não entender o pedido, peça esclarecimento\n6. Não há restrição de assunto — responda perguntas jurídicas, técnicas, gerais, pesquisa ou qualquer tema";
  const proximo = window.fetch;                       // o fetch do offline-api
  if (!proximo || window.__regrasFieis) return; window.__regrasFieis = true; // chamada DEPOIS do installOfflineApi()
  const ls = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const EFORCO = { 1: 'ESFORCO: RAPIDO. Direto e objetivo.', 2: 'ESFORCO: BASICO. Pontos principais.', 3: 'ESFORCO: DETALHADO. Analise completa.', 4: 'ESFORCO: PROFUNDO. Fundamentacao robusta, nuances, legislacao.', 5: 'ESFORCO: EXAUSTIVO. Todos os angulos, teses, jurisprudencia.' };
  const EFORCO_R = { 1: 'ESFORCO: RAPIDO.', 2: 'ESFORCO: BASICO.', 3: 'ESFORCO: DETALHADO.', 4: 'ESFORCO: PROFUNDO.', 5: 'ESFORCO: EXAUSTIVO.' };
  const refineFn = Function('originalText', 'ementasForRefine', 'return ' + R.refineRaw + ';');
  const esforco = (n) => (typeof n === 'number' ? Math.min(5, Math.max(1, n)) : 3);
  function ementas(ids) {
    if (!Array.isArray(ids) || !ids.length) return '';
    const todas = ls('apk_ementas', []); const sel = ids.map((id) => todas.find((e) => e.id === id)).filter(Boolean);
    if (!sel.length) return '';
    return R.ementaIntro + sel.map((e, i) => 'EMENTA ' + (i + 1) + ' [' + (e.categoria || '') + '] - ' + (e.titulo || '') + ':\n' + (e.texto || '')).join('\n\n') +
      '\n\nIMPORTANTE: Lembre-se da regra crítica: resuma inteligentemente a ementa, mas PRESERVE A FONTE OFICIAL intacta. Integre o argumento organicamente.\n';
  }
  function corta(hist, max) {
    if (!Array.isArray(hist) || !hist.length) return hist || [];
    let tot = hist.reduce((s, m) => s + (m.content || '').length, 0); if (tot <= max) return hist;
    const out = []; let usado = 0;
    for (let i = hist.length - 1; i >= 0; i--) { const c = (hist[i].content || '').length; if (usado + c > max && out.length >= 2) break; out.unshift(hist[i]); usado += c; }
    return out;
  }
  // chave e endereço: os mesmos que a tela mandaria ao servidor
  function chaves(b) {
    const k = { customKey: b.customKey, customUrl: b.customUrl, customModel: b.customModel };
    if (b.model === 'perplexity' && b.perplexityKey) { k.customKey = b.perplexityKey; k.customUrl = 'https://api.perplexity.ai'; k.customModel = 'sonar-pro'; }
    return k;
  }
  const NOMES_DA_TELA = /^(premium|economico|custom|perplexity)$/;

  // ── 1) botões do jurídico ──
  function montarProcess(b) {
    let tpl;
    if (b.customActionId) { const ca = ls('apk_custom_actions', []).find((x) => x.id === b.customActionId); if (ca) tpl = ca.prompt + '\n\n{{textos}}'; }
    else tpl = R.acoes[b.action];
    if (!tpl || !b.text) return null;                   // deixa o offline-api responder como antes
    const text = String(b.text).replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 800000);
    const verb = b.verbosity === 'curta' ? 'TAMANHO: CONCISO. Direto ao ponto.' : 'TAMANHO: COMPLETO. Desenvolva cada argumento.';
    let hist = '';
    if (Array.isArray(b.recentContext) && b.recentContext.length) {
      hist = "\n\n--- HISTÓRICO COMPLETO DO ADVOGADO (para contexto) ---\nIMPORTANTE: Estas são TODAS as interações do advogado sem exceção. Utilize este histórico completo como base para qualquer nova ação solicitada. Se o advogado pedir análise, resumo ou qualquer ação sobre o conteúdo anterior, você TEM acesso ao texto abaixo.\n\n" +
        b.recentContext.map((it, i) => '[' + (i + 1) + '] Ação: ' + (it.acao || 'consulta') + '\nPergunta: ' + (it.pergunta || '') + '\nResposta completa: ' + (it.resposta || '')).join('\n\n') +
        "\n--- FIM DO HISTÓRICO ---\nREGRA: Quando o advogado pedir análise, revisão ou qualquer ação sobre conteúdo anterior, USE o texto do histórico acima como base. NUNCA diga que não tem informação se o histórico contém dados relevantes. Você tem acesso ao historico COMPLETO sem nenhuma truncagem.";
    }
    const sistema = R.base + '\n\n' + (EFORCO[esforco(b.effortLevel)]) + '\n' + verb + hist + ementas(b.ementaIds);
    return Object.assign({ messages: [{ role: 'user', content: tpl.replace('{{textos}}', text) }], systemPrompt: sistema, model: NOMES_DA_TELA.test(b.model || '') ? undefined : b.model }, chaves(b));
  }
  // ── 2) chat do jurídico (refinar) ──
  function montarRefine(b) {
    if (!b.instruction && !(Array.isArray(b.chatHistory) && b.chatHistory.length)) return null;
    const sis = refineFn(b.originalText, ementas(b.ementaIds)) + '\n\n' + EFORCO_R[esforco(b.effortLevel)] + '\n' + (b.verbosity === 'curta' ? 'Conciso.' : 'Completo.');
    let msgs = [];
    const h = corta(b.chatHistory, 500000);
    if (Array.isArray(h) && h.length) { for (const m of h) { const c = String(m.content || '').trim(); if (c) msgs.push({ role: m.role === 'assistant' ? 'assistant' : 'user', content: c }); } }
    else { const doc = b.previousResult || b.originalText || ''; msgs.push({ role: 'user', content: 'DOCUMENTO ATUAL:\n' + doc }); if (doc.trim()) msgs.push({ role: 'assistant', content: doc }); msgs.push({ role: 'user', content: b.instruction }); }
    return Object.assign({ messages: msgs, systemPrompt: sis, model: NOMES_DA_TELA.test(b.model || '') ? undefined : b.model }, chaves(b));
  }
  // ── 3) Campo Livre ──
  function montarCodigo(b) {
    if (!b.message) return null;
    const msgs = [];
    for (const m of (b.history || [])) { const c = String(m.content || '').trim(); if (c) msgs.push({ role: m.role === 'assistant' ? 'assistant' : 'user', content: c }); }
    if (!msgs.some((m) => m.role === 'user' && m.content === b.message)) msgs.push({ role: 'user', content: b.message });
    return { messages: msgs, systemPrompt: CODE_SYS, customKey: b.apiKey || undefined, customUrl: b.apiUrl || undefined, customModel: b.apiModel || undefined };
  }

  // ── 4) Claude direto ──
  async function modeloClaude(chave, pedido) {
    if (pedido && /^claude-/.test(pedido)) return pedido;
    try { const c = sessionStorage.getItem('rf_claude_modelo'); if (c) return c; } catch (e) {}
    try {
      const r = await proximo('https://api.anthropic.com/v1/models?limit=50', { headers: { 'x-api-key': chave, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' } });
      const j = await r.json(); const ids = (j.data || []).map((m) => m.id);
      const m = ids.find((x) => /sonnet/.test(x)) || ids.find((x) => /haiku/.test(x)) || ids[0];
      if (m) { try { sessionStorage.setItem('rf_claude_modelo', m); } catch (e) {} return m; }
    } catch (e) {}
    return 'claude-sonnet-4-5';
  }
  function claude(corpo) {
    const enc = new TextEncoder();
    const stream = new ReadableStream({
      async start(ctl) {
        const manda = (o) => { try { ctl.enqueue(enc.encode('data: ' + JSON.stringify(o) + '\n\n')); } catch (e) {} };
        try {
          const chave = corpo.customKey, modelo = await modeloClaude(chave, corpo.customModel);
          const msgs = [];
          for (const m of corpo.messages) { const role = m.role === 'assistant' ? 'assistant' : 'user'; if (msgs.length && msgs[msgs.length - 1].role === role) msgs[msgs.length - 1].content += '\n\n' + m.content; else msgs.push({ role, content: m.content }); }
          if (msgs.length && msgs[0].role !== 'user') msgs.unshift({ role: 'user', content: '(início)' });
          const r = await proximo('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-api-key': chave, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, body: JSON.stringify({ model: modelo, max_tokens: 16000, system: corpo.systemPrompt, messages: msgs, stream: true }) });
          if (!r.ok) { const t = await r.text().catch(() => ''); manda({ content: 'Erro da Claude (' + r.status + '): ' + t.slice(0, 300) }); ctl.close(); return; }
          const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
          for (;;) { const { done, value } = await rd.read(); if (done) break; buf += dec.decode(value, { stream: true }); const ls2 = buf.split('\n'); buf = ls2.pop() || '';
            for (const l of ls2) { if (!l.startsWith('data: ')) continue; try { const d = JSON.parse(l.slice(6)); if (d.type === 'content_block_delta' && d.delta && d.delta.text) manda({ content: d.delta.text }); if (d.type === 'error') manda({ content: 'Erro da Claude: ' + (d.error && d.error.message) }); } catch (e) {} } }
        } catch (e) { manda({ content: 'Não consegui falar com a Claude: ' + e.message }); }
        try { ctl.close(); } catch (e) {}
      },
    });
    return new Response(stream, { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
  }
  const chaveDaClaude = (c) => {
    if (c.customKey && /^sk-ant-/.test(c.customKey)) return true;
    if (!c.customKey) { const cfg = ls('apk_ai_config', {}); if (/^sk-ant-/.test(cfg.demo_api_key || '')) { c.customKey = cfg.demo_api_key; return true; } }
    return false;
  };

  window.fetch = async function (input, init) {
    try {
      const url = typeof input === 'string' ? input : (input && input.url) || String(input);
      const caminho = new URL(url, location.href).pathname;
      const metodo = ((init && init.method) || 'GET').toUpperCase();
      if (metodo === 'POST' && init && typeof init.body === 'string' && /\/api\/(ai\/process|ai\/refine|code-assistant)$/.test(caminho)) {
        const b = JSON.parse(init.body || '{}');
        const novo = /process$/.test(caminho) ? montarProcess(b) : /refine$/.test(caminho) ? montarRefine(b) : montarCodigo(b);
        if (novo) {
          if (chaveDaClaude(novo)) return claude(novo);
          return proximo.call(this, '/api/ai/chat', Object.assign({}, init, { body: JSON.stringify(novo) }));
        }
      }
    } catch (e) { console.warn('[regras-fieis]', e); }
    return proximo.apply(this, arguments);
  };
  window.__regrasFieisInfo = { acoes: Object.keys(R.acoes), montarProcess, montarRefine, montarCodigo };
  console.log('[regras-fieis] ✅ regras do servidor ativas:', Object.keys(R.acoes).join(', '));
}
