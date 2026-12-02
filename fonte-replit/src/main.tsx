import { createRoot } from "react-dom/client";
import { installOfflineApi } from "./lib/offline-api";
// @ts-ignore — 02/12: as regras do servidor (prompts fiéis) funcionando sem servidor
import { instalarRegrasFieis } from "./lib/regras-fieis.js";
import App from "./App";
import "./index.css";

// O modo offline é destinado apenas ao APK/uso sem servidor. Em uma
// publicação web o backend precisa receber as chamadas de IA, TTS, Word e DB.
if (import.meta.env.VITE_OFFLINE_MODE === "true") {
  installOfflineApi();
  instalarRegrasFieis();
}

// O app pode ser servido em /juridico/ no preview. As páginas usam URLs
// relativas à raiz (/api); encaminhamos essas chamadas para o mesmo servidor
// sem hardcode de domínio ou localhost.
const apiBase = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
if (apiBase) {
  const originalFetch = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    if (typeof input === "string" && (input === "/api" || input.startsWith("/api/"))) {
      input = `${apiBase}${input}`;
    }
    return originalFetch(input, init);
  };
}

createRoot(document.getElementById("root")!).render(<App />);
