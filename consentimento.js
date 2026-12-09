/* ============================================================
   Consentimento e Microsoft Clarity
   Arquivo único, usado por index.html, privacidade.html e links/index.html.
   Existe um só projeto Clarity e um só registro de escolha, guardado em
   localStorage, que vale para todo o domínio.

   Sem Identify, tags clínicas, eventos personalizados ou compartilhamento
   publicitário. Não reutilizar este módulo em formulários, prontuários ou
   páginas de pacientes.
============================================================ */
(() => {
  "use strict";
  const KEY = "lj-analytics-consent-v1";
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  const hostOK = ["dralaisjunqueira.com.br", "www.dralaisjunqueira.com.br"].includes(location.hostname);
  // Páginas onde o Clarity pode rodar, sempre com consentimento.
  const PAGINAS = ["/", "/index.html", "/links/", "/links/index.html"];
  // Onde o aviso aparece sozinho, para quem ainda não escolheu. Mantém o que já
  // valia na home e na política. Fora dessa lista fica só /links/, que é página
  // de passagem, vinda da bio do Instagram: um painel cobrindo os botões
  // atrapalharia a única coisa que ela faz. Lá a escolha já registrada é
  // respeitada e pode ser feita ou mudada pelo botão do rodapé.
  const PERGUNTA = ["/", "/index.html", "/privacidade.html"];
  const paginaOK = PAGINAS.includes(location.pathname);
  const perguntaAqui = PERGUNTA.includes(location.pathname);
  let loaded = false;
  let choice = null;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && ["granted", "denied"].includes(saved.value) &&
        Date.now() >= saved.at && Date.now() - saved.at < MAX_AGE) choice = saved.value;
  } catch (_) { /* Armazenamento indisponível: perguntar sem rastrear. */ }

  function loadClarity() {
    // URLs com parâmetros não são gravadas: podem conter dados pessoais.
    if (loaded || choice !== "granted" || !hostOK || !paginaOK ||
        location.protocol !== "https:" || location.search) return;
    loaded = true;
    window.clarity = window.clarity || function () {
      (window.clarity.q = window.clarity.q || []).push(arguments);
    };
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.clarity.ms/tag/zpnz77jxky";
    document.head.appendChild(script);
  }

  function clearCookies() {
    for (const name of ["_clck", "_clsk"]) {
      for (const domain of ["", location.hostname, ".dralaisjunqueira.com.br"]) {
        document.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax" +
          (domain ? "; domain=" + domain : "");
      }
    }
  }

  function init() {
    const footer = document.querySelector("[data-consent-rodape], .rodape");
    if (!footer) return;
    const style = document.createElement("style");
    style.textContent = `
      .lj-consent{position:fixed;inset:auto 12px max(12px,env(safe-area-inset-bottom));z-index:10000;
        max-width:680px;margin-inline:auto;padding:20px;background:#F3EEEB;color:#2C2520;
        border:1px solid #C6B2AB;border-radius:12px;box-shadow:0 4px 28px #0002;
        max-height:80dvh;overflow:auto;font:14px/1.6 "Montserrat",-apple-system,"Segoe UI",system-ui,sans-serif}
      .lj-consent[hidden]{display:none}
      .lj-consent p{margin:0 0 12px}.lj-consent a{text-decoration:underline;color:inherit}
      .lj-consent__actions{display:flex;gap:10px;flex-wrap:wrap}
      .lj-consent button{min-height:44px;padding:10px 16px;border:1px solid #624C35;
        border-radius:6px;background:#fff;color:#2C2520;cursor:pointer;font:inherit}
      /* Controle secundario: discreto, mas com area de toque de 44px. */
      .lj-preferences{min-height:44px;padding:10px 14px;border:0;background:none;
        color:inherit;cursor:pointer;font:inherit;font-size:12px;letter-spacing:.04em;
        opacity:.72;text-decoration:underline;text-underline-offset:3px}
      .lj-preferences:hover{opacity:1}
      .lj-consent button:focus-visible,.lj-preferences:focus-visible{outline:3px solid #624C35;outline-offset:3px}
      .lj-preferences{display:block;margin:20px auto}
      body.lj-consent-open [data-flutua]{visibility:hidden}
      @media(max-width:420px){.lj-consent__actions button{flex:1 1 100%}}
    `;
    document.head.appendChild(style);
    const panel = document.createElement("section");
    panel.className = "lj-consent";
    panel.setAttribute("aria-label", "Preferências de análise de navegação");
    panel.setAttribute("data-clarity-mask", "true");
    panel.hidden = true;
    panel.innerHTML = '<p>Com sua autorização, usamos Microsoft Clarity para analisar cliques, rolagem e reproduções de navegação e melhorar o site. Recusar não impede o agendamento. <a href="/privacidade.html">Política de privacidade</a>.</p><div class="lj-consent__actions"><button type="button" data-choice="granted">Aceitar análise</button><button type="button" data-choice="denied">Recusar análise</button><button type="button" data-close>Fechar</button></div>';
    document.body.appendChild(panel);
    const preferences = document.createElement("button");
    preferences.type = "button";
    preferences.className = "lj-preferences";
    preferences.textContent = "Preferências de privacidade";
    footer.appendChild(preferences);
    function show(focus) {
      panel.hidden = false;
      document.body.classList.add("lj-consent-open");
      if (focus) panel.querySelector("button").focus();
    }
    function hide() {
      panel.hidden = true;
      document.body.classList.remove("lj-consent-open");
    }
    preferences.addEventListener("click", () => show(true));
    panel.querySelector("[data-close]").addEventListener("click", () => { hide(); preferences.focus(); });
    panel.addEventListener("keydown", e => {
      if (e.key === "Escape") { hide(); preferences.focus(); }
    });
    panel.querySelectorAll("[data-choice]").forEach(button => {
      button.addEventListener("click", () => {
        choice = button.dataset.choice;
        try { localStorage.setItem(KEY, JSON.stringify({ value: choice, at: Date.now() })); } catch (_) {}
        hide();
        preferences.focus();
        if (choice === "granted") loadClarity();
        else {
          if (loaded && window.clarity) {
            window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
            window.clarity("stop");
          }
          clearCookies();
          // Retira também o runtime da página. Se a preferência não puder ser salva,
          // a próxima carga volta ao estado sem consentimento.
          if (loaded) location.reload();
        }
      });
    });
    window.addEventListener("storage", e => {
      if (e.key === KEY || e.key === null) location.reload();
    });
    if (choice === null && perguntaAqui) show(false);
    loadClarity();
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
