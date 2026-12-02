# 🧬 Receita para recriar: Assistente IA Jurídico

_Gerada sem IA, lendo 306 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** Assistente IA Jurídico
- **Partes de código:** 218 (152 tela, 39 logica, 19 servidor, 5 dados, 3 estilo)
- **Tem servidor (rotas /api):** sim — veja o passo do servidor
- **Peças de fora (bibliotecas):** ${t}, @google/genai, @radix-ui/react-accordion, @radix-ui/react-alert-dialog, @radix-ui/react-aspect-ratio, @radix-ui/react-avatar, @radix-ui/react-checkbox, @radix-ui/react-collapsible, @radix-ui/react-context-menu, @radix-ui/react-dialog, @radix-ui/react-dropdown-menu, @radix-ui/react-hover-card, @radix-ui/react-label, @radix-ui/react-menubar, @radix-ui/react-navigation-menu, @radix-ui/react-popover, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, @radix-ui/react-select, @radix-ui/react-separator, @radix-ui/react-slider, @radix-ui/react-slot, @radix-ui/react-switch, @radix-ui/react-tabs, @radix-ui/react-toast, @radix-ui/react-toggle, @radix-ui/react-toggle-group, @radix-ui/react-tooltip, @shared/schema…

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-init.js         ← dados (era fonte-replit/migrations/0000_init.sql)
js/15-db.js           ← dados (era fonte-replit/server/db.ts)
js/20-schema.js       ← dados (era fonte-replit/shared/schema.ts)
js/25-schema.js       ← Stub de tipos para build offline — sem drizzle-orm (era fonte-replit/shared/shared/schema.ts)
js/30-tabelas-sql.js  ← dados (era fonte-replit/TABELAS_SQL.sql)
js/35-commonjs-dynamic-modules-tdtrd.js← logica (era app/assets/_commonjs-dynamic-modules-TDtrdbi3.js)
js/40-auditoria-embutida.js← Auditoria Master embutida no app (02/12): aparece mesmo se o APK não c (era app/assets/auditoria-embutida.js)
js/45-vendor-b26ydgyl.js← logica (era app/assets/vendor-B26YdgYl.js)
js/50-index-bgwec8km.js← logica (era app/assets/index-BgWec8kM.js)
js/55-mammoth-browser-ckl07mbh.js← logica (era app/assets/mammoth.browser-CKl07MBh.js)
js/60-pdf-gh-brlfn.js ← logica (era app/assets/pdf-gh-BrLFn.js)
js/65-regras-fieis.js ← regras-fieis.js — 02/12/2026 As REGRAS DO SERVIDOR da Replit (server/r (era app/assets/regras-fieis.js)
js/70-ui-oie3zhb5.js  ← logica (era app/assets/ui-oIe3ZHB5.js)
js/75-tiptap-c0-as83z.js← logica (era app/assets/tiptap-C0-As83Z.js)
js/80-api.js          ← logica (era fonte-replit/client/api.ts)
js/85-local-config.js ← servidor (era fonte-replit/server/local-config.ts)
js/90-storage.js      ← servidor (era fonte-replit/server/storage.ts)
js/91-djen.js         ← Robô Jurídico DJEN — Lógica de consulta e processamento Consulta a API (era fonte-replit/server/djen.ts)
js/92-routes.js       ← servidor (era fonte-replit/server/routes.ts)
js/93-static.js       ← servidor (era fonte-replit/server/static.ts)
js/94-client.js       ← logica (era fonte-replit/client/index.ts)
js/95-audio-playback-worklet.js← Reusable AudioWorklet for streaming PCM16 audio playback. Place in pub (era fonte-replit/client/replit_integrations/audio/audio-playback-worklet.js)
js/96-audio-utils.js  ← Audio utility functions for voice chat. Handles PCM16 decoding and Aud (era fonte-replit/client/replit_integrations/audio/audio-utils.ts)
js/97-audio.js        ← logica (era fonte-replit/client/replit_integrations/audio/index.ts)
js/98-useaudioplayback.js← React hook for streaming audio playback using AudioWorklet. Supports r (era fonte-replit/client/replit_integrations/audio/useAudioPlayback.ts)
js/98-usevoicerecorder.js← React hook for voice recording using MediaRecorder API. Records audio  (era fonte-replit/client/replit_integrations/audio/useVoiceRecorder.ts)
js/98-usevoicestream.js← React hook for handling SSE voice streaming responses. Converts audio  (era fonte-replit/client/replit_integrations/audio/useVoiceStream.ts)
js/98-use-mobile.js   ← logica (era fonte-replit/client/src/hooks/use-mobile.tsx)
js/98-use-toast.js    ← logica (era fonte-replit/client/src/hooks/use-toast.ts)
js/98-queryclient.js  ← logica (era fonte-replit/client/src/lib/queryClient.ts)
js/98-utils.js        ← logica (era fonte-replit/client/src/lib/utils.ts)
js/98-app.js          ← tela (era fonte-replit/client/src/App.tsx)
js/98-drizzle-config.js← logica (era fonte-replit/drizzle.config.ts)
js/98-postcss-config.js← logica (era fonte-replit/postcss.config.js)
js/98-auditoria-embutida.js← Auditoria Master embutida no app (02/12): aparece mesmo se o APK não c (era fonte-replit/public/auditoria-embutida.js)
js/98-build.js        ← logica (era fonte-replit/script/build.ts)
js/98-chat.js         ← logica (era fonte-replit/shared/models/chat.ts)
js/98-use-mobile.js   ← logica (era fonte-replit/src/hooks/use-mobile.tsx)
js/98-use-toast.js    ← logica (era fonte-replit/src/hooks/use-toast.ts)
js/98-offline-api.js  ← Interceptor de API para modo offline/APK Redireciona chamadas /api/ pa (era fonte-replit/src/lib/offline-api.ts)
js/98-queryclient.js  ← logica (era fonte-replit/src/lib/queryClient.ts)
js/98-regras-fieis.js ← regras-fieis.js — 02/12/2026 As REGRAS DO SERVIDOR da Replit (server/r (era fonte-replit/src/lib/regras-fieis.js)
js/98-utils.js        ← logica (era fonte-replit/src/lib/utils.ts)
js/98-app.js          ← tela (era fonte-replit/src/App.tsx)
js/98-vite-env-d.js   ← / <reference types="vite/client" /> (era fonte-replit/src/vite-env.d.ts)
js/98-tailwind-config.js← logica (era fonte-replit/tailwind.config.ts)
js/98-vite-config.js  ← logica (era fonte-replit/vite.config.ts)
js/98-montar.js       ← npm run build → copia o app (pasta app/) para dist/, sem precisar inst (era scripts/montar.mjs)
js/98-servir.js       ← npm start → abre a pasta dist (com as rotas do app, igual o Netlify) e (era scripts/servir.mjs)
js/98-parte.js        ← servidor (era fonte-replit/api/.ts)
js/98-vite.js         ← servidor (era fonte-replit/server/vite.ts)
js/98-server.js       ← servidor (era fonte-replit/server/index.ts)
js/98-client.js       ← servidor (era fonte-replit/server/replit_integrations/audio/client.ts)
js/98-audio.js        ← servidor (era fonte-replit/server/replit_integrations/audio/index.ts)
js/98-storage.js      ← servidor (era fonte-replit/server/replit_integrations/chat/storage.ts)
js/98-routes.js       ← servidor (era fonte-replit/server/replit_integrations/audio/routes.ts)
js/98-batch.js        ← servidor (era fonte-replit/server/replit_integrations/batch/index.ts)
js/98-utils.js        ← servidor (era fonte-replit/server/replit_integrations/batch/utils.ts)
js/98-chat.js         ← servidor (era fonte-replit/server/replit_integrations/chat/index.ts)
js/98-routes.js       ← servidor (era fonte-replit/server/replit_integrations/chat/routes.ts)
js/98-client.js       ← servidor (era fonte-replit/server/replit_integrations/image/client.ts)
js/98-image.js        ← servidor (era fonte-replit/server/replit_integrations/image/index.ts)
js/98-routes.js       ← servidor (era fonte-replit/server/replit_integrations/image/routes.ts)
js/98-index-c4zu3f5w.js← tela (era app/assets/index-C4zU3f5W.js)
js/98-404.js          ← Assistente IA Jurídico (era app/404.html)
js/98-auditoria.js    ← Auditoria Master - Dr. MAIKON DA ROCHA CALDEIRA — ⚖️ Auditoria Pericia (era app/auditoria.html)
js/98-app.js          ← Assistente IA Jurídico (era app/index.html)
js/98-client.js       ← Assistente Jurídico IA (era fonte-replit/client/index.html)
js/98-auditoria.js    ← Auditoria Master - Dr. MAIKON DA ROCHA CALDEIRA — ⚖️ Auditoria Pericia (era fonte-replit/client/public/auditoria.html)
js/98-comparador.js   ← Comparador Jurídico — TJMG + BCB — Comparador Juridico — TJMG (Fator)  (era fonte-replit/client/public/comparador.html)
js/98-pwa-install.js  ← tela (era fonte-replit/client/src/components/pwa-install.tsx)
js/98-theme-provider.js← tela (era fonte-replit/client/src/components/theme-provider.tsx)
js/98-theme-toggle.js ← tela (era fonte-replit/client/src/components/theme-toggle.tsx)
js/98-tiptap-editor.js← tela (era fonte-replit/client/src/components/tiptap-editor.tsx)
js/98-accordion.js    ← tela (era fonte-replit/client/src/components/ui/accordion.tsx)
js/98-alert-dialog.js ← tela (era fonte-replit/client/src/components/ui/alert-dialog.tsx)
js/98-alert.js        ← tela (era fonte-replit/client/src/components/ui/alert.tsx)
js/98-aspect-ratio.js ← tela (era fonte-replit/client/src/components/ui/aspect-ratio.tsx)
js/98-avatar.js       ← tela (era fonte-replit/client/src/components/ui/avatar.tsx)
js/98-badge.js        ← tela (era fonte-replit/client/src/components/ui/badge.tsx)
js/98-breadcrumb.js   ← tela (era fonte-replit/client/src/components/ui/breadcrumb.tsx)
js/98-button.js       ← tela (era fonte-replit/client/src/components/ui/button.tsx)
js/98-calendar.js     ← tela (era fonte-replit/client/src/components/ui/calendar.tsx)
js/98-card.js         ← tela (era fonte-replit/client/src/components/ui/card.tsx)
js/98-carousel.js     ← tela (era fonte-replit/client/src/components/ui/carousel.tsx)
js/98-chart.js        ← tela (era fonte-replit/client/src/components/ui/chart.tsx)
js/98-checkbox.js     ← tela (era fonte-replit/client/src/components/ui/checkbox.tsx)
js/98-collapsible.js  ← tela (era fonte-replit/client/src/components/ui/collapsible.tsx)
js/98-command.js      ← tela (era fonte-replit/client/src/components/ui/command.tsx)
js/98-context-menu.js ← tela (era fonte-replit/client/src/components/ui/context-menu.tsx)
js/98-dialog.js       ← tela (era fonte-replit/client/src/components/ui/dialog.tsx)
js/98-drawer.js       ← tela (era fonte-replit/client/src/components/ui/drawer.tsx)
js/98-dropdown-menu.js← tela (era fonte-replit/client/src/components/ui/dropdown-menu.tsx)
js/98-form.js         ← tela (era fonte-replit/client/src/components/ui/form.tsx)
js/98-hover-card.js   ← tela (era fonte-replit/client/src/components/ui/hover-card.tsx)
js/98-input-otp.js    ← tela (era fonte-replit/client/src/components/ui/input-otp.tsx)
js/98-input.js        ← tela (era fonte-replit/client/src/components/ui/input.tsx)
js/98-label.js        ← tela (era fonte-replit/client/src/components/ui/label.tsx)
js/98-menubar.js      ← tela (era fonte-replit/client/src/components/ui/menubar.tsx)
js/98-navigation-menu.js← tela (era fonte-replit/client/src/components/ui/navigation-menu.tsx)
js/98-pagination.js   ← tela (era fonte-replit/client/src/components/ui/pagination.tsx)
js/98-popover.js      ← tela (era fonte-replit/client/src/components/ui/popover.tsx)
js/98-progress.js     ← tela (era fonte-replit/client/src/components/ui/progress.tsx)
js/98-radio-group.js  ← tela (era fonte-replit/client/src/components/ui/radio-group.tsx)
js/98-resizable.js    ← tela (era fonte-replit/client/src/components/ui/resizable.tsx)
js/98-scroll-area.js  ← tela (era fonte-replit/client/src/components/ui/scroll-area.tsx)
js/98-select.js       ← tela (era fonte-replit/client/src/components/ui/select.tsx)
js/98-separator.js    ← tela (era fonte-replit/client/src/components/ui/separator.tsx)
js/98-sheet.js        ← tela (era fonte-replit/client/src/components/ui/sheet.tsx)
js/98-sidebar.js      ← tela (era fonte-replit/client/src/components/ui/sidebar.tsx)
js/98-skeleton.js     ← tela (era fonte-replit/client/src/components/ui/skeleton.tsx)
js/98-slider.js       ← tela (era fonte-replit/client/src/components/ui/slider.tsx)
js/98-switch.js       ← tela (era fonte-replit/client/src/components/ui/switch.tsx)
js/98-table.js        ← tela (era fonte-replit/client/src/components/ui/table.tsx)
js/98-tabs.js         ← tela (era fonte-replit/client/src/components/ui/tabs.tsx)
js/98-textarea.js     ← tela (era fonte-replit/client/src/components/ui/textarea.tsx)
js/98-toast.js        ← tela (era fonte-replit/client/src/components/ui/toast.tsx)
js/98-toaster.js      ← tela (era fonte-replit/client/src/components/ui/toaster.tsx)
js/98-toggle-group.js ← tela (era fonte-replit/client/src/components/ui/toggle-group.tsx)
js/98-toggle.js       ← tela (era fonte-replit/client/src/components/ui/toggle.tsx)
js/98-tooltip.js      ← tela (era fonte-replit/client/src/components/ui/tooltip.tsx)
js/98-auditoria-financeira.js← tela (era fonte-replit/client/src/pages/auditoria-financeira.tsx)
js/98-code-assistant.js← tela (era fonte-replit/client/src/pages/code-assistant.tsx)
js/98-comparador-juridico.js← tela (era fonte-replit/client/src/pages/comparador-juridico.tsx)
js/98-comunicacoes-cnj.js← tela (era fonte-replit/client/src/pages/comunicacoes-cnj.tsx)
js/98-configuracoes.js← tela (era fonte-replit/client/src/pages/configuracoes.tsx)
js/98-consulta-corporativo.js← tela (era fonte-replit/client/src/pages/consulta-corporativo.tsx)
js/98-consulta-pdpj.js← tela (era fonte-replit/client/src/pages/consulta-pdpj.tsx)
js/98-consulta-processual.js← tela (era fonte-replit/client/src/pages/consulta-processual.tsx)
js/98-filtrador.js    ← tela (era fonte-replit/client/src/pages/filtrador.tsx)
js/98-jurisprudencia.js← tela (era fonte-replit/client/src/pages/jurisprudencia.tsx)
js/98-legal-assistant.js← tela (era fonte-replit/client/src/pages/legal-assistant.tsx)
js/98-login.js        ← tela (era fonte-replit/client/src/pages/login.tsx)
js/98-not-found.js    ← tela (era fonte-replit/client/src/pages/not-found.tsx)
js/98-painel-processos.js← tela (era fonte-replit/client/src/pages/painel-processos.tsx)
js/98-playground.js   ← tela (era fonte-replit/client/src/pages/playground.tsx)
js/98-previdenciario.js← tela (era fonte-replit/client/src/pages/previdenciario.tsx)
js/98-robo-djen.js    ← tela (era fonte-replit/client/src/pages/robo-djen.tsx)
js/98-token-generator.js← tela (era fonte-replit/client/src/pages/token-generator.tsx)
js/98-tramitacao.js   ← tela (era fonte-replit/client/src/pages/tramitacao.tsx)
js/98-fonte-replit.js ← Assistente IA Jurídico (era fonte-replit/index.html)
js/98-auditoria.js    ← Auditoria Master - Dr. MAIKON DA ROCHA CALDEIRA — ⚖️ Auditoria Pericia (era fonte-replit/public/auditoria.html)
js/98-pwa-install.js  ← tela (era fonte-replit/src/components/pwa-install.tsx)
js/98-theme-provider.js← tela (era fonte-replit/src/components/theme-provider.tsx)
js/98-theme-toggle.js ← tela (era fonte-replit/src/components/theme-toggle.tsx)
js/98-tiptap-editor.js← tela (era fonte-replit/src/components/tiptap-editor.tsx)
js/98-accordion.js    ← tela (era fonte-replit/src/components/ui/accordion.tsx)
js/98-alert-dialog.js ← tela (era fonte-replit/src/components/ui/alert-dialog.tsx)
js/98-alert.js        ← tela (era fonte-replit/src/components/ui/alert.tsx)
js/98-aspect-ratio.js ← tela (era fonte-replit/src/components/ui/aspect-ratio.tsx)
js/98-avatar.js       ← tela (era fonte-replit/src/components/ui/avatar.tsx)
js/98-badge.js        ← tela (era fonte-replit/src/components/ui/badge.tsx)
js/98-breadcrumb.js   ← tela (era fonte-replit/src/components/ui/breadcrumb.tsx)
js/98-button.js       ← tela (era fonte-replit/src/components/ui/button.tsx)
js/98-calendar.js     ← tela (era fonte-replit/src/components/ui/calendar.tsx)
js/98-card.js         ← tela (era fonte-replit/src/components/ui/card.tsx)
js/98-carousel.js     ← tela (era fonte-replit/src/components/ui/carousel.tsx)
js/98-chart.js        ← tela (era fonte-replit/src/components/ui/chart.tsx)
js/98-checkbox.js     ← tela (era fonte-replit/src/components/ui/checkbox.tsx)
js/98-collapsible.js  ← tela (era fonte-replit/src/components/ui/collapsible.tsx)
js/98-command.js      ← tela (era fonte-replit/src/components/ui/command.tsx)
js/98-context-menu.js ← tela (era fonte-replit/src/components/ui/context-menu.tsx)
js/98-dialog.js       ← tela (era fonte-replit/src/components/ui/dialog.tsx)
js/98-drawer.js       ← tela (era fonte-replit/src/components/ui/drawer.tsx)
js/98-dropdown-menu.js← tela (era fonte-replit/src/components/ui/dropdown-menu.tsx)
js/98-form.js         ← tela (era fonte-replit/src/components/ui/form.tsx)
js/98-hover-card.js   ← tela (era fonte-replit/src/components/ui/hover-card.tsx)
js/98-input-otp.js    ← tela (era fonte-replit/src/components/ui/input-otp.tsx)
js/98-input.js        ← tela (era fonte-replit/src/components/ui/input.tsx)
js/98-label.js        ← tela (era fonte-replit/src/components/ui/label.tsx)
js/98-menubar.js      ← tela (era fonte-replit/src/components/ui/menubar.tsx)
js/98-navigation-menu.js← tela (era fonte-replit/src/components/ui/navigation-menu.tsx)
js/98-pagination.js   ← tela (era fonte-replit/src/components/ui/pagination.tsx)
js/98-popover.js      ← tela (era fonte-replit/src/components/ui/popover.tsx)
js/98-progress.js     ← tela (era fonte-replit/src/components/ui/progress.tsx)
js/98-radio-group.js  ← tela (era fonte-replit/src/components/ui/radio-group.tsx)
js/98-resizable.js    ← tela (era fonte-replit/src/components/ui/resizable.tsx)
js/98-scroll-area.js  ← tela (era fonte-replit/src/components/ui/scroll-area.tsx)
js/98-select.js       ← tela (era fonte-replit/src/components/ui/select.tsx)
js/98-separator.js    ← tela (era fonte-replit/src/components/ui/separator.tsx)
js/98-sheet.js        ← tela (era fonte-replit/src/components/ui/sheet.tsx)
js/98-sidebar.js      ← tela (era fonte-replit/src/components/ui/sidebar.tsx)
js/98-skeleton.js     ← tela (era fonte-replit/src/components/ui/skeleton.tsx)
js/98-slider.js       ← tela (era fonte-replit/src/components/ui/slider.tsx)
js/98-switch.js       ← tela (era fonte-replit/src/components/ui/switch.tsx)
js/98-table.js        ← tela (era fonte-replit/src/components/ui/table.tsx)
js/98-tabs.js         ← tela (era fonte-replit/src/components/ui/tabs.tsx)
js/98-textarea.js     ← tela (era fonte-replit/src/components/ui/textarea.tsx)
js/98-toast.js        ← tela (era fonte-replit/src/components/ui/toast.tsx)
js/98-toaster.js      ← tela (era fonte-replit/src/components/ui/toaster.tsx)
js/98-toggle-group.js ← tela (era fonte-replit/src/components/ui/toggle-group.tsx)
js/98-toggle.js       ← tela (era fonte-replit/src/components/ui/toggle.tsx)
js/98-tooltip.js      ← tela (era fonte-replit/src/components/ui/tooltip.tsx)
js/98-auditoria-financeira.js← tela (era fonte-replit/src/pages/auditoria-financeira.tsx)
js/98-code-assistant.js← tela (era fonte-replit/src/pages/code-assistant.tsx)
js/98-comparador-juridico.js← tela (era fonte-replit/src/pages/comparador-juridico.tsx)
js/98-comunicacoes-cnj.js← tela (era fonte-replit/src/pages/comunicacoes-cnj.tsx)
js/98-configuracoes.js← tela (era fonte-replit/src/pages/configuracoes.tsx)
js/98-consulta-corporativo.js← tela (era fonte-replit/src/pages/consulta-corporativo.tsx)
js/98-consulta-pdpj.js← tela (era fonte-replit/src/pages/consulta-pdpj.tsx)
js/98-consulta-processual.js← tela (era fonte-replit/src/pages/consulta-processual.tsx)
js/98-filtrador.js    ← tela (era fonte-replit/src/pages/filtrador.tsx)
js/98-jurisprudencia.js← tela (era fonte-replit/src/pages/jurisprudencia.tsx)
js/98-legal-assistant.js← tela (era fonte-replit/src/pages/legal-assistant.tsx)
js/98-login.js        ← tela (era fonte-replit/src/pages/login.tsx)
js/98-not-found.js    ← tela (era fonte-replit/src/pages/not-found.tsx)
js/98-painel-processos.js← tela (era fonte-replit/src/pages/painel-processos.tsx)
js/98-playground.js   ← tela (era fonte-replit/src/pages/playground.tsx)
js/98-previdenciario.js← tela (era fonte-replit/src/pages/previdenciario.tsx)
js/98-robo-djen.js    ← tela (era fonte-replit/src/pages/robo-djen.tsx)
js/98-token-generator.js← tela (era fonte-replit/src/pages/token-generator.tsx)
js/98-tramitacao.js   ← tela (era fonte-replit/src/pages/tramitacao.tsx)
js/98-inicio.js       ← assistente-juridico-02-12-B (2) — assistente-juridico-02-12-B (2) (era index.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `fonte-replit/migrations/0000_init.sql` | `js/10-init.js` | dados | — | — |
| 2 | `fonte-replit/server/db.ts` | `js/15-db.js` | dados | — | — |
| 3 | `fonte-replit/shared/schema.ts` | `js/20-schema.js` | dados | — | — |
| 4 | `fonte-replit/shared/shared/schema.ts` | `js/25-schema.js` | dados | Stub de tipos para build offline — sem drizzle-orm | — |
| 5 | `fonte-replit/TABELAS_SQL.sql` | `js/30-tabelas-sql.js` | dados | — | — |
| 6 | `app/assets/_commonjs-dynamic-modules-TDtrdbi3.js` | `js/35-commonjs-dynamic-modules-tdtrd.js` | logica | — | — |
| 7 | `app/assets/auditoria-embutida.js` | `js/40-auditoria-embutida.js` | logica | Auditoria Master embutida no app (02/12): aparece mesmo se o APK não copiar o auditoria.ht | — |
| 8 | `app/assets/vendor-B26YdgYl.js` | `js/45-vendor-b26ydgyl.js` | logica | which | — |
| 9 | `app/assets/index-BgWec8kM.js` | `js/50-index-bgwec8km.js` | logica | — | vendor-B26YdgYl.js, _commonjs-dynamic-modules-TDtrdbi3.js |
| 10 | `app/assets/mammoth.browser-CKl07MBh.js` | `js/55-mammoth-browser-ckl07mbh.js` | logica | — | vendor-B26YdgYl.js, _commonjs-dynamic-modules-TDtrdbi3.js |
| 11 | `app/assets/pdf-gh-BrLFn.js` | `js/60-pdf-gh-brlfn.js` | logica | — | — |
| 12 | `app/assets/regras-fieis.js` | `js/65-regras-fieis.js` | logica | regras-fieis.js — 02/12/2026 As REGRAS DO SERVIDOR da Replit (server/routes.ts) funcionand | — |
| 13 | `app/assets/ui-oIe3ZHB5.js` | `js/70-ui-oie3zhb5.js` | logica | — | vendor-B26YdgYl.js |
| 14 | `app/assets/tiptap-C0-As83Z.js` | `js/75-tiptap-c0-as83z.js` | logica | — | vendor-B26YdgYl.js, ui-oIe3ZHB5.js |
| 15 | `fonte-replit/client/api.ts` | `js/80-api.js` | logica | — | — |
| 16 | `fonte-replit/server/local-config.ts` | `js/85-local-config.js` | servidor | readLocalConfig, writeLocalConfig, getLocalConfig, setLocalConfig | — |
| 17 | `fonte-replit/server/storage.ts` | `js/90-storage.js` | servidor | reconnectDb, DatabaseStorage, uid, MemoryStorage | local-config.ts |
| 18 | `fonte-replit/server/djen.ts` | `js/91-djen.js` | servidor | Robô Jurídico DJEN — Lógica de consulta e processamento Consulta a API do DJEN/CNJ, extrai | — |
| 19 | `fonte-replit/server/routes.ts` | `js/92-routes.js` | servidor | truncateChatHistory, cleanPemKey, cleanHtml, requireAuth | storage.ts, local-config.ts, djen.ts |
| 20 | `fonte-replit/server/static.ts` | `js/93-static.js` | servidor | serveStatic | — |
| 21 | `fonte-replit/client/index.ts` | `js/94-client.js` | logica | handler | routes.ts, static.ts |
| 22 | `fonte-replit/client/replit_integrations/audio/audio-playback-worklet.js` | `js/95-audio-playback-worklet.js` | logica | Reusable AudioWorklet for streaming PCM16 audio playback. Place in public/ folder and load | — |
| 23 | `fonte-replit/client/replit_integrations/audio/audio-utils.ts` | `js/96-audio-utils.js` | logica | Audio utility functions for voice chat. Handles PCM16 decoding and AudioContext initializa | — |
| 24 | `fonte-replit/client/replit_integrations/audio/index.ts` | `js/97-audio.js` | logica | VoiceChat, handleClick | audio |
| 25 | `fonte-replit/client/replit_integrations/audio/useAudioPlayback.ts` | `js/98-useaudioplayback.js` | logica | React hook for streaming audio playback using AudioWorklet. Supports real-time PCM16 audio | audio-utils.ts |
| 26 | `fonte-replit/client/replit_integrations/audio/useVoiceRecorder.ts` | `js/98-usevoicerecorder.js` | logica | React hook for voice recording using MediaRecorder API. Records audio in WebM/Opus format  | — |
| 27 | `fonte-replit/client/replit_integrations/audio/useVoiceStream.ts` | `js/98-usevoicestream.js` | logica | React hook for handling SSE voice streaming responses. Converts audio blob to base64 and s | useAudioPlayback.ts |
| 28 | `fonte-replit/client/src/hooks/use-mobile.tsx` | `js/98-use-mobile.js` | logica | useIsMobile, onChange | — |
| 29 | `fonte-replit/client/src/hooks/use-toast.ts` | `js/98-use-toast.js` | logica | genId, addToRemoveQueue, dispatch, toast | toast |
| 30 | `fonte-replit/client/src/lib/queryClient.ts` | `js/98-queryclient.js` | logica | resolveApiUrl, throwIfResNotOk, apiRequest | — |
| 31 | `fonte-replit/client/src/lib/utils.ts` | `js/98-utils.js` | logica | — | — |
| 32 | `fonte-replit/client/src/App.tsx` | `js/98-app.js` | tela | ErrorBoundary, Router, LoginOrSettings, App | queryClient.ts, toaster, tooltip, theme-provider |
| 33 | `fonte-replit/client/src/main.tsx` | css/app.css | logica | — | App.tsx |
| 34 | `fonte-replit/drizzle.config.ts` | `js/98-drizzle-config.js` | logica | — | — |
| 35 | `fonte-replit/postcss.config.js` | `js/98-postcss-config.js` | logica | — | — |
| 36 | `fonte-replit/public/auditoria-embutida.js` | `js/98-auditoria-embutida.js` | logica | Auditoria Master embutida no app (02/12): aparece mesmo se o APK não copiar o auditoria.ht | — |
| 37 | `fonte-replit/script/build.ts` | `js/98-build.js` | logica | buildAll | — |
| 38 | `fonte-replit/shared/models/chat.ts` | `js/98-chat.js` | logica | — | — |
| 39 | `fonte-replit/src/hooks/use-mobile.tsx` | `js/98-use-mobile.js` | logica | useIsMobile, onChange | — |
| 40 | `fonte-replit/src/hooks/use-toast.ts` | `js/98-use-toast.js` | logica | genId, addToRemoveQueue, dispatch, toast | toast |
| 41 | `fonte-replit/src/lib/offline-api.ts` | `js/98-offline-api.js` | logica | Interceptor de API para modo offline/APK Redireciona chamadas /api/ para localStorage + AP | — |
| 42 | `fonte-replit/src/lib/queryClient.ts` | `js/98-queryclient.js` | logica | resolveApiUrl, throwIfResNotOk, apiRequest | — |
| 43 | `fonte-replit/src/lib/regras-fieis.js` | `js/98-regras-fieis.js` | logica | regras-fieis.js — 02/12/2026 As REGRAS DO SERVIDOR da Replit (server/routes.ts) funcionand | — |
| 44 | `fonte-replit/src/lib/utils.ts` | `js/98-utils.js` | logica | — | — |
| 45 | `fonte-replit/src/App.tsx` | `js/98-app.js` | tela | ErrorBoundary, Router, LoginOrSettings, App | queryClient.ts, toaster, tooltip, theme-provider |
| 46 | `fonte-replit/src/main.tsx` | css/app.css | logica | — | offline-api.ts, regras-fieis.js, App.tsx |
| 47 | `fonte-replit/src/vite-env.d.ts` | `js/98-vite-env-d.js` | logica | / <reference types="vite/client" /> | — |
| 48 | `fonte-replit/tailwind.config.ts` | `js/98-tailwind-config.js` | logica | — | — |
| 49 | `fonte-replit/vite.config.ts` | `js/98-vite-config.js` | logica | — | — |
| 50 | `scripts/montar.mjs` | `js/98-montar.js` | logica | npm run build → copia o app (pasta app/) para dist/, sem precisar instalar nada. Tira o qu | — |
| 51 | `scripts/servir.mjs` | `js/98-servir.js` | logica | npm start → abre a pasta dist (com as rotas do app, igual o Netlify) em http://127.0.0.1:5 | — |
| 52 | `fonte-replit/api/.ts` | `js/98-parte.js` | servidor | — | — |
| 53 | `fonte-replit/server/vite.ts` | `js/98-vite.js` | servidor | setupVite | vite.config.ts |
| 54 | `fonte-replit/server/index.ts` | `js/98-server.js` | servidor | log, buildSessionMiddleware | routes.ts, static.ts, local-config.ts, storage.ts |
| 55 | `fonte-replit/server/replit_integrations/audio/client.ts` | `js/98-client.js` | servidor | detectAudioFormat, convertToWav, ensureCompatibleFormat, voiceChat | — |
| 56 | `fonte-replit/server/replit_integrations/audio/index.ts` | `js/98-audio.js` | servidor | — | — |
| 57 | `fonte-replit/server/replit_integrations/chat/storage.ts` | `js/98-storage.js` | servidor | — | db.ts |
| 58 | `fonte-replit/server/replit_integrations/audio/routes.ts` | `js/98-routes.js` | servidor | registerAudioRoutes | storage.ts, client.ts |
| 59 | `fonte-replit/server/replit_integrations/batch/index.ts` | `js/98-batch.js` | servidor | — | — |
| 60 | `fonte-replit/server/replit_integrations/batch/utils.ts` | `js/98-utils.js` | servidor | with, isRateLimitError, batchProcess, batchProcessWithSSE | batch |
| 61 | `fonte-replit/server/replit_integrations/chat/index.ts` | `js/98-chat.js` | servidor | — | — |
| 62 | `fonte-replit/server/replit_integrations/chat/routes.ts` | `js/98-routes.js` | servidor | registerChatRoutes | storage.ts, storage.ts |
| 63 | `fonte-replit/server/replit_integrations/image/client.ts` | `js/98-client.js` | servidor | generateImageBuffer, editImages | — |
| 64 | `fonte-replit/server/replit_integrations/image/index.ts` | `js/98-image.js` | servidor | — | — |
| 65 | `fonte-replit/server/replit_integrations/image/routes.ts` | `js/98-routes.js` | servidor | registerImageRoutes | client.ts |
| 66 | `app/assets/index-C4zU3f5W.js` | `js/98-index-c4zu3f5w.js` | tela | — | ui-oIe3ZHB5.js, vendor-B26YdgYl.js, tiptap-C0-As83Z.js, pdf-gh-BrLFn.js |
| 67 | `app/assets/index-DyR0HLhG.css` | css/app.css | estilo | — | — |
| 68 | `app/404.html` | `js/98-404.js` | tela | Assistente IA Jurídico | auditoria-embutida.js, index-C4zU3f5W.js, regras-fieis.js, vendor-B26YdgYl.js |
| 69 | `app/auditoria.html` | `js/98-auditoria.js` | tela | Auditoria Master - Dr. MAIKON DA ROCHA CALDEIRA — ⚖️ Auditoria Pericial | — |
| 70 | `app/index.html` | `js/98-app.js` | tela | Assistente IA Jurídico | auditoria-embutida.js, index-C4zU3f5W.js, regras-fieis.js, vendor-B26YdgYl.js |
| 71 | `fonte-replit/client/index.html` | `js/98-client.js` | tela | Assistente Jurídico IA | favicon.png, manifest.json, icon-192.png, main.tsx |
| 72 | `fonte-replit/client/public/auditoria.html` | `js/98-auditoria.js` | tela | Auditoria Master - Dr. MAIKON DA ROCHA CALDEIRA — ⚖️ Auditoria Pericial | — |
| 73 | `fonte-replit/client/public/comparador.html` | `js/98-comparador.js` | tela | Comparador Jurídico — TJMG + BCB — Comparador Juridico — TJMG (Fator) + BCB (Juros) | — |
| 74 | `fonte-replit/client/src/components/pwa-install.tsx` | `js/98-pwa-install.js` | tela | PwaInstallBanner, handler, handleInstall, handleDismiss | button |
| 75 | `fonte-replit/client/src/components/theme-provider.tsx` | `js/98-theme-provider.js` | tela | ThemeProvider, toggleTheme, useTheme | — |
| 76 | `fonte-replit/client/src/components/theme-toggle.tsx` | `js/98-theme-toggle.js` | tela | ThemeToggle | button, theme-provider |
| 77 | `fonte-replit/client/src/components/tiptap-editor.tsx` | `js/98-tiptap-editor.js` | tela | TiptapEditor, applySize, applyLineHeight, Sep | — |
| 78 | `fonte-replit/client/src/components/ui/accordion.tsx` | `js/98-accordion.js` | tela | — | utils |
| 79 | `fonte-replit/client/src/components/ui/alert-dialog.tsx` | `js/98-alert-dialog.js` | tela | AlertDialogHeader, AlertDialogFooter | utils, button |
| 80 | `fonte-replit/client/src/components/ui/alert.tsx` | `js/98-alert.js` | tela | — | utils |
| 81 | `fonte-replit/client/src/components/ui/aspect-ratio.tsx` | `js/98-aspect-ratio.js` | tela | — | — |
| 82 | `fonte-replit/client/src/components/ui/avatar.tsx` | `js/98-avatar.js` | tela | — | utils |
| 83 | `fonte-replit/client/src/components/ui/badge.tsx` | `js/98-badge.js` | tela | Badge | utils |
| 84 | `fonte-replit/client/src/components/ui/breadcrumb.tsx` | `js/98-breadcrumb.js` | tela | BreadcrumbSeparator, BreadcrumbEllipsis | utils |
| 85 | `fonte-replit/client/src/components/ui/button.tsx` | `js/98-button.js` | tela | — | utils |
| 86 | `fonte-replit/client/src/components/ui/calendar.tsx` | `js/98-calendar.js` | tela | Calendar | utils, button |
| 87 | `fonte-replit/client/src/components/ui/card.tsx` | `js/98-card.js` | tela | — | utils |
| 88 | `fonte-replit/client/src/components/ui/carousel.tsx` | `js/98-carousel.js` | tela | useCarousel | utils, button |
| 89 | `fonte-replit/client/src/components/ui/chart.tsx` | `js/98-chart.js` | tela | useChart, ChartStyle, getPayloadConfigFromPayload | utils |
| 90 | `fonte-replit/client/src/components/ui/checkbox.tsx` | `js/98-checkbox.js` | tela | — | utils |
| 91 | `fonte-replit/client/src/components/ui/collapsible.tsx` | `js/98-collapsible.js` | tela | — | — |
| 92 | `fonte-replit/client/src/components/ui/command.tsx` | `js/98-command.js` | tela | CommandDialog, CommandShortcut | utils, dialog |
| 93 | `fonte-replit/client/src/components/ui/context-menu.tsx` | `js/98-context-menu.js` | tela | ContextMenuShortcut | utils |
| 94 | `fonte-replit/client/src/components/ui/dialog.tsx` | `js/98-dialog.js` | tela | DialogHeader, DialogFooter | utils |
| 95 | `fonte-replit/client/src/components/ui/drawer.tsx` | `js/98-drawer.js` | tela | Drawer, DrawerHeader, DrawerFooter | utils |
| 96 | `fonte-replit/client/src/components/ui/dropdown-menu.tsx` | `js/98-dropdown-menu.js` | tela | DropdownMenuShortcut | utils |
| 97 | `fonte-replit/client/src/components/ui/form.tsx` | `js/98-form.js` | tela | useFormField | utils, label |
| 98 | `fonte-replit/client/src/components/ui/hover-card.tsx` | `js/98-hover-card.js` | tela | — | utils |
| 99 | `fonte-replit/client/src/components/ui/input-otp.tsx` | `js/98-input-otp.js` | tela | — | utils |
| 100 | `fonte-replit/client/src/components/ui/input.tsx` | `js/98-input.js` | tela | — | utils |
| 101 | `fonte-replit/client/src/components/ui/label.tsx` | `js/98-label.js` | tela | — | utils |
| 102 | `fonte-replit/client/src/components/ui/menubar.tsx` | `js/98-menubar.js` | tela | MenubarMenu, MenubarGroup, MenubarPortal, MenubarRadioGroup | utils |
| 103 | `fonte-replit/client/src/components/ui/navigation-menu.tsx` | `js/98-navigation-menu.js` | tela | — | utils |
| 104 | `fonte-replit/client/src/components/ui/pagination.tsx` | `js/98-pagination.js` | tela | Pagination, PaginationLink, PaginationPrevious, PaginationNext | utils, button |
| 105 | `fonte-replit/client/src/components/ui/popover.tsx` | `js/98-popover.js` | tela | — | utils |
| 106 | `fonte-replit/client/src/components/ui/progress.tsx` | `js/98-progress.js` | tela | — | utils |
| 107 | `fonte-replit/client/src/components/ui/radio-group.tsx` | `js/98-radio-group.js` | tela | — | utils |
| 108 | `fonte-replit/client/src/components/ui/resizable.tsx` | `js/98-resizable.js` | tela | ResizablePanelGroup, ResizableHandle | utils |
| 109 | `fonte-replit/client/src/components/ui/scroll-area.tsx` | `js/98-scroll-area.js` | tela | — | utils |
| 110 | `fonte-replit/client/src/components/ui/select.tsx` | `js/98-select.js` | tela | — | utils |
| 111 | `fonte-replit/client/src/components/ui/separator.tsx` | `js/98-separator.js` | tela | — | utils |
| 112 | `fonte-replit/client/src/components/ui/sheet.tsx` | `js/98-sheet.js` | tela | SheetHeader, SheetFooter | utils |
| 113 | `fonte-replit/client/src/components/ui/sidebar.tsx` | `js/98-sidebar.js` | tela | useSidebar, SidebarProvider, handleKeyDown, Sidebar | use-mobile, utils, button, input |
| 114 | `fonte-replit/client/src/components/ui/skeleton.tsx` | `js/98-skeleton.js` | tela | Skeleton | utils |
| 115 | `fonte-replit/client/src/components/ui/slider.tsx` | `js/98-slider.js` | tela | — | utils |
| 116 | `fonte-replit/client/src/components/ui/switch.tsx` | `js/98-switch.js` | tela | — | utils |
| 117 | `fonte-replit/client/src/components/ui/table.tsx` | `js/98-table.js` | tela | — | utils |
| 118 | `fonte-replit/client/src/components/ui/tabs.tsx` | `js/98-tabs.js` | tela | — | utils |
| 119 | `fonte-replit/client/src/components/ui/textarea.tsx` | `js/98-textarea.js` | tela | — | utils |
| 120 | `fonte-replit/client/src/components/ui/toast.tsx` | `js/98-toast.js` | tela | — | utils |
| 121 | `fonte-replit/client/src/components/ui/toaster.tsx` | `js/98-toaster.js` | tela | Toaster | use-toast, toast |
| 122 | `fonte-replit/client/src/components/ui/toggle-group.tsx` | `js/98-toggle-group.js` | tela | — | utils, toggle |
| 123 | `fonte-replit/client/src/components/ui/toggle.tsx` | `js/98-toggle.js` | tela | — | utils |
| 124 | `fonte-replit/client/src/components/ui/tooltip.tsx` | `js/98-tooltip.js` | tela | — | utils |
| 125 | `fonte-replit/client/src/pages/auditoria-financeira.tsx` | `js/98-auditoria-financeira.js` | tela | AuditoriaFinanceira | button |
| 126 | `fonte-replit/client/src/pages/code-assistant.tsx` | `js/98-code-assistant.js` | tela | detectProvider, CodeBlock, doCopy, RenderText | button, textarea, input, label |
| 127 | `fonte-replit/client/src/pages/comparador-juridico.tsx` | `js/98-comparador-juridico.js` | tela | ComparadorJuridico | button |
| 128 | `fonte-replit/client/src/pages/comunicacoes-cnj.tsx` | `js/98-comunicacoes-cnj.js` | tela | parseItem, ComunicacoesCnj, buscar, toggleExpand | button, input, card, badge |
| 129 | `fonte-replit/client/src/pages/configuracoes.tsx` | `js/98-configuracoes.js` | tela | MaskedInput, StatusBadge, Configuracoes, loadAll | use-toast, button, input, label |
| 130 | `fonte-replit/client/src/pages/consulta-corporativo.tsx` | `js/98-consulta-corporativo.js` | tela | ConsultaCorporativo, formatCpf, searchAdvogado, searchMagistrados | button, input, card, select |
| 131 | `fonte-replit/client/src/pages/consulta-pdpj.tsx` | `js/98-consulta-pdpj.js` | tela | ConsultaPdpj, formatCpf, baseBody, testConnection | button, input, card, badge |
| 132 | `fonte-replit/client/src/pages/consulta-processual.tsx` | `js/98-consulta-processual.js` | tela | formatDate, formatDateShort, formatProcessoNumber, ConsultaProcessual | button, input, card, select |
| 133 | `fonte-replit/client/src/pages/filtrador.tsx` | `js/98-filtrador.js` | tela | saveLS, loadLS, cleanMarkdownNoise, splitParagraphs | button, textarea, input, label |
| 134 | `fonte-replit/client/src/pages/jurisprudencia.tsx` | `js/98-jurisprudencia.js` | tela | Jurisprudencia, updateFormat, handler, resetPromptTplForm | tiptap-editor, button, input, textarea |
| 135 | `fonte-replit/client/src/pages/legal-assistant.tsx` | `js/98-legal-assistant.js` | tela | LegalAssistant, updateFormat, handler, iniciarDitado | tiptap-editor, button, input, textarea |
| 136 | `fonte-replit/client/src/pages/login.tsx` | `js/98-login.js` | tela | LoginPage, handleSubmit | card, button, input, use-toast |
| 137 | `fonte-replit/client/src/pages/not-found.tsx` | `js/98-not-found.js` | tela | NotFound | card, button |
| 138 | `fonte-replit/client/src/pages/painel-processos.tsx` | `js/98-painel-processos.js` | tela | formatProcessoNumber, formatDate, formatDateTime, detectTribunal | button, input, card, badge |
| 139 | `fonte-replit/client/src/pages/playground.tsx` | `js/98-playground.js` | tela | App, mostrarStatus, handleFile, processarDados | button, tabs, input, use-toast |
| 140 | `fonte-replit/client/src/pages/previdenciario.tsx` | `js/98-previdenciario.js` | tela | naturezaLabel, naturezaBadge, parseValorBR, fmtBR | use-toast, button, badge, theme-toggle |
| 141 | `fonte-replit/client/src/pages/robo-djen.tsx` | `js/98-robo-djen.js` | tela | RoboDjenPage, gerarToken, copiarToken, buscarOAB | button, input, card, badge |
| 142 | `fonte-replit/client/src/pages/token-generator.tsx` | `js/98-token-generator.js` | tela | TokenGenerator, formatCpf, generateToken, copyToClipboard | button, input, card, badge |
| 143 | `fonte-replit/client/src/pages/tramitacao.tsx` | `js/98-tramitacao.js` | tela | fmt, fmtPhone, TramitacaoPage, handleTestConnection | button, input, card, badge |
| 144 | `fonte-replit/index.html` | `js/98-fonte-replit.js` | tela | Assistente IA Jurídico | manifest.webmanifest, icon-192.png, icon.svg, auditoria-embutida.js |
| 145 | `fonte-replit/public/auditoria.html` | `js/98-auditoria.js` | tela | Auditoria Master - Dr. MAIKON DA ROCHA CALDEIRA — ⚖️ Auditoria Pericial | — |
| 146 | `fonte-replit/src/components/pwa-install.tsx` | `js/98-pwa-install.js` | tela | PwaInstallBanner, handler, handleInstall, handleDismiss | button |
| 147 | `fonte-replit/src/components/theme-provider.tsx` | `js/98-theme-provider.js` | tela | ThemeProvider, toggleTheme, useTheme | — |
| 148 | `fonte-replit/src/components/theme-toggle.tsx` | `js/98-theme-toggle.js` | tela | ThemeToggle | button, theme-provider |
| 149 | `fonte-replit/src/components/tiptap-editor.tsx` | `js/98-tiptap-editor.js` | tela | TiptapEditor, applySize, applyLineHeight, Sep | — |
| 150 | `fonte-replit/src/components/ui/accordion.tsx` | `js/98-accordion.js` | tela | — | utils |
| 151 | `fonte-replit/src/components/ui/alert-dialog.tsx` | `js/98-alert-dialog.js` | tela | AlertDialogHeader, AlertDialogFooter | utils, button |
| 152 | `fonte-replit/src/components/ui/alert.tsx` | `js/98-alert.js` | tela | — | utils |
| 153 | `fonte-replit/src/components/ui/aspect-ratio.tsx` | `js/98-aspect-ratio.js` | tela | — | — |
| 154 | `fonte-replit/src/components/ui/avatar.tsx` | `js/98-avatar.js` | tela | — | utils |
| 155 | `fonte-replit/src/components/ui/badge.tsx` | `js/98-badge.js` | tela | Badge | utils |
| 156 | `fonte-replit/src/components/ui/breadcrumb.tsx` | `js/98-breadcrumb.js` | tela | BreadcrumbSeparator, BreadcrumbEllipsis | utils |
| 157 | `fonte-replit/src/components/ui/button.tsx` | `js/98-button.js` | tela | — | utils |
| 158 | `fonte-replit/src/components/ui/calendar.tsx` | `js/98-calendar.js` | tela | Calendar | utils, button |
| 159 | `fonte-replit/src/components/ui/card.tsx` | `js/98-card.js` | tela | — | utils |
| 160 | `fonte-replit/src/components/ui/carousel.tsx` | `js/98-carousel.js` | tela | useCarousel | utils, button |
| 161 | `fonte-replit/src/components/ui/chart.tsx` | `js/98-chart.js` | tela | useChart, ChartStyle, getPayloadConfigFromPayload | utils |
| 162 | `fonte-replit/src/components/ui/checkbox.tsx` | `js/98-checkbox.js` | tela | — | utils |
| 163 | `fonte-replit/src/components/ui/collapsible.tsx` | `js/98-collapsible.js` | tela | — | — |
| 164 | `fonte-replit/src/components/ui/command.tsx` | `js/98-command.js` | tela | CommandDialog, CommandShortcut | utils, dialog |
| 165 | `fonte-replit/src/components/ui/context-menu.tsx` | `js/98-context-menu.js` | tela | ContextMenuShortcut | utils |
| 166 | `fonte-replit/src/components/ui/dialog.tsx` | `js/98-dialog.js` | tela | DialogHeader, DialogFooter | utils |
| 167 | `fonte-replit/src/components/ui/drawer.tsx` | `js/98-drawer.js` | tela | Drawer, DrawerHeader, DrawerFooter | utils |
| 168 | `fonte-replit/src/components/ui/dropdown-menu.tsx` | `js/98-dropdown-menu.js` | tela | DropdownMenuShortcut | utils |
| 169 | `fonte-replit/src/components/ui/form.tsx` | `js/98-form.js` | tela | useFormField | utils, label |
| 170 | `fonte-replit/src/components/ui/hover-card.tsx` | `js/98-hover-card.js` | tela | — | utils |
| 171 | `fonte-replit/src/components/ui/input-otp.tsx` | `js/98-input-otp.js` | tela | — | utils |
| 172 | `fonte-replit/src/components/ui/input.tsx` | `js/98-input.js` | tela | — | utils |
| 173 | `fonte-replit/src/components/ui/label.tsx` | `js/98-label.js` | tela | — | utils |
| 174 | `fonte-replit/src/components/ui/menubar.tsx` | `js/98-menubar.js` | tela | MenubarMenu, MenubarGroup, MenubarPortal, MenubarRadioGroup | utils |
| 175 | `fonte-replit/src/components/ui/navigation-menu.tsx` | `js/98-navigation-menu.js` | tela | — | utils |
| 176 | `fonte-replit/src/components/ui/pagination.tsx` | `js/98-pagination.js` | tela | Pagination, PaginationLink, PaginationPrevious, PaginationNext | utils, button |
| 177 | `fonte-replit/src/components/ui/popover.tsx` | `js/98-popover.js` | tela | — | utils |
| 178 | `fonte-replit/src/components/ui/progress.tsx` | `js/98-progress.js` | tela | — | utils |
| 179 | `fonte-replit/src/components/ui/radio-group.tsx` | `js/98-radio-group.js` | tela | — | utils |
| 180 | `fonte-replit/src/components/ui/resizable.tsx` | `js/98-resizable.js` | tela | ResizablePanelGroup, ResizableHandle | utils |
| 181 | `fonte-replit/src/components/ui/scroll-area.tsx` | `js/98-scroll-area.js` | tela | — | utils |
| 182 | `fonte-replit/src/components/ui/select.tsx` | `js/98-select.js` | tela | — | utils |
| 183 | `fonte-replit/src/components/ui/separator.tsx` | `js/98-separator.js` | tela | — | utils |
| 184 | `fonte-replit/src/components/ui/sheet.tsx` | `js/98-sheet.js` | tela | SheetHeader, SheetFooter | utils |
| 185 | `fonte-replit/src/components/ui/sidebar.tsx` | `js/98-sidebar.js` | tela | useSidebar, SidebarProvider, handleKeyDown, Sidebar | use-mobile, utils, button, input |
| 186 | `fonte-replit/src/components/ui/skeleton.tsx` | `js/98-skeleton.js` | tela | Skeleton | utils |
| 187 | `fonte-replit/src/components/ui/slider.tsx` | `js/98-slider.js` | tela | — | utils |
| 188 | `fonte-replit/src/components/ui/switch.tsx` | `js/98-switch.js` | tela | — | utils |
| 189 | `fonte-replit/src/components/ui/table.tsx` | `js/98-table.js` | tela | — | utils |
| 190 | `fonte-replit/src/components/ui/tabs.tsx` | `js/98-tabs.js` | tela | — | utils |
| 191 | `fonte-replit/src/components/ui/textarea.tsx` | `js/98-textarea.js` | tela | — | utils |
| 192 | `fonte-replit/src/components/ui/toast.tsx` | `js/98-toast.js` | tela | — | utils |
| 193 | `fonte-replit/src/components/ui/toaster.tsx` | `js/98-toaster.js` | tela | Toaster | use-toast, toast |
| 194 | `fonte-replit/src/components/ui/toggle-group.tsx` | `js/98-toggle-group.js` | tela | — | utils, toggle |
| 195 | `fonte-replit/src/components/ui/toggle.tsx` | `js/98-toggle.js` | tela | — | utils |
| 196 | `fonte-replit/src/components/ui/tooltip.tsx` | `js/98-tooltip.js` | tela | — | utils |
| 197 | `fonte-replit/src/pages/auditoria-financeira.tsx` | `js/98-auditoria-financeira.js` | tela | AuditoriaFinanceira | button |
| 198 | `fonte-replit/src/pages/code-assistant.tsx` | `js/98-code-assistant.js` | tela | detectProvider, CodeBlock, doCopy, RenderText | button, textarea, input, label |
| 199 | `fonte-replit/src/pages/comparador-juridico.tsx` | `js/98-comparador-juridico.js` | tela | ComparadorJuridico | button |
| 200 | `fonte-replit/src/pages/comunicacoes-cnj.tsx` | `js/98-comunicacoes-cnj.js` | tela | parseItem, ComunicacoesCnj, buscar, toggleExpand | button, input, card, badge |
| 201 | `fonte-replit/src/pages/configuracoes.tsx` | `js/98-configuracoes.js` | tela | loadConfig, saveConfig, KeyInput, StatusDot | use-toast, button, input, badge |
| 202 | `fonte-replit/src/pages/consulta-corporativo.tsx` | `js/98-consulta-corporativo.js` | tela | ConsultaCorporativo, formatCpf, searchAdvogado, searchMagistrados | button, input, card, select |
| 203 | `fonte-replit/src/pages/consulta-pdpj.tsx` | `js/98-consulta-pdpj.js` | tela | ConsultaPdpj, formatCpf, baseBody, testConnection | button, input, card, badge |
| 204 | `fonte-replit/src/pages/consulta-processual.tsx` | `js/98-consulta-processual.js` | tela | formatDate, formatDateShort, formatProcessoNumber, ConsultaProcessual | button, input, card, select |
| 205 | `fonte-replit/src/pages/filtrador.tsx` | `js/98-filtrador.js` | tela | saveLS, loadLS, cleanMarkdownNoise, splitParagraphs | button, textarea, input, label |
| 206 | `fonte-replit/src/pages/jurisprudencia.tsx` | `js/98-jurisprudencia.js` | tela | Jurisprudencia, updateFormat, handler, resetPromptTplForm | tiptap-editor, button, input, textarea |
| 207 | `fonte-replit/src/pages/legal-assistant.tsx` | `js/98-legal-assistant.js` | tela | LegalAssistant, loadDemoKeyInfo, updateFormat, handler | tiptap-editor, button, input, textarea |
| 208 | `fonte-replit/src/pages/login.tsx` | `js/98-login.js` | tela | LoginPage, handleSubmit | card, button, input, use-toast |
| 209 | `fonte-replit/src/pages/not-found.tsx` | `js/98-not-found.js` | tela | NotFound | card, button |
| 210 | `fonte-replit/src/pages/painel-processos.tsx` | `js/98-painel-processos.js` | tela | formatProcessoNumber, formatDate, formatDateTime, detectTribunal | button, input, card, badge |
| 211 | `fonte-replit/src/pages/playground.tsx` | `js/98-playground.js` | tela | App, mostrarStatus, handleFile, processarDados | button, tabs, input, use-toast |
| 212 | `fonte-replit/src/pages/previdenciario.tsx` | `js/98-previdenciario.js` | tela | naturezaLabel, naturezaBadge, parseValorBR, fmtBR | use-toast, button, badge, theme-toggle |
| 213 | `fonte-replit/src/pages/robo-djen.tsx` | `js/98-robo-djen.js` | tela | RoboDjenPage, gerarToken, copiarToken, buscarOAB | button, input, card, badge |
| 214 | `fonte-replit/src/pages/token-generator.tsx` | `js/98-token-generator.js` | tela | TokenGenerator, formatCpf, generateToken, copyToClipboard | button, input, card, badge |
| 215 | `fonte-replit/src/pages/tramitacao.tsx` | `js/98-tramitacao.js` | tela | fmt, fmtPhone, TramitacaoPage, handleTestConnection | button, input, card, badge |
| 216 | `index.html` | `js/98-inicio.js` | tela | assistente-juridico-02-12-B (2) — assistente-juridico-02-12-B (2) | manifest.json, favicon.ico, icon.svg, apple-touch-icon.png |
| 217 | `fonte-replit/client/src/index.css` | css/app.css | estilo | — | — |
| 218 | `fonte-replit/src/index.css` | css/app.css | estilo | — | — |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "Assistente IA Jurídico" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-init.js` (era `fonte-replit/migrations/0000_init.sql`, 141 linhas)

```text
Crie js/10-init.js. Ele é uma parte de dados do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-db.js` (era `fonte-replit/server/db.ts`, 2 linhas)

```text
Crie js/15-db.js. Ele é uma parte de dados do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-schema.js` (era `fonte-replit/shared/schema.ts`, 267 linhas)

```text
Crie js/20-schema.js. Ele é uma parte de dados do app.
O original usava as bibliotecas drizzle-orm, drizzle-zod, zod: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-schema.js` (era `fonte-replit/shared/shared/schema.ts`, 77 linhas)

```text
Crie js/25-schema.js. Ele faz: Stub de tipos para build offline — sem drizzle-orm.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-tabelas-sql.js` (era `fonte-replit/TABELAS_SQL.sql`, 206 linhas)

```text
Crie js/30-tabelas-sql.js. Ele é uma parte de dados do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-commonjs-dynamic-modules-tdtrd.js` (era `app/assets/_commonjs-dynamic-modules-TDtrdbi3.js`, 2 linhas)

```text
Crie js/35-commonjs-dynamic-modules-tdtrd.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-auditoria-embutida.js` (era `app/assets/auditoria-embutida.js`, 3 linhas)

```text
Crie js/40-auditoria-embutida.js. Ele faz: Auditoria Master embutida no app (02/12): aparece mesmo se o APK não copiar o auditoria.html.
No app original ele tinha estas funções/partes: buscarBCB, parseTJMG, getPrevKey, processarAuditoria.
Ele chamava estes endereços: https://api.bcb.gov.br/dados/serie/bcdata.sgs.${s}/dados?formato=json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-vendor-b26ydgyl.js` (era `app/assets/vendor-B26YdgYl.js`, 2 linhas)

```text
Crie js/45-vendor-b26ydgyl.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: which.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-index-bgwec8km.js` (era `app/assets/index-BgWec8kM.js`, 222 linhas)

```text
Crie js/50-index-bgwec8km.js. Ele é uma parte de logica do app.
Ele usa o que já foi criado em: js/45-vendor-b26ydgyl.js, js/35-commonjs-dynamic-modules-tdtrd.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-mammoth-browser-ckl07mbh.js` (era `app/assets/mammoth.browser-CKl07MBh.js`, 221 linhas)

```text
Crie js/55-mammoth-browser-ckl07mbh.js. Ele é uma parte de logica do app.
Ele usa o que já foi criado em: js/45-vendor-b26ydgyl.js, js/35-commonjs-dynamic-modules-tdtrd.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-pdf-gh-brlfn.js` (era `app/assets/pdf-gh-BrLFn.js`, 13 linhas)

```text
Crie js/60-pdf-gh-brlfn.js. Ele é uma parte de logica do app.
O original usava as bibliotecas ${t}: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-regras-fieis.js` (era `app/assets/regras-fieis.js`, 136 linhas)

```text
Crie js/65-regras-fieis.js. Ele faz: regras-fieis.js — 02/12/2026 As REGRAS DO SERVIDOR da Replit (server/routes.ts) funcionando SEM servidor (APK, PWA, Netlify). Fica na frente do offline-api: recebe o pedido da tela, monta o pedido igual o servidor montava e entrega para o offline-api (ou chama a Claude direto). Nada de chave sai do aparelho.
No app original ele tinha estas funções/partes: esforco, ementas, corta, chaves, montarProcess, montarRefine, montarCodigo, modeloClaude, claude, manda, chaveDaClaude.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/70-ui-oie3zhb5.js` (era `app/assets/ui-oIe3ZHB5.js`, 53 linhas)

```text
Crie js/70-ui-oie3zhb5.js. Ele é uma parte de logica do app.
Ele usa o que já foi criado em: js/45-vendor-b26ydgyl.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 14 — `js/75-tiptap-c0-as83z.js` (era `app/assets/tiptap-C0-As83Z.js`, 150 linhas)

```text
Crie js/75-tiptap-c0-as83z.js. Ele é uma parte de logica do app.
Ele usa o que já foi criado em: js/45-vendor-b26ydgyl.js, js/70-ui-oie3zhb5.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 15 — `js/80-api.js` (era `fonte-replit/client/api.ts`, 1 linhas)

```text
Crie js/80-api.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 16 — `js/85-local-config.js` (era `fonte-replit/server/local-config.ts`, 67 linhas)

```text
Crie js/85-local-config.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: readLocalConfig, writeLocalConfig, getLocalConfig, setLocalConfig, isAiKey, applyLocalConfigToEnv.
O original usava as bibliotecas fs, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 17 — `js/90-storage.js` (era `fonte-replit/server/storage.ts`, 460 linhas)

```text
Crie js/90-storage.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: reconnectDb, DatabaseStorage, uid, MemoryStorage, checkDbAndInitStorage.
Ele usa o que já foi criado em: js/85-local-config.js (pelo APP).
O original usava as bibliotecas @shared/schema, drizzle-orm, pg: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 18 — `js/91-djen.js` (era `fonte-replit/server/djen.ts`, 384 linhas)

```text
Crie js/91-djen.js. Ele faz: Robô Jurídico DJEN — Lógica de consulta e processamento Consulta a API do DJEN/CNJ, extrai datas e associa clientes.
No app original ele tinha estas funções/partes: getDjenConfig, saveDjenConfig, gerarTokenJwt, obterToken, buscarPublicacoesDJEN, parseData, formatData, extrairDadosSessao, normalizarProcesso, executarRobo, addLog, gerarTokenPublico, listarClientes, criarCliente, deletarCliente, listarPublicacoes, listarExecucoes, dadosSimulados.
O original usava as bibliotecas drizzle-orm, pg, @shared/schema, crypto, jsonwebtoken: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 19 — `js/92-routes.js` (era `fonte-replit/server/routes.ts`, 6048 linhas)

```text
Crie js/92-routes.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: truncateChatHistory, cleanPemKey, cleanHtml, requireAuth, fallbackAiResponse, safeStream, sanitizeKey, autoDetectProvider, geminiStream, geminiStreamMessages, seedData, increment, decrement, reset, addTask, registerRoutes, cleanContent, escXml.
Ele usa o que já foi criado em: js/90-storage.js, js/85-local-config.js, js/91-djen.js (pelo APP).
O original usava as bibliotecas express, http, @shared/schema, @google/genai, openai, multer, mammoth, module, pdf-parse, docx, fs, path, child_process, util, jsonwebtoken, html-entities, jszip, drizzle-orm, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /sw.js, GET /api/auth/check, POST /api/auth/login, POST /api/auth/logout, GET /parecer/:id, GET /api/tjmg/fatores, POST /api/pdpj/test-connection, GET /api/pdpj/status, POST /api/pdpj/comunicacoes, POST /api/pdpj/representados, POST /api/pdpj/habilitacao, POST /api/pdpj/pessoa, POST /api/webhooks/tramitacao, GET /api/demo-key-status, GET /api/demo-key-config, POST /api/demo-key-config, GET /api/perplexity-key-status, POST /api/demo-key-test, POST /api/tts, POST /api/voice-chat, POST /api/share/parecer, GET /api/snippets, GET /api/snippets/:id, POST /api/snippets, PATCH /api/snippets/:id, DELETE /api/snippets/:id, GET /api/custom-actions, POST /api/custom-actions, PATCH /api/custom-actions/:id, DELETE /api/custom-actions/:id. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: https://www.debit.com.br/tabelas/tribunal-justica-mg, ${baseUrl}${endpoint}, ${baseUrl}/domicilio-eletronico/api/v1/representados, ${baseUrl}/domicilio-eletronico/api/v1/habilita/verificar/${documento}, ${baseUrl}/domicilio-eletronico/api/v1/${endpoint}/${documento}, ${testUrl}/chat/completions, https://api.perplexity.ai/chat/completions, ${cUrl}/chat/completions, ${CORPORATIVO_BASE}/advogado/oab/${cpf}, ${CORPORATIVO_BASE}/advogado/oab/${uf.toUpperCase()}/${inscricao.replace(/\D/g, , ${CORPORATIVO_BASE}/magistrado?siglaTribunal=${tribunal}, ${baseUrl}/comunicacao/${hash}/certidao, ${TRAMITACAO_BASE}${path}, ${prevUrl.replace(/\/$/, , https://cna.oab.org.br/api/advogados/cpf/${cpf}, https://cna.oab.org.br/api/advogados/${uf}/${numero}, https://www.cnj.jus.br/scp/consulta.do?tipoConsulta=magistrados&tribunal=${encodeURIComponent(tribunal)}, ${url}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 20 — `js/93-static.js` (era `fonte-replit/server/static.ts`, 31 linhas)

```text
Crie js/93-static.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: serveStatic.
O original usava as bibliotecas express, fs, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 21 — `js/94-client.js` (era `fonte-replit/client/index.ts`, 47 linhas)

```text
Crie js/94-client.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: handler.
Ele usa o que já foi criado em: js/92-routes.js, js/93-static.js (pelo APP).
O original usava as bibliotecas express, express-session, connect-pg-simple, pg, drizzle-orm, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 22 — `js/95-audio-playback-worklet.js` (era `fonte-replit/client/replit_integrations/audio/audio-playback-worklet.js`, 113 linhas)

```text
Crie js/95-audio-playback-worklet.js. Ele faz: Reusable AudioWorklet for streaming PCM16 audio playback. Place in public/ folder and load via audioContext.audioWorklet.addModule().
No app original ele tinha estas funções/partes: RingBuffer, AudioPlaybackProcessor.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 23 — `js/96-audio-utils.js` (era `fonte-replit/client/replit_integrations/audio/audio-utils.ts`, 37 linhas)

```text
Crie js/96-audio-utils.js. Ele faz: Audio utility functions for voice chat. Handles PCM16 decoding and AudioContext initialization.
No app original ele tinha estas funções/partes: decodePCM16ToFloat32, createAudioPlaybackContext.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 24 — `js/97-audio.js` (era `fonte-replit/client/replit_integrations/audio/index.ts`, 46 linhas)

```text
Crie js/97-audio.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: VoiceChat, handleClick.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 25 — `js/98-useaudioplayback.js` (era `fonte-replit/client/replit_integrations/audio/useAudioPlayback.ts`, 106 linhas)

```text
Crie js/98-useaudioplayback.js. Ele faz: React hook for streaming audio playback using AudioWorklet. Supports real-time PCM16 audio streaming from SSE responses. Includes sequence buffer for reordering out-of-order chunks.
No app original ele tinha estas funções/partes: SequenceBuffer, useAudioPlayback.
Ele usa o que já foi criado em: js/96-audio-utils.js (pelo APP).
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 26 — `js/98-usevoicerecorder.js` (era `fonte-replit/client/replit_integrations/audio/useVoiceRecorder.ts`, 53 linhas)

```text
Crie js/98-usevoicerecorder.js. Ele faz: React hook for voice recording using MediaRecorder API. Records audio in WebM/Opus format for efficient streaming.
No app original ele tinha estas funções/partes: useVoiceRecorder.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 27 — `js/98-usevoicestream.js` (era `fonte-replit/client/replit_integrations/audio/useVoiceStream.ts`, 92 linhas)

```text
Crie js/98-usevoicestream.js. Ele faz: React hook for handling SSE voice streaming responses. Converts audio blob to base64 and sends as JSON to match server expectations.
No app original ele tinha estas funções/partes: useVoiceStream.
Ele usa o que já foi criado em: js/98-useaudioplayback.js (pelo APP).
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 28 — `js/98-use-mobile.js` (era `fonte-replit/client/src/hooks/use-mobile.tsx`, 20 linhas)

```text
Crie js/98-use-mobile.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: useIsMobile, onChange.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 29 — `js/98-use-toast.js` (era `fonte-replit/client/src/hooks/use-toast.ts`, 192 linhas)

```text
Crie js/98-use-toast.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: genId, addToRemoveQueue, dispatch, toast, update, dismiss, useToast.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 30 — `js/98-queryclient.js` (era `fonte-replit/client/src/lib/queryClient.ts`, 68 linhas)

```text
Crie js/98-queryclient.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: resolveApiUrl, throwIfResNotOk, apiRequest.
O original usava as bibliotecas @tanstack/react-query: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 31 — `js/98-utils.js` (era `fonte-replit/client/src/lib/utils.ts`, 7 linhas)

```text
Crie js/98-utils.js. Ele é uma parte de logica do app.
O original usava as bibliotecas clsx, tailwind-merge: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 32 — `js/98-app.js` (era `fonte-replit/client/src/App.tsx`, 190 linhas)

```text
Crie js/98-app.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ErrorBoundary, Router, LoginOrSettings, App.
Ele usa o que já foi criado em: js/98-queryclient.js (pelo APP).
O original usava as bibliotecas react, wouter, @tanstack/react-query: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/auth/check. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 33 — `js/98-drizzle-config.js` (era `fonte-replit/drizzle.config.ts`, 15 linhas)

```text
Crie js/98-drizzle-config.js. Ele é uma parte de logica do app.
O original usava as bibliotecas drizzle-kit: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 34 — `js/98-postcss-config.js` (era `fonte-replit/postcss.config.js`, 7 linhas)

```text
Crie js/98-postcss-config.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 35 — `js/98-auditoria-embutida.js` (era `fonte-replit/public/auditoria-embutida.js`, 3 linhas)

```text
Crie js/98-auditoria-embutida.js. Ele faz: Auditoria Master embutida no app (02/12): aparece mesmo se o APK não copiar o auditoria.html.
No app original ele tinha estas funções/partes: buscarBCB, parseTJMG, getPrevKey, processarAuditoria.
Ele chamava estes endereços: https://api.bcb.gov.br/dados/serie/bcdata.sgs.${s}/dados?formato=json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 36 — `js/98-build.js` (era `fonte-replit/script/build.ts`, 71 linhas)

```text
Crie js/98-build.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: buildAll.
O original usava as bibliotecas esbuild, vite, fs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 37 — `js/98-chat.js` (era `fonte-replit/shared/models/chat.ts`, 35 linhas)

```text
Crie js/98-chat.js. Ele é uma parte de logica do app.
O original usava as bibliotecas drizzle-orm, drizzle-zod, zod: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 38 — `js/98-use-mobile.js` (era `fonte-replit/src/hooks/use-mobile.tsx`, 20 linhas)

```text
Crie js/98-use-mobile.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: useIsMobile, onChange.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 39 — `js/98-use-toast.js` (era `fonte-replit/src/hooks/use-toast.ts`, 192 linhas)

```text
Crie js/98-use-toast.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: genId, addToRemoveQueue, dispatch, toast, update, dismiss, useToast.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 40 — `js/98-offline-api.js` (era `fonte-replit/src/lib/offline-api.ts`, 999 linhas)

```text
Crie js/98-offline-api.js. Ele faz: Interceptor de API para modo offline/APK Redireciona chamadas /api/ para localStorage + APIs diretas com SSE real.
No app original ele tinha estas funções/partes: lsSave, uid, jsonRes, emptyOk, getAiConfig, autoDetectUrl, callAiSSE, enqueueContent, enqueueError, readOpenAIStream, callOpenAICompat, callAiDirect, tryOpenAI, tryGemini, getSnippets, saveSnippets, handleSnippets, getCustomActions.
O original usava as bibliotecas @shared/schema: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${apiUrl.replace(/\/$/, , https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:streamGenerateContent?key=${cfg.gemini_api_key}&alt=sse, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}, /api/.... Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 41 — `js/98-queryclient.js` (era `fonte-replit/src/lib/queryClient.ts`, 68 linhas)

```text
Crie js/98-queryclient.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: resolveApiUrl, throwIfResNotOk, apiRequest.
O original usava as bibliotecas @tanstack/react-query: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 42 — `js/98-regras-fieis.js` (era `fonte-replit/src/lib/regras-fieis.js`, 136 linhas)

```text
Crie js/98-regras-fieis.js. Ele faz: regras-fieis.js — 02/12/2026 As REGRAS DO SERVIDOR da Replit (server/routes.ts) funcionando SEM servidor (APK, PWA, Netlify). Fica na frente do offline-api: recebe o pedido da tela, monta o pedido igual o servidor montava e entrega para o offline-api (ou chama a Claude direto). Nada de chave sai do aparelho.
No app original ele tinha estas funções/partes: instalarRegrasFieis, esforco, ementas, corta, chaves, montarProcess, montarRefine, montarCodigo, modeloClaude, claude, manda, chaveDaClaude.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 43 — `js/98-utils.js` (era `fonte-replit/src/lib/utils.ts`, 7 linhas)

```text
Crie js/98-utils.js. Ele é uma parte de logica do app.
O original usava as bibliotecas clsx, tailwind-merge: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 44 — `js/98-app.js` (era `fonte-replit/src/App.tsx`, 149 linhas)

```text
Crie js/98-app.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ErrorBoundary, Router, LoginOrSettings, App.
Ele usa o que já foi criado em: js/98-queryclient.js (pelo APP).
O original usava as bibliotecas react, wouter, @tanstack/react-query: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 45 — `js/98-vite-env-d.js` (era `fonte-replit/src/vite-env.d.ts`, 2 linhas)

```text
Crie js/98-vite-env-d.js. Ele faz: / <reference types="vite/client" />.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 46 — `js/98-tailwind-config.js` (era `fonte-replit/tailwind.config.ts`, 108 linhas)

```text
Crie js/98-tailwind-config.js. Ele é uma parte de logica do app.
O original usava as bibliotecas tailwindcss, tailwindcss-animate, @tailwindcss/typography: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 47 — `js/98-vite-config.js` (era `fonte-replit/vite.config.ts`, 45 linhas)

```text
Crie js/98-vite-config.js. Ele é uma parte de logica do app.
O original usava as bibliotecas vite, @vitejs/plugin-react, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 48 — `js/98-montar.js` (era `scripts/montar.mjs`, 12 linhas)

```text
Crie js/98-montar.js. Ele faz: npm run build → copia o app (pasta app/) para dist/, sem precisar instalar nada. Tira o que não deve ir para o ar (chaves, .env, kits de terminal) e confere se o index.html está lá.
No app original ele tinha estas funções/partes: contar.
O original usava as bibliotecas node:fs, node:path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 49 — `js/98-servir.js` (era `scripts/servir.mjs`, 10 linhas)

```text
Crie js/98-servir.js. Ele faz: npm start → abre a pasta dist (com as rotas do app, igual o Netlify) em http://127.0.0.1:5173.
O original usava as bibliotecas node:http, node:fs, node:path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 50 — `js/98-parte.js` (era `fonte-replit/api/.ts`, 1 linhas)

```text
Crie js/98-parte.js. Ele é uma parte de servidor do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 51 — `js/98-vite.js` (era `fonte-replit/server/vite.ts`, 53 linhas)

```text
Crie js/98-vite.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: setupVite.
Ele usa o que já foi criado em: js/98-vite-config.js (pelo APP).
O original usava as bibliotecas express, vite, http, fs, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 52 — `js/98-server.js` (era `fonte-replit/server/index.ts`, 210 linhas)

```text
Crie js/98-server.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: log, buildSessionMiddleware.
Ele usa o que já foi criado em: js/92-routes.js, js/93-static.js, js/85-local-config.js, js/90-storage.js, js/98-vite.js (pelo APP).
O original usava as bibliotecas express, express-session, path, http, pg, connect-pg-simple, drizzle-orm: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 53 — `js/98-client.js` (era `fonte-replit/server/replit_integrations/audio/client.ts`, 275 linhas)

```text
Crie js/98-client.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: detectAudioFormat, convertToWav, ensureCompatibleFormat, voiceChat, voiceChatStream, textToSpeech, textToSpeechStream, speechToText, speechToTextStream.
O original usava as bibliotecas openai, node:buffer, child_process, fs, crypto, os, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 54 — `js/98-audio.js` (era `fonte-replit/server/replit_integrations/audio/index.ts`, 15 linhas)

```text
Crie js/98-audio.js. Ele é uma parte de servidor do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 55 — `js/98-storage.js` (era `fonte-replit/server/replit_integrations/chat/storage.ts`, 44 linhas)

```text
Crie js/98-storage.js. Ele é uma parte de servidor do app.
Ele usa o que já foi criado em: js/15-db.js (pelo APP).
O original usava as bibliotecas @shared/schema, drizzle-orm: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 56 — `js/98-routes.js` (era `fonte-replit/server/replit_integrations/audio/routes.ts`, 137 linhas)

```text
Crie js/98-routes.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: registerAudioRoutes.
Ele usa o que já foi criado em: js/98-storage.js, js/98-client.js (pelo APP).
O original usava as bibliotecas express: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /api/conversations, GET /api/conversations/:id, POST /api/conversations, DELETE /api/conversations/:id, POST /api/conversations/:id/messages. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 57 — `js/98-batch.js` (era `fonte-replit/server/replit_integrations/batch/index.ts`, 8 linhas)

```text
Crie js/98-batch.js. Ele é uma parte de servidor do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 58 — `js/98-utils.js` (era `fonte-replit/server/replit_integrations/batch/utils.ts`, 183 linhas)

```text
Crie js/98-utils.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: with, isRateLimitError, batchProcess, batchProcessWithSSE.
O original usava as bibliotecas p-limit, p-retry: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 59 — `js/98-chat.js` (era `fonte-replit/server/replit_integrations/chat/index.ts`, 4 linhas)

```text
Crie js/98-chat.js. Ele é uma parte de servidor do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 60 — `js/98-routes.js` (era `fonte-replit/server/replit_integrations/chat/routes.ts`, 204 linhas)

```text
Crie js/98-routes.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: registerChatRoutes.
Ele usa o que já foi criado em: js/98-storage.js, js/90-storage.js (pelo APP).
O original usava as bibliotecas express, openai: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /api/conversations, GET /api/conversations/:id, POST /api/conversations, DELETE /api/conversations/:id, POST /api/conversations/:id/messages. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: ${cUrl}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 61 — `js/98-client.js` (era `fonte-replit/server/replit_integrations/image/client.ts`, 60 linhas)

```text
Crie js/98-client.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: generateImageBuffer, editImages.
O original usava as bibliotecas node:fs, openai, node:buffer: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 62 — `js/98-image.js` (era `fonte-replit/server/replit_integrations/image/index.ts`, 4 linhas)

```text
Crie js/98-image.js. Ele é uma parte de servidor do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 63 — `js/98-routes.js` (era `fonte-replit/server/replit_integrations/image/routes.ts`, 32 linhas)

```text
Crie js/98-routes.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: registerImageRoutes.
Ele usa o que já foi criado em: js/98-client.js (pelo APP).
O original usava as bibliotecas express: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas POST /api/generate-image. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 64 — `js/98-index-c4zu3f5w.js` (era `app/assets/index-C4zU3f5W.js`, 753 linhas)

```text
Crie js/98-index-c4zu3f5w.js. Ele é uma parte de tela do app.
Ele usa o que já foi criado em: js/70-ui-oie3zhb5.js, js/45-vendor-b26ydgyl.js, js/75-tiptap-c0-as83z.js, js/60-pdf-gh-brlfn.js, js/55-mammoth-browser-ckl07mbh.js, js/50-index-bgwec8km.js (pelo APP).
Ele chamava estes endereços: ${y.replace(/\/$/,, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:streamGenerateContent?key=${s.gemini_api_key}&alt=sse, ${m.replace(/\/$/,, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${c}, /api/code/run, /api/tts, /api/voice-chat, /api/doc-templates/upload-docx, /api/export/word-with-template, /api/jurisprudencia/buscar, /api/code-assistant, /api/upload/transcribe, /api/ai/process, /api/ai/refine, /api/git-push, ${u}/chat/completions, /api/jwt/status, /api/jwt/generate, /api/datajud/consulta, /api/datajud/consulta-oab. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 65 — `js/98-404.js` (era `app/404.html`, 50 linhas)

```text
Crie js/98-404.js. Ele faz: Assistente IA Jurídico.
Ele usa o que já foi criado em: js/40-auditoria-embutida.js, js/98-index-c4zu3f5w.js, js/65-regras-fieis.js, js/45-vendor-b26ydgyl.js, js/70-ui-oie3zhb5.js, js/75-tiptap-c0-as83z.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 66 — `js/98-auditoria.js` (era `app/auditoria.html`, 259 linhas)

```text
Crie js/98-auditoria.js. Ele faz: Auditoria Master - Dr. MAIKON DA ROCHA CALDEIRA — ⚖️ Auditoria Pericial.
No app original ele tinha estas funções/partes: buscarBCB, parseTJMG, getPrevKey, processarAuditoria.
Ele chamava estes endereços: https://api.bcb.gov.br/dados/serie/bcdata.sgs.${s}/dados?formato=json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 67 — `js/98-app.js` (era `app/index.html`, 50 linhas)

```text
Crie js/98-app.js. Ele faz: Assistente IA Jurídico.
Ele usa o que já foi criado em: js/40-auditoria-embutida.js, js/98-index-c4zu3f5w.js, js/65-regras-fieis.js, js/45-vendor-b26ydgyl.js, js/70-ui-oie3zhb5.js, js/75-tiptap-c0-as83z.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 68 — `js/98-client.js` (era `fonte-replit/client/index.html`, 31 linhas)

```text
Crie js/98-client.js. Ele faz: Assistente Jurídico IA.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 69 — `js/98-auditoria.js` (era `fonte-replit/client/public/auditoria.html`, 259 linhas)

```text
Crie js/98-auditoria.js. Ele faz: Auditoria Master - Dr. MAIKON DA ROCHA CALDEIRA — ⚖️ Auditoria Pericial.
No app original ele tinha estas funções/partes: buscarBCB, parseTJMG, getPrevKey, processarAuditoria.
Ele chamava estes endereços: https://api.bcb.gov.br/dados/serie/bcdata.sgs.${s}/dados?formato=json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 70 — `js/98-comparador.js` (era `fonte-replit/client/public/comparador.html`, 494 linhas)

```text
Crie js/98-comparador.js. Ele faz: Comparador Jurídico — TJMG + BCB — Comparador Juridico — TJMG (Fator) + BCB (Juros).
No app original ele tinha estas funções/partes: setClock, setStatus, fmtBRL, toNumberBR, parseDateBR, dateToYM, listMonths, addScenario, renderScenarios, renderTable.
Ele chamava estes endereços: https://api.bcb.gov.br/dados/serie/bcdata.sgs.. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 71 — `js/98-pwa-install.js` (era `fonte-replit/client/src/components/pwa-install.tsx`, 86 linhas)

```text
Crie js/98-pwa-install.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: PwaInstallBanner, handler, handleInstall, handleDismiss.
O original usava as bibliotecas react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 72 — `js/98-theme-provider.js` (era `fonte-replit/client/src/components/theme-provider.tsx`, 47 linhas)

```text
Crie js/98-theme-provider.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ThemeProvider, toggleTheme, useTheme.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 73 — `js/98-theme-toggle.js` (era `fonte-replit/client/src/components/theme-toggle.tsx`, 19 linhas)

```text
Crie js/98-theme-toggle.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ThemeToggle.
O original usava as bibliotecas lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 74 — `js/98-tiptap-editor.js` (era `fonte-replit/client/src/components/tiptap-editor.tsx`, 542 linhas)

```text
Crie js/98-tiptap-editor.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: TiptapEditor, applySize, applyLineHeight, Sep, toolbar.
O original usava as bibliotecas @tiptap/react, @tiptap/starter-kit, @tiptap/extension-text-align, @tiptap/extension-text-style, @tiptap/extension-color, @tiptap/extension-underline, @tiptap/extension-highlight, @tiptap/extension-font-family, @tiptap/extension-table, @tiptap/extension-link, @tiptap/core, react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 75 — `js/98-accordion.js` (era `fonte-replit/client/src/components/ui/accordion.tsx`, 57 linhas)

```text
Crie js/98-accordion.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-accordion, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 76 — `js/98-alert-dialog.js` (era `fonte-replit/client/src/components/ui/alert-dialog.tsx`, 140 linhas)

```text
Crie js/98-alert-dialog.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: AlertDialogHeader, AlertDialogFooter.
O original usava as bibliotecas react, @radix-ui/react-alert-dialog: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 77 — `js/98-alert.js` (era `fonte-replit/client/src/components/ui/alert.tsx`, 60 linhas)

```text
Crie js/98-alert.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 78 — `js/98-aspect-ratio.js` (era `fonte-replit/client/src/components/ui/aspect-ratio.tsx`, 6 linhas)

```text
Crie js/98-aspect-ratio.js. Ele é uma parte de tela do app.
O original usava as bibliotecas @radix-ui/react-aspect-ratio: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 79 — `js/98-avatar.js` (era `fonte-replit/client/src/components/ui/avatar.tsx`, 52 linhas)

```text
Crie js/98-avatar.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-avatar: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 80 — `js/98-badge.js` (era `fonte-replit/client/src/components/ui/badge.tsx`, 39 linhas)

```text
Crie js/98-badge.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Badge.
O original usava as bibliotecas react, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 81 — `js/98-breadcrumb.js` (era `fonte-replit/client/src/components/ui/breadcrumb.tsx`, 116 linhas)

```text
Crie js/98-breadcrumb.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: BreadcrumbSeparator, BreadcrumbEllipsis.
O original usava as bibliotecas react, @radix-ui/react-slot, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 82 — `js/98-button.js` (era `fonte-replit/client/src/components/ui/button.tsx`, 63 linhas)

```text
Crie js/98-button.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-slot, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 83 — `js/98-calendar.js` (era `fonte-replit/client/src/components/ui/calendar.tsx`, 69 linhas)

```text
Crie js/98-calendar.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Calendar.
O original usava as bibliotecas react, lucide-react, react-day-picker: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 84 — `js/98-card.js` (era `fonte-replit/client/src/components/ui/card.tsx`, 86 linhas)

```text
Crie js/98-card.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 85 — `js/98-carousel.js` (era `fonte-replit/client/src/components/ui/carousel.tsx`, 261 linhas)

```text
Crie js/98-carousel.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useCarousel.
O original usava as bibliotecas react, embla-carousel-react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 86 — `js/98-chart.js` (era `fonte-replit/client/src/components/ui/chart.tsx`, 366 linhas)

```text
Crie js/98-chart.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useChart, ChartStyle, getPayloadConfigFromPayload.
O original usava as bibliotecas react, recharts: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 87 — `js/98-checkbox.js` (era `fonte-replit/client/src/components/ui/checkbox.tsx`, 29 linhas)

```text
Crie js/98-checkbox.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-checkbox, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 88 — `js/98-collapsible.js` (era `fonte-replit/client/src/components/ui/collapsible.tsx`, 12 linhas)

```text
Crie js/98-collapsible.js. Ele é uma parte de tela do app.
O original usava as bibliotecas @radix-ui/react-collapsible: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 89 — `js/98-command.js` (era `fonte-replit/client/src/components/ui/command.tsx`, 152 linhas)

```text
Crie js/98-command.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: CommandDialog, CommandShortcut.
O original usava as bibliotecas react, @radix-ui/react-dialog, cmdk, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 90 — `js/98-context-menu.js` (era `fonte-replit/client/src/components/ui/context-menu.tsx`, 199 linhas)

```text
Crie js/98-context-menu.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ContextMenuShortcut.
O original usava as bibliotecas react, @radix-ui/react-context-menu, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 91 — `js/98-dialog.js` (era `fonte-replit/client/src/components/ui/dialog.tsx`, 123 linhas)

```text
Crie js/98-dialog.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: DialogHeader, DialogFooter.
O original usava as bibliotecas react, @radix-ui/react-dialog, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 92 — `js/98-drawer.js` (era `fonte-replit/client/src/components/ui/drawer.tsx`, 119 linhas)

```text
Crie js/98-drawer.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Drawer, DrawerHeader, DrawerFooter.
O original usava as bibliotecas react, vaul: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 93 — `js/98-dropdown-menu.js` (era `fonte-replit/client/src/components/ui/dropdown-menu.tsx`, 199 linhas)

```text
Crie js/98-dropdown-menu.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: DropdownMenuShortcut.
O original usava as bibliotecas react, @radix-ui/react-dropdown-menu, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 94 — `js/98-form.js` (era `fonte-replit/client/src/components/ui/form.tsx`, 179 linhas)

```text
Crie js/98-form.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useFormField.
O original usava as bibliotecas react, @radix-ui/react-label, @radix-ui/react-slot, react-hook-form: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 95 — `js/98-hover-card.js` (era `fonte-replit/client/src/components/ui/hover-card.tsx`, 30 linhas)

```text
Crie js/98-hover-card.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-hover-card: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 96 — `js/98-input-otp.js` (era `fonte-replit/client/src/components/ui/input-otp.tsx`, 70 linhas)

```text
Crie js/98-input-otp.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, input-otp, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 97 — `js/98-input.js` (era `fonte-replit/client/src/components/ui/input.tsx`, 24 linhas)

```text
Crie js/98-input.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 98 — `js/98-label.js` (era `fonte-replit/client/src/components/ui/label.tsx`, 25 linhas)

```text
Crie js/98-label.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-label, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 99 — `js/98-menubar.js` (era `fonte-replit/client/src/components/ui/menubar.tsx`, 257 linhas)

```text
Crie js/98-menubar.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: MenubarMenu, MenubarGroup, MenubarPortal, MenubarRadioGroup, MenubarSub, MenubarShortcut.
O original usava as bibliotecas react, @radix-ui/react-menubar, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 100 — `js/98-navigation-menu.js` (era `fonte-replit/client/src/components/ui/navigation-menu.tsx`, 129 linhas)

```text
Crie js/98-navigation-menu.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-navigation-menu, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 101 — `js/98-pagination.js` (era `fonte-replit/client/src/components/ui/pagination.tsx`, 118 linhas)

```text
Crie js/98-pagination.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Pagination, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis.
O original usava as bibliotecas react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 102 — `js/98-popover.js` (era `fonte-replit/client/src/components/ui/popover.tsx`, 30 linhas)

```text
Crie js/98-popover.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-popover: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 103 — `js/98-progress.js` (era `fonte-replit/client/src/components/ui/progress.tsx`, 29 linhas)

```text
Crie js/98-progress.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-progress: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 104 — `js/98-radio-group.js` (era `fonte-replit/client/src/components/ui/radio-group.tsx`, 43 linhas)

```text
Crie js/98-radio-group.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-radio-group, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 105 — `js/98-resizable.js` (era `fonte-replit/client/src/components/ui/resizable.tsx`, 46 linhas)

```text
Crie js/98-resizable.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ResizablePanelGroup, ResizableHandle.
O original usava as bibliotecas lucide-react, react-resizable-panels: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 106 — `js/98-scroll-area.js` (era `fonte-replit/client/src/components/ui/scroll-area.tsx`, 47 linhas)

```text
Crie js/98-scroll-area.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-scroll-area: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 107 — `js/98-select.js` (era `fonte-replit/client/src/components/ui/select.tsx`, 161 linhas)

```text
Crie js/98-select.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-select, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 108 — `js/98-separator.js` (era `fonte-replit/client/src/components/ui/separator.tsx`, 30 linhas)

```text
Crie js/98-separator.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-separator: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 109 — `js/98-sheet.js` (era `fonte-replit/client/src/components/ui/sheet.tsx`, 141 linhas)

```text
Crie js/98-sheet.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: SheetHeader, SheetFooter.
O original usava as bibliotecas react, @radix-ui/react-dialog, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 110 — `js/98-sidebar.js` (era `fonte-replit/client/src/components/ui/sidebar.tsx`, 728 linhas)

```text
Crie js/98-sidebar.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useSidebar, SidebarProvider, handleKeyDown, Sidebar, SidebarTrigger, SidebarRail, SidebarInset, SidebarInput, SidebarHeader, SidebarFooter, SidebarSeparator, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupAction, SidebarGroupContent, SidebarMenu, SidebarMenuItem.
O original usava as bibliotecas react, @radix-ui/react-slot, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 111 — `js/98-skeleton.js` (era `fonte-replit/client/src/components/ui/skeleton.tsx`, 16 linhas)

```text
Crie js/98-skeleton.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Skeleton.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 112 — `js/98-slider.js` (era `fonte-replit/client/src/components/ui/slider.tsx`, 27 linhas)

```text
Crie js/98-slider.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-slider: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 113 — `js/98-switch.js` (era `fonte-replit/client/src/components/ui/switch.tsx`, 28 linhas)

```text
Crie js/98-switch.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-switch: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 114 — `js/98-table.js` (era `fonte-replit/client/src/components/ui/table.tsx`, 118 linhas)

```text
Crie js/98-table.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 115 — `js/98-tabs.js` (era `fonte-replit/client/src/components/ui/tabs.tsx`, 54 linhas)

```text
Crie js/98-tabs.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-tabs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 116 — `js/98-textarea.js` (era `fonte-replit/client/src/components/ui/textarea.tsx`, 23 linhas)

```text
Crie js/98-textarea.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 117 — `js/98-toast.js` (era `fonte-replit/client/src/components/ui/toast.tsx`, 128 linhas)

```text
Crie js/98-toast.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-toast, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 118 — `js/98-toaster.js` (era `fonte-replit/client/src/components/ui/toaster.tsx`, 34 linhas)

```text
Crie js/98-toaster.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Toaster.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 119 — `js/98-toggle-group.js` (era `fonte-replit/client/src/components/ui/toggle-group.tsx`, 62 linhas)

```text
Crie js/98-toggle-group.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-toggle-group, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 120 — `js/98-toggle.js` (era `fonte-replit/client/src/components/ui/toggle.tsx`, 44 linhas)

```text
Crie js/98-toggle.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-toggle, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 121 — `js/98-tooltip.js` (era `fonte-replit/client/src/components/ui/tooltip.tsx`, 31 linhas)

```text
Crie js/98-tooltip.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-tooltip: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 122 — `js/98-auditoria-financeira.js` (era `fonte-replit/client/src/pages/auditoria-financeira.tsx`, 25 linhas)

```text
Crie js/98-auditoria-financeira.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: AuditoriaFinanceira.
O original usava as bibliotecas wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 123 — `js/98-code-assistant.js` (era `fonte-replit/client/src/pages/code-assistant.tsx`, 1000 linhas)

```text
Crie js/98-code-assistant.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: detectProvider, CodeBlock, doCopy, RenderText, RenderContent, CodeAssistant, applyKey, saveCurrentKey, loadKey, removeKey, stopGeneration, clearHistory, exportConversation, handleImport, copyMessage, copyTextOnly.
O original usava as bibliotecas react, lucide-react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/tts, /api/code-assistant. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 124 — `js/98-comparador-juridico.js` (era `fonte-replit/client/src/pages/comparador-juridico.tsx`, 25 linhas)

```text
Crie js/98-comparador-juridico.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ComparadorJuridico.
O original usava as bibliotecas wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 125 — `js/98-comunicacoes-cnj.js` (era `fonte-replit/client/src/pages/comunicacoes-cnj.tsx`, 403 linhas)

```text
Crie js/98-comunicacoes-cnj.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: parseItem, ComunicacoesCnj, buscar, toggleExpand, formatDate, cleanTexto.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://comunicaapi.pje.jus.br/api/v1/comunicacao?${params.toString()}, /api/cnj/comunicacoes. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 126 — `js/98-configuracoes.js` (era `fonte-replit/client/src/pages/configuracoes.tsx`, 484 linhas)

```text
Crie js/98-configuracoes.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: MaskedInput, StatusBadge, Configuracoes, loadAll, set, testAiKey, saveAiKeys, connectDatabase, saveAppPassword, saveSessionSecret, generateSecret.
O original usava as bibliotecas react, lucide-react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/settings/ai-config, /api/settings/system-status, /api/settings/test-ai-key, /api/settings/database-reconnect, /api/settings/app-password, /api/settings/session-secret. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 127 — `js/98-consulta-corporativo.js` (era `fonte-replit/client/src/pages/consulta-corporativo.tsx`, 479 linhas)

```text
Crie js/98-consulta-corporativo.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ConsultaCorporativo, formatCpf, searchAdvogado, searchMagistrados, copyToClipboard, formatAdvText.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/corporativo/advogado/cpf/${cpfClean}, /api/corporativo/advogado/oab/${oabUf}/${num}, /api/corporativo/magistrados/${magTribunal}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 128 — `js/98-consulta-pdpj.js` (era `fonte-replit/client/src/pages/consulta-pdpj.tsx`, 671 linhas)

```text
Crie js/98-consulta-pdpj.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ConsultaPdpj, formatCpf, baseBody, testConnection, fetchComunicacoes, fetchRepresentados, checkHabilitacao, fetchPessoa, copyJson.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/pdpj/status, /api/pdpj/test-connection, /api/pdpj/comunicacoes, /api/pdpj/representados, /api/pdpj/habilitacao, /api/pdpj/pessoa. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 129 — `js/98-consulta-processual.js` (era `fonte-replit/client/src/pages/consulta-processual.tsx`, 656 linhas)

```text
Crie js/98-consulta-processual.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: formatDate, formatDateShort, formatProcessoNumber, ConsultaProcessual.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/datajud/consulta, /api/datajud/consulta-oab. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 130 — `js/98-filtrador.js` (era `fonte-replit/client/src/pages/filtrador.tsx`, 732 linhas)

```text
Crie js/98-filtrador.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: saveLS, loadLS, cleanMarkdownNoise, splitParagraphs, normalizeForCompare, makeShingles, signature, jaccard, parseLines, buildRegexList, applyBanRules, applyCaptureRules, filterText, escapeHtml, download, FiltradorJuridico, walk, exportTxt.
O original usava as bibliotecas react, wouter, lucide-react, mammoth, pdfjs-dist: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 131 — `js/98-jurisprudencia.js` (era `fonte-replit/client/src/pages/jurisprudencia.tsx`, 3837 linhas)

```text
Crie js/98-jurisprudencia.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Jurisprudencia, updateFormat, handler, resetPromptTplForm, openNewPromptTpl, openEditPromptTpl, savePromptTpl, copyPromptTplToClipboard, resetDocTplForm, openNewDocTpl, openEditDocTpl, saveDocTpl, handleDocxTemplateUpload, loadFromHistory, resetModelForm, openNewModel, openEditModel, saveModel.
O original usava as bibliotecas react, wouter, @tanstack/react-query, @shared/schema, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/tts, /api/doc-templates/upload-docx, /api/export/word-with-template, /api/jurisprudencia/buscar, /api/import/url, /api/upload/extract-text, /api/upload/transcribe, /api/ai/process, /api/ai/refine. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 132 — `js/98-legal-assistant.js` (era `fonte-replit/client/src/pages/legal-assistant.tsx`, 5410 linhas)

```text
Crie js/98-legal-assistant.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: LegalAssistant, updateFormat, handler, iniciarDitado, refreshDemoKeyStatus, startMic, resetPromptTplForm, openNewPromptTpl, openEditPromptTpl, savePromptTpl, copyPromptTplToClipboard, resetDocTplForm, openNewDocTpl, openEditDocTpl, saveDocTpl, handleDocxTemplateUpload, loadFromHistory, resetModelForm.
O original usava as bibliotecas react, wouter, @tanstack/react-query, @shared/schema, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/demo-key-status, /api/demo-key-config, /api/tts, /api/voice-chat, /api/doc-templates/upload-docx, /api/export/word-with-template, /api/jurisprudencia/buscar, /api/code-assistant, /api/import/url, /api/upload/extract-text, /api/upload/transcribe, /api/ai/process, /api/ai/refine, /api/git-push, /api/ai-usage-summary, /api/ai-usage-credit, /api/demo-key-test. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 133 — `js/98-login.js` (era `fonte-replit/client/src/pages/login.tsx`, 119 linhas)

```text
Crie js/98-login.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: LoginPage, handleSubmit.
O original usava as bibliotecas react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/auth/login. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 134 — `js/98-not-found.js` (era `fonte-replit/client/src/pages/not-found.tsx`, 33 linhas)

```text
Crie js/98-not-found.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: NotFound.
O original usava as bibliotecas lucide-react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 135 — `js/98-painel-processos.js` (era `fonte-replit/client/src/pages/painel-processos.tsx`, 758 linhas)

```text
Crie js/98-painel-processos.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: formatProcessoNumber, formatDate, formatDateTime, detectTribunal, PainelProcessos, searchByOab, addFromOabResult, addAllFromOab, addProcesso, refreshProcesso, toggleExpand, saveApelido, toggleStatus, copyAllData.
O original usava as bibliotecas react, @tanstack/react-query, wouter, @shared/schema, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/datajud/consulta-oab, /api/datajud/consulta. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 136 — `js/98-playground.js` (era `fonte-replit/client/src/pages/playground.tsx`, 1473 linhas)

```text
Crie js/98-playground.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: App, mostrarStatus, handleFile, processarDados, get, copiarWord, salvarLocal, excluir, Field, testarAPI, detectMode, preprocessJSX, Playground, runCodeWithAI, getContentForMode, loadSnippet, handleCopyCode, handleDownload.
O original usava as bibliotecas react, wouter, lucide-react, @tanstack/react-query, @shared/schema: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/code/run. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 137 — `js/98-previdenciario.js` (era `fonte-replit/client/src/pages/previdenciario.tsx`, 770 linhas)

```text
Crie js/98-previdenciario.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: naturezaLabel, naturezaBadge, parseValorBR, fmtBR, extrairTextoPdf, extrairTextoOrdenado, parsearDtcCtc, UploadZone, SectionCard, InfoRow, PrevidenciarioPage, processarCnisOuCarta, processarDtcCtc, set, exportarCsv, exportarJson.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 138 — `js/98-robo-djen.js` (era `fonte-replit/client/src/pages/robo-djen.tsx`, 1053 linhas)

```text
Crie js/98-robo-djen.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: RoboDjenPage, gerarToken, copiarToken, buscarOAB, buscarProcesso.
O original usava as bibliotecas react, @tanstack/react-query, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/djen/config, /api/djen/gerar-token, /api/pesquisa/oab?${params}, /api/pesquisa/processo?${params}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 139 — `js/98-token-generator.js` (era `fonte-replit/client/src/pages/token-generator.tsx`, 450 linhas)

```text
Crie js/98-token-generator.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: TokenGenerator, formatCpf, generateToken, copyToClipboard.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/jwt/status, /api/jwt/generate. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 140 — `js/98-tramitacao.js` (era `fonte-replit/client/src/pages/tramitacao.tsx`, 828 linhas)

```text
Crie js/98-tramitacao.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: fmt, fmtPhone, TramitacaoPage, handleTestConnection.
O original usava as bibliotecas react, @tanstack/react-query, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/tramitacao/test, /api/tramitacao/clientes?page=${clientePage}&per_page=20, /api/tramitacao/clientes/${selectedCliente.id}, /api/tramitacao/usuarios. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 141 — `js/98-fonte-replit.js` (era `fonte-replit/index.html`, 29 linhas)

```text
Crie js/98-fonte-replit.js. Ele faz: Assistente IA Jurídico.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 142 — `js/98-auditoria.js` (era `fonte-replit/public/auditoria.html`, 259 linhas)

```text
Crie js/98-auditoria.js. Ele faz: Auditoria Master - Dr. MAIKON DA ROCHA CALDEIRA — ⚖️ Auditoria Pericial.
No app original ele tinha estas funções/partes: buscarBCB, parseTJMG, getPrevKey, processarAuditoria.
Ele chamava estes endereços: https://api.bcb.gov.br/dados/serie/bcdata.sgs.${s}/dados?formato=json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 143 — `js/98-pwa-install.js` (era `fonte-replit/src/components/pwa-install.tsx`, 86 linhas)

```text
Crie js/98-pwa-install.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: PwaInstallBanner, handler, handleInstall, handleDismiss.
O original usava as bibliotecas react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 144 — `js/98-theme-provider.js` (era `fonte-replit/src/components/theme-provider.tsx`, 47 linhas)

```text
Crie js/98-theme-provider.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ThemeProvider, toggleTheme, useTheme.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 145 — `js/98-theme-toggle.js` (era `fonte-replit/src/components/theme-toggle.tsx`, 19 linhas)

```text
Crie js/98-theme-toggle.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ThemeToggle.
O original usava as bibliotecas lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 146 — `js/98-tiptap-editor.js` (era `fonte-replit/src/components/tiptap-editor.tsx`, 542 linhas)

```text
Crie js/98-tiptap-editor.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: TiptapEditor, applySize, applyLineHeight, Sep, toolbar.
O original usava as bibliotecas @tiptap/react, @tiptap/starter-kit, @tiptap/extension-text-align, @tiptap/extension-text-style, @tiptap/extension-color, @tiptap/extension-underline, @tiptap/extension-highlight, @tiptap/extension-font-family, @tiptap/extension-table, @tiptap/extension-link, @tiptap/core, react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 147 — `js/98-accordion.js` (era `fonte-replit/src/components/ui/accordion.tsx`, 57 linhas)

```text
Crie js/98-accordion.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-accordion, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 148 — `js/98-alert-dialog.js` (era `fonte-replit/src/components/ui/alert-dialog.tsx`, 140 linhas)

```text
Crie js/98-alert-dialog.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: AlertDialogHeader, AlertDialogFooter.
O original usava as bibliotecas react, @radix-ui/react-alert-dialog: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 149 — `js/98-alert.js` (era `fonte-replit/src/components/ui/alert.tsx`, 60 linhas)

```text
Crie js/98-alert.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 150 — `js/98-aspect-ratio.js` (era `fonte-replit/src/components/ui/aspect-ratio.tsx`, 6 linhas)

```text
Crie js/98-aspect-ratio.js. Ele é uma parte de tela do app.
O original usava as bibliotecas @radix-ui/react-aspect-ratio: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 151 — `js/98-avatar.js` (era `fonte-replit/src/components/ui/avatar.tsx`, 52 linhas)

```text
Crie js/98-avatar.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-avatar: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 152 — `js/98-badge.js` (era `fonte-replit/src/components/ui/badge.tsx`, 39 linhas)

```text
Crie js/98-badge.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Badge.
O original usava as bibliotecas react, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 153 — `js/98-breadcrumb.js` (era `fonte-replit/src/components/ui/breadcrumb.tsx`, 116 linhas)

```text
Crie js/98-breadcrumb.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: BreadcrumbSeparator, BreadcrumbEllipsis.
O original usava as bibliotecas react, @radix-ui/react-slot, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 154 — `js/98-button.js` (era `fonte-replit/src/components/ui/button.tsx`, 63 linhas)

```text
Crie js/98-button.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-slot, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 155 — `js/98-calendar.js` (era `fonte-replit/src/components/ui/calendar.tsx`, 69 linhas)

```text
Crie js/98-calendar.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Calendar.
O original usava as bibliotecas react, lucide-react, react-day-picker: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 156 — `js/98-card.js` (era `fonte-replit/src/components/ui/card.tsx`, 86 linhas)

```text
Crie js/98-card.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 157 — `js/98-carousel.js` (era `fonte-replit/src/components/ui/carousel.tsx`, 261 linhas)

```text
Crie js/98-carousel.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useCarousel.
O original usava as bibliotecas react, embla-carousel-react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 158 — `js/98-chart.js` (era `fonte-replit/src/components/ui/chart.tsx`, 366 linhas)

```text
Crie js/98-chart.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useChart, ChartStyle, getPayloadConfigFromPayload.
O original usava as bibliotecas react, recharts: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 159 — `js/98-checkbox.js` (era `fonte-replit/src/components/ui/checkbox.tsx`, 29 linhas)

```text
Crie js/98-checkbox.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-checkbox, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 160 — `js/98-collapsible.js` (era `fonte-replit/src/components/ui/collapsible.tsx`, 12 linhas)

```text
Crie js/98-collapsible.js. Ele é uma parte de tela do app.
O original usava as bibliotecas @radix-ui/react-collapsible: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 161 — `js/98-command.js` (era `fonte-replit/src/components/ui/command.tsx`, 152 linhas)

```text
Crie js/98-command.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: CommandDialog, CommandShortcut.
O original usava as bibliotecas react, @radix-ui/react-dialog, cmdk, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 162 — `js/98-context-menu.js` (era `fonte-replit/src/components/ui/context-menu.tsx`, 199 linhas)

```text
Crie js/98-context-menu.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ContextMenuShortcut.
O original usava as bibliotecas react, @radix-ui/react-context-menu, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 163 — `js/98-dialog.js` (era `fonte-replit/src/components/ui/dialog.tsx`, 123 linhas)

```text
Crie js/98-dialog.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: DialogHeader, DialogFooter.
O original usava as bibliotecas react, @radix-ui/react-dialog, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 164 — `js/98-drawer.js` (era `fonte-replit/src/components/ui/drawer.tsx`, 119 linhas)

```text
Crie js/98-drawer.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Drawer, DrawerHeader, DrawerFooter.
O original usava as bibliotecas react, vaul: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 165 — `js/98-dropdown-menu.js` (era `fonte-replit/src/components/ui/dropdown-menu.tsx`, 199 linhas)

```text
Crie js/98-dropdown-menu.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: DropdownMenuShortcut.
O original usava as bibliotecas react, @radix-ui/react-dropdown-menu, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 166 — `js/98-form.js` (era `fonte-replit/src/components/ui/form.tsx`, 179 linhas)

```text
Crie js/98-form.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useFormField.
O original usava as bibliotecas react, @radix-ui/react-label, @radix-ui/react-slot, react-hook-form: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 167 — `js/98-hover-card.js` (era `fonte-replit/src/components/ui/hover-card.tsx`, 30 linhas)

```text
Crie js/98-hover-card.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-hover-card: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 168 — `js/98-input-otp.js` (era `fonte-replit/src/components/ui/input-otp.tsx`, 70 linhas)

```text
Crie js/98-input-otp.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, input-otp, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 169 — `js/98-input.js` (era `fonte-replit/src/components/ui/input.tsx`, 24 linhas)

```text
Crie js/98-input.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 170 — `js/98-label.js` (era `fonte-replit/src/components/ui/label.tsx`, 25 linhas)

```text
Crie js/98-label.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-label, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 171 — `js/98-menubar.js` (era `fonte-replit/src/components/ui/menubar.tsx`, 257 linhas)

```text
Crie js/98-menubar.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: MenubarMenu, MenubarGroup, MenubarPortal, MenubarRadioGroup, MenubarSub, MenubarShortcut.
O original usava as bibliotecas react, @radix-ui/react-menubar, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 172 — `js/98-navigation-menu.js` (era `fonte-replit/src/components/ui/navigation-menu.tsx`, 129 linhas)

```text
Crie js/98-navigation-menu.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-navigation-menu, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 173 — `js/98-pagination.js` (era `fonte-replit/src/components/ui/pagination.tsx`, 118 linhas)

```text
Crie js/98-pagination.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Pagination, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis.
O original usava as bibliotecas react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 174 — `js/98-popover.js` (era `fonte-replit/src/components/ui/popover.tsx`, 30 linhas)

```text
Crie js/98-popover.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-popover: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 175 — `js/98-progress.js` (era `fonte-replit/src/components/ui/progress.tsx`, 29 linhas)

```text
Crie js/98-progress.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-progress: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 176 — `js/98-radio-group.js` (era `fonte-replit/src/components/ui/radio-group.tsx`, 43 linhas)

```text
Crie js/98-radio-group.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-radio-group, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 177 — `js/98-resizable.js` (era `fonte-replit/src/components/ui/resizable.tsx`, 46 linhas)

```text
Crie js/98-resizable.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ResizablePanelGroup, ResizableHandle.
O original usava as bibliotecas lucide-react, react-resizable-panels: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 178 — `js/98-scroll-area.js` (era `fonte-replit/src/components/ui/scroll-area.tsx`, 47 linhas)

```text
Crie js/98-scroll-area.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-scroll-area: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 179 — `js/98-select.js` (era `fonte-replit/src/components/ui/select.tsx`, 161 linhas)

```text
Crie js/98-select.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-select, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 180 — `js/98-separator.js` (era `fonte-replit/src/components/ui/separator.tsx`, 30 linhas)

```text
Crie js/98-separator.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-separator: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 181 — `js/98-sheet.js` (era `fonte-replit/src/components/ui/sheet.tsx`, 141 linhas)

```text
Crie js/98-sheet.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: SheetHeader, SheetFooter.
O original usava as bibliotecas react, @radix-ui/react-dialog, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 182 — `js/98-sidebar.js` (era `fonte-replit/src/components/ui/sidebar.tsx`, 728 linhas)

```text
Crie js/98-sidebar.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useSidebar, SidebarProvider, handleKeyDown, Sidebar, SidebarTrigger, SidebarRail, SidebarInset, SidebarInput, SidebarHeader, SidebarFooter, SidebarSeparator, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupAction, SidebarGroupContent, SidebarMenu, SidebarMenuItem.
O original usava as bibliotecas react, @radix-ui/react-slot, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 183 — `js/98-skeleton.js` (era `fonte-replit/src/components/ui/skeleton.tsx`, 16 linhas)

```text
Crie js/98-skeleton.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Skeleton.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 184 — `js/98-slider.js` (era `fonte-replit/src/components/ui/slider.tsx`, 27 linhas)

```text
Crie js/98-slider.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-slider: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 185 — `js/98-switch.js` (era `fonte-replit/src/components/ui/switch.tsx`, 28 linhas)

```text
Crie js/98-switch.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-switch: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 186 — `js/98-table.js` (era `fonte-replit/src/components/ui/table.tsx`, 118 linhas)

```text
Crie js/98-table.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 187 — `js/98-tabs.js` (era `fonte-replit/src/components/ui/tabs.tsx`, 54 linhas)

```text
Crie js/98-tabs.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-tabs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 188 — `js/98-textarea.js` (era `fonte-replit/src/components/ui/textarea.tsx`, 23 linhas)

```text
Crie js/98-textarea.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 189 — `js/98-toast.js` (era `fonte-replit/src/components/ui/toast.tsx`, 128 linhas)

```text
Crie js/98-toast.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-toast, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 190 — `js/98-toaster.js` (era `fonte-replit/src/components/ui/toaster.tsx`, 34 linhas)

```text
Crie js/98-toaster.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Toaster.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 191 — `js/98-toggle-group.js` (era `fonte-replit/src/components/ui/toggle-group.tsx`, 62 linhas)

```text
Crie js/98-toggle-group.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-toggle-group, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 192 — `js/98-toggle.js` (era `fonte-replit/src/components/ui/toggle.tsx`, 44 linhas)

```text
Crie js/98-toggle.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-toggle, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 193 — `js/98-tooltip.js` (era `fonte-replit/src/components/ui/tooltip.tsx`, 31 linhas)

```text
Crie js/98-tooltip.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-tooltip: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 194 — `js/98-auditoria-financeira.js` (era `fonte-replit/src/pages/auditoria-financeira.tsx`, 27 linhas)

```text
Crie js/98-auditoria-financeira.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: AuditoriaFinanceira.
O original usava as bibliotecas wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 195 — `js/98-code-assistant.js` (era `fonte-replit/src/pages/code-assistant.tsx`, 1000 linhas)

```text
Crie js/98-code-assistant.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: detectProvider, CodeBlock, doCopy, RenderText, RenderContent, CodeAssistant, applyKey, saveCurrentKey, loadKey, removeKey, stopGeneration, clearHistory, exportConversation, handleImport, copyMessage, copyTextOnly.
O original usava as bibliotecas react, lucide-react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/tts, /api/code-assistant. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 196 — `js/98-comparador-juridico.js` (era `fonte-replit/src/pages/comparador-juridico.tsx`, 25 linhas)

```text
Crie js/98-comparador-juridico.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ComparadorJuridico.
O original usava as bibliotecas wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 197 — `js/98-comunicacoes-cnj.js` (era `fonte-replit/src/pages/comunicacoes-cnj.tsx`, 403 linhas)

```text
Crie js/98-comunicacoes-cnj.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: parseItem, ComunicacoesCnj, buscar, toggleExpand, formatDate, cleanTexto.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://comunicaapi.pje.jus.br/api/v1/comunicacao?${params.toString()}, /api/cnj/comunicacoes. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 198 — `js/98-configuracoes.js` (era `fonte-replit/src/pages/configuracoes.tsx`, 352 linhas)

```text
Crie js/98-configuracoes.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: loadConfig, saveConfig, KeyInput, StatusDot, SectionCard, FieldRow, Configuracoes, set, handleSave, testKey, clearAll.
O original usava as bibliotecas react, lucide-react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/settings/test-ai-key. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 199 — `js/98-consulta-corporativo.js` (era `fonte-replit/src/pages/consulta-corporativo.tsx`, 479 linhas)

```text
Crie js/98-consulta-corporativo.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ConsultaCorporativo, formatCpf, searchAdvogado, searchMagistrados, copyToClipboard, formatAdvText.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/corporativo/advogado/cpf/${cpfClean}, /api/corporativo/advogado/oab/${oabUf}/${num}, /api/corporativo/magistrados/${magTribunal}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 200 — `js/98-consulta-pdpj.js` (era `fonte-replit/src/pages/consulta-pdpj.tsx`, 671 linhas)

```text
Crie js/98-consulta-pdpj.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ConsultaPdpj, formatCpf, baseBody, testConnection, fetchComunicacoes, fetchRepresentados, checkHabilitacao, fetchPessoa, copyJson.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/pdpj/status, /api/pdpj/test-connection, /api/pdpj/comunicacoes, /api/pdpj/representados, /api/pdpj/habilitacao, /api/pdpj/pessoa. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 201 — `js/98-consulta-processual.js` (era `fonte-replit/src/pages/consulta-processual.tsx`, 656 linhas)

```text
Crie js/98-consulta-processual.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: formatDate, formatDateShort, formatProcessoNumber, ConsultaProcessual.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/datajud/consulta, /api/datajud/consulta-oab. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 202 — `js/98-filtrador.js` (era `fonte-replit/src/pages/filtrador.tsx`, 732 linhas)

```text
Crie js/98-filtrador.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: saveLS, loadLS, cleanMarkdownNoise, splitParagraphs, normalizeForCompare, makeShingles, signature, jaccard, parseLines, buildRegexList, applyBanRules, applyCaptureRules, filterText, escapeHtml, download, FiltradorJuridico, walk, exportTxt.
O original usava as bibliotecas react, wouter, lucide-react, mammoth, pdfjs-dist: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 203 — `js/98-jurisprudencia.js` (era `fonte-replit/src/pages/jurisprudencia.tsx`, 3837 linhas)

```text
Crie js/98-jurisprudencia.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Jurisprudencia, updateFormat, handler, resetPromptTplForm, openNewPromptTpl, openEditPromptTpl, savePromptTpl, copyPromptTplToClipboard, resetDocTplForm, openNewDocTpl, openEditDocTpl, saveDocTpl, handleDocxTemplateUpload, loadFromHistory, resetModelForm, openNewModel, openEditModel, saveModel.
O original usava as bibliotecas react, wouter, @tanstack/react-query, @shared/schema, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/tts, /api/doc-templates/upload-docx, /api/export/word-with-template, /api/jurisprudencia/buscar, /api/import/url, /api/upload/extract-text, /api/upload/transcribe, /api/ai/process, /api/ai/refine. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 204 — `js/98-legal-assistant.js` (era `fonte-replit/src/pages/legal-assistant.tsx`, 5488 linhas)

```text
Crie js/98-legal-assistant.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: LegalAssistant, loadDemoKeyInfo, updateFormat, handler, iniciarDitado, startMic, resetPromptTplForm, openNewPromptTpl, openEditPromptTpl, savePromptTpl, copyPromptTplToClipboard, resetDocTplForm, openNewDocTpl, openEditDocTpl, saveDocTpl, handleDocxTemplateUpload, loadFromHistory, resetModelForm.
O original usava as bibliotecas react, wouter, @tanstack/react-query, @shared/schema, lucide-react, pdfjs-dist, mammoth: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/tts, /api/voice-chat, /api/doc-templates/upload-docx, /api/export/word-with-template, /api/jurisprudencia/buscar, /api/code-assistant, /api/import/url, /api/upload/transcribe, /api/ai/process, /api/ai/refine, /api/git-push, ${baseUrl}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 205 — `js/98-login.js` (era `fonte-replit/src/pages/login.tsx`, 119 linhas)

```text
Crie js/98-login.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: LoginPage, handleSubmit.
O original usava as bibliotecas react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/auth/login. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 206 — `js/98-not-found.js` (era `fonte-replit/src/pages/not-found.tsx`, 33 linhas)

```text
Crie js/98-not-found.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: NotFound.
O original usava as bibliotecas lucide-react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 207 — `js/98-painel-processos.js` (era `fonte-replit/src/pages/painel-processos.tsx`, 758 linhas)

```text
Crie js/98-painel-processos.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: formatProcessoNumber, formatDate, formatDateTime, detectTribunal, PainelProcessos, searchByOab, addFromOabResult, addAllFromOab, addProcesso, refreshProcesso, toggleExpand, saveApelido, toggleStatus, copyAllData.
O original usava as bibliotecas react, @tanstack/react-query, wouter, @shared/schema, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/datajud/consulta-oab, /api/datajud/consulta. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 208 — `js/98-playground.js` (era `fonte-replit/src/pages/playground.tsx`, 1473 linhas)

```text
Crie js/98-playground.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: App, mostrarStatus, handleFile, processarDados, get, copiarWord, salvarLocal, excluir, Field, testarAPI, detectMode, preprocessJSX, Playground, runCodeWithAI, getContentForMode, loadSnippet, handleCopyCode, handleDownload.
O original usava as bibliotecas react, wouter, lucide-react, @tanstack/react-query, @shared/schema: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/code/run. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 209 — `js/98-previdenciario.js` (era `fonte-replit/src/pages/previdenciario.tsx`, 770 linhas)

```text
Crie js/98-previdenciario.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: naturezaLabel, naturezaBadge, parseValorBR, fmtBR, extrairTextoPdf, extrairTextoOrdenado, parsearDtcCtc, UploadZone, SectionCard, InfoRow, PrevidenciarioPage, processarCnisOuCarta, processarDtcCtc, set, exportarCsv, exportarJson.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 210 — `js/98-robo-djen.js` (era `fonte-replit/src/pages/robo-djen.tsx`, 1056 linhas)

```text
Crie js/98-robo-djen.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: RoboDjenPage, gerarToken, copiarToken, buscarOAB, buscarProcesso.
O original usava as bibliotecas react, @tanstack/react-query, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/djen/config, /api/djen/gerar-token, /api/pesquisa/oab?${params}, /api/pesquisa/processo?${params}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 211 — `js/98-token-generator.js` (era `fonte-replit/src/pages/token-generator.tsx`, 450 linhas)

```text
Crie js/98-token-generator.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: TokenGenerator, formatCpf, generateToken, copyToClipboard.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/jwt/status, /api/jwt/generate. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 212 — `js/98-tramitacao.js` (era `fonte-replit/src/pages/tramitacao.tsx`, 828 linhas)

```text
Crie js/98-tramitacao.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: fmt, fmtPhone, TramitacaoPage, handleTestConnection.
O original usava as bibliotecas react, @tanstack/react-query, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/tramitacao/test, /api/tramitacao/clientes?page=${clientePage}&per_page=20, /api/tramitacao/clientes/${selectedCliente.id}, /api/tramitacao/usuarios. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 213 — `js/98-inicio.js` (era `index.html`, 81 linhas)

```text
Crie js/98-inicio.js. Ele faz: assistente-juridico-02-12-B (2) — assistente-juridico-02-12-B (2).
No app original ele tinha estas funções/partes: rec, esc, card, show.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 214 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-init.js, js/15-db.js, js/20-schema.js, js/25-schema.js, js/30-tabelas-sql.js, js/35-commonjs-dynamic-modules-tdtrd.js, js/40-auditoria-embutida.js, js/45-vendor-b26ydgyl.js, js/50-index-bgwec8km.js, js/55-mammoth-browser-ckl07mbh.js, js/60-pdf-gh-brlfn.js, js/65-regras-fieis.js, js/70-ui-oie3zhb5.js, js/75-tiptap-c0-as83z.js, js/80-api.js, js/85-local-config.js, js/90-storage.js, js/91-djen.js, js/92-routes.js, js/93-static.js, js/94-client.js, js/95-audio-playback-worklet.js, js/96-audio-utils.js, js/97-audio.js, js/98-useaudioplayback.js, js/98-usevoicerecorder.js, js/98-usevoicestream.js, js/98-use-mobile.js, js/98-use-toast.js, js/98-queryclient.js, js/98-utils.js, js/98-app.js, js/98-drizzle-config.js, js/98-postcss-config.js, js/98-auditoria-embutida.js, js/98-build.js, js/98-chat.js, js/98-use-mobile.js, js/98-use-toast.js, js/98-offline-api.js, js/98-queryclient.js, js/98-regras-fieis.js, js/98-utils.js, js/98-app.js, js/98-vite-env-d.js, js/98-tailwind-config.js, js/98-vite-config.js, js/98-montar.js, js/98-servir.js, js/98-parte.js, js/98-vite.js, js/98-server.js, js/98-client.js, js/98-audio.js, js/98-storage.js, js/98-routes.js, js/98-batch.js, js/98-utils.js, js/98-chat.js, js/98-routes.js, js/98-client.js, js/98-image.js, js/98-routes.js, js/98-index-c4zu3f5w.js, js/98-404.js, js/98-auditoria.js, js/98-app.js, js/98-client.js, js/98-auditoria.js, js/98-comparador.js, js/98-pwa-install.js, js/98-theme-provider.js, js/98-theme-toggle.js, js/98-tiptap-editor.js, js/98-accordion.js, js/98-alert-dialog.js, js/98-alert.js, js/98-aspect-ratio.js, js/98-avatar.js, js/98-badge.js, js/98-breadcrumb.js, js/98-button.js, js/98-calendar.js, js/98-card.js, js/98-carousel.js, js/98-chart.js, js/98-checkbox.js, js/98-collapsible.js, js/98-command.js, js/98-context-menu.js, js/98-dialog.js, js/98-drawer.js, js/98-dropdown-menu.js, js/98-form.js, js/98-hover-card.js, js/98-input-otp.js, js/98-input.js, js/98-label.js, js/98-menubar.js, js/98-navigation-menu.js, js/98-pagination.js, js/98-popover.js, js/98-progress.js, js/98-radio-group.js, js/98-resizable.js, js/98-scroll-area.js, js/98-select.js, js/98-separator.js, js/98-sheet.js, js/98-sidebar.js, js/98-skeleton.js, js/98-slider.js, js/98-switch.js, js/98-table.js, js/98-tabs.js, js/98-textarea.js, js/98-toast.js, js/98-toaster.js, js/98-toggle-group.js, js/98-toggle.js, js/98-tooltip.js, js/98-auditoria-financeira.js, js/98-code-assistant.js, js/98-comparador-juridico.js, js/98-comunicacoes-cnj.js, js/98-configuracoes.js, js/98-consulta-corporativo.js, js/98-consulta-pdpj.js, js/98-consulta-processual.js, js/98-filtrador.js, js/98-jurisprudencia.js, js/98-legal-assistant.js, js/98-login.js, js/98-not-found.js, js/98-painel-processos.js, js/98-playground.js, js/98-previdenciario.js, js/98-robo-djen.js, js/98-token-generator.js, js/98-tramitacao.js, js/98-fonte-replit.js, js/98-auditoria.js, js/98-pwa-install.js, js/98-theme-provider.js, js/98-theme-toggle.js, js/98-tiptap-editor.js, js/98-accordion.js, js/98-alert-dialog.js, js/98-alert.js, js/98-aspect-ratio.js, js/98-avatar.js, js/98-badge.js, js/98-breadcrumb.js, js/98-button.js, js/98-calendar.js, js/98-card.js, js/98-carousel.js, js/98-chart.js, js/98-checkbox.js, js/98-collapsible.js, js/98-command.js, js/98-context-menu.js, js/98-dialog.js, js/98-drawer.js, js/98-dropdown-menu.js, js/98-form.js, js/98-hover-card.js, js/98-input-otp.js, js/98-input.js, js/98-label.js, js/98-menubar.js, js/98-navigation-menu.js, js/98-pagination.js, js/98-popover.js, js/98-progress.js, js/98-radio-group.js, js/98-resizable.js, js/98-scroll-area.js, js/98-select.js, js/98-separator.js, js/98-sheet.js, js/98-sidebar.js, js/98-skeleton.js, js/98-slider.js, js/98-switch.js, js/98-table.js, js/98-tabs.js, js/98-textarea.js, js/98-toast.js, js/98-toaster.js, js/98-toggle-group.js, js/98-toggle.js, js/98-tooltip.js, js/98-auditoria-financeira.js, js/98-code-assistant.js, js/98-comparador-juridico.js, js/98-comunicacoes-cnj.js, js/98-configuracoes.js, js/98-consulta-corporativo.js, js/98-consulta-pdpj.js, js/98-consulta-processual.js, js/98-filtrador.js, js/98-jurisprudencia.js, js/98-legal-assistant.js, js/98-login.js, js/98-not-found.js, js/98-painel-processos.js, js/98-playground.js, js/98-previdenciario.js, js/98-robo-djen.js, js/98-token-generator.js, js/98-tramitacao.js, js/98-inicio.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
