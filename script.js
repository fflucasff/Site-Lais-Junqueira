/* ============================================================
   Dra. Laís Junqueira, script.js

   ┌──────────────────────────────────────────────────────────┐
   │ CONFIGURAÇÃO: todos os dados editáveis ficam aqui.       │
   └──────────────────────────────────────────────────────────┘
============================================================ */

const CONFIG = {
  // Identificação profissional. Verificada no portal do CRM-MG:
  // Laís Silveira Junqueira, CRM 97910/MG, situação regular,
  // "Médico sem especialidade registrada" (sem RQE).
  // Por isso o site usa "Médica", nunca "dermatologista" ou equivalente.
  nome: "Dra. Laís Junqueira",
  titulo: "Médica",
  crm: "CRM-MG 97910",

  cidade: "Conceição do Rio Verde, MG",

  // WhatsApp confirmado em linktr.ee/laisjunqueira (DDI + DDD + número)
  whatsapp: "5535997090192",

  // Mensagem neutra: não pede sintomas nem dados de saúde.
  // O index.html traz este mesmo link escrito nos botões, como reserva para quem
  // navega sem JavaScript. Ao mudar o número ou a mensagem aqui, atualize também
  // os href dos elementos com data-wa no HTML.
  mensagem: "Olá! Vim pelo site e gostaria de informações sobre agendamento de consulta.",

  instagram: "https://www.instagram.com/dra.laisjunqueira/",
};

/* GA4/GTM permanecem desativados. Não preencher sem integrar consentimento.
   Clarity é gerenciado separadamente no fim deste arquivo. */
const ANALYTICS = {
  GA4_ID: "",
  GTM_ID: "",
};

/* ============================================================
   Comportamento
============================================================ */
(() => {
  "use strict";

  const doc = document;
  const root = doc.documentElement;
  root.classList.add("js");

  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = doc) => r.querySelector(s);
  const $$ = (s, r = doc) => [...r.querySelectorAll(s)];

  // Lê uma medida do elemento para obrigar o navegador a recalcular o estilo.
  // Sem isso, escrever duas alturas seguidas vira uma mudança só e a transição
  // não chega a começar, então transitionend nunca dispara.
  const forcaRecalculo = (el) => el.offsetHeight;

  /* ---------- Analytics (estrutura; inativa sem ID) ---------- */
  const track = (evento, dados = {}) => {
    if (window.dataLayer) window.dataLayer.push({ event: evento, ...dados });
  };

  (function initAnalytics() {
    if (ANALYTICS.GTM_ID) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const s = doc.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${ANALYTICS.GTM_ID}`;
      doc.head.appendChild(s);
    } else if (ANALYTICS.GA4_ID) {
      const s = doc.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS.GA4_ID}`;
      doc.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", ANALYTICS.GA4_ID);
    }
  })();

  /* ---------- Links de WhatsApp e ano ---------- */
  function aplicarConfig() {
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagem)}`;
    $$("[data-wa]").forEach((a) => {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.addEventListener("click", () =>
        track("whatsapp_click", { origem: a.dataset.ev || "indefinido" })
      );
    });

    $$('[data-ev="instagram"]').forEach((a) =>
      a.addEventListener("click", () => track("instagram_click"))
    );

    $$("[data-ev^='post-']").forEach((a) =>
      a.addEventListener("click", () => track("conteudo_click", { post: a.dataset.ev }))
    );

    const ano = $("[data-ano]");
    if (ano) ano.textContent = String(new Date().getFullYear());
  }

  /* ---------- Header ---------- */
  function initHeader() {
    const top = $("[data-top]");
    if (!top) return;
    const atualiza = () => top.classList.toggle("fixa", scrollY > 20);
    atualiza();
    addEventListener("scroll", atualiza, { passive: true });
  }

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    const btn = $("[data-burger]");
    const menu = $("[data-menu]");
    if (!btn || !menu) return;

    const aberto = () => btn.getAttribute("aria-expanded") === "true";
    const abrir = () => {
      btn.setAttribute("aria-expanded", "true");
      btn.setAttribute("aria-label", "Fechar menu");
      menu.classList.add("aberto");
      doc.body.classList.add("lock");
    };
    const fechar = (foco = false) => {
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Abrir menu");
      menu.classList.remove("aberto");
      doc.body.classList.remove("lock");
      if (foco) btn.focus();
    };

    btn.addEventListener("click", () => (aberto() ? fechar() : abrir()));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => aberto() && fechar()));
    doc.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && aberto()) fechar(true);
    });
    // Mantém o foco dentro do menu enquanto ele está aberto
    doc.addEventListener("keydown", (e) => {
      if (e.key !== "Tab" || !aberto()) return;
      const f = [btn, ...$$("a", menu)];
      const i = f.indexOf(doc.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    });
  }

  /* ---------- Seção ativa no menu ---------- */
  function initSpy() {
    const links = $$("[data-link]");
    if (!links.length || !("IntersectionObserver" in window)) return;
    const mapa = new Map();
    links.forEach((l) => {
      const alvo = $(l.getAttribute("href"));
      if (alvo) mapa.set(alvo, l);
    });
    const obs = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.remove("on"));
        mapa.get(e.target)?.classList.add("on");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    mapa.forEach((_, sec) => obs.observe(sec));
  }

  /* ---------- Revelações discretas ---------- */
  function initReveal() {
    const alvos = $$(
      ".sec__head, .hero__copy, .hero__fig, .tese__txt, .sobre__fig, .sobre__copy, " +
      ".card, .ppl__copy, .ppl__fig, .agenda__copy, .agenda__fig, .post, " +
      ".acc__item, .fim__copy, .fim__fig"
    );
    if (!alvos.length) return;

    if (reduz || !("IntersectionObserver" in window)) return; // nada a esconder

    alvos.forEach((el) => el.setAttribute("data-rv", ""));

    const obs = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("vis");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

    alvos.forEach((el) => obs.observe(el));

    // Rede de segurança: se o observer não disparar, mostra tudo.
    setTimeout(() => {
      if (!doc.querySelector("[data-rv].vis")) alvos.forEach((el) => el.classList.add("vis"));
    }, 1600);
  }

  /* ---------- Acordeão (um aberto por vez) ---------- */
  function initAcc() {
    const btns = $$(".acc__item button");
    if (!btns.length) return;

    // 320ms da transição em styles.css, com folga.
    const FIM_TRANSICAO = 420;

    const fechar = (b) => {
      const p = doc.getElementById(b.getAttribute("aria-controls"));
      b.setAttribute("aria-expanded", "false");
      if (!p) return;
      if (reduz) { p.hidden = true; return; }
      // Só esconde se o item ainda estiver fechado: um reabrir rápido
      // chega antes desta transição terminar.
      const esconder = () => {
        if (b.getAttribute("aria-expanded") !== "false") return;
        p.hidden = true;
        p.style.height = "";
      };
      p.style.height = `${p.scrollHeight}px`;
      forcaRecalculo(p);
      p.style.height = "0px";
      p.addEventListener("transitionend", function fim() {
        p.removeEventListener("transitionend", fim);
        esconder();
      });
      // Rede de segurança para o caso de a transição não rodar.
      setTimeout(esconder, FIM_TRANSICAO);
    };

    const abrir = (b) => {
      const p = doc.getElementById(b.getAttribute("aria-controls"));
      b.setAttribute("aria-expanded", "true");
      if (!p) return;
      p.hidden = false;
      if (reduz) return;
      // Devolve a altura para auto, senão o painel fica preso no valor em px
      // e corta o texto se ele refluir (giro de tela, zoom, troca de fonte).
      const soltar = () => {
        if (b.getAttribute("aria-expanded") === "true") p.style.height = "";
      };
      p.style.height = "0px";
      forcaRecalculo(p);
      p.style.height = `${p.scrollHeight}px`;
      p.addEventListener("transitionend", function fim() {
        p.removeEventListener("transitionend", fim);
        soltar();
      });
      setTimeout(soltar, FIM_TRANSICAO);
    };

    btns.forEach((b) =>
      b.addEventListener("click", () => {
        const estava = b.getAttribute("aria-expanded") === "true";
        btns.forEach((o) => o !== b && o.getAttribute("aria-expanded") === "true" && fechar(o));
        estava ? fechar(b) : abrir(b);
      })
    );
  }

  /* ---------- CTA fixo: aparece depois do hero, some no fechamento ---------- */
  function initFlutua() {
    const cta = $("[data-flutua]");
    const fim = $("#contato");
    const rodape = $(".rodape");
    if (!cta) return;

    let cobrindo = false;
    if ("IntersectionObserver" in window) {
      const vistos = new Map();
      const obs = new IntersectionObserver((ents) => {
        ents.forEach((e) => vistos.set(e.target, e.isIntersecting));
        cobrindo = [...vistos.values()].some(Boolean);
        avaliar();
      }, { threshold: 0.02 });
      [fim, rodape].filter(Boolean).forEach((el) => obs.observe(el));
    }

    function avaliar() {
      cta.classList.toggle("ver", scrollY > 420 && !cobrindo);
    }
    addEventListener("scroll", avaliar, { passive: true });
    avaliar();
  }

  /* ---------- Início ---------- */
  const iniciar = () => {
    aplicarConfig();
    initHeader();
    initMenu();
    initSpy();
    initReveal();
    initAcc();
    initFlutua();
  };

  doc.readyState === "loading"
    ? doc.addEventListener("DOMContentLoaded", iniciar)
    : iniciar();
})();

/* Clarity: somente na home de produção, após escolha explícita.
   Sem Identify, tags clínicas, eventos personalizados ou compartilhamento publicitário.
   Não reutilizar este módulo em formulários, prontuários ou páginas de pacientes. */
(() => {
  "use strict";
  const KEY = "lj-analytics-consent-v1";
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  const hostOK = ["dralaisjunqueira.com.br", "www.dralaisjunqueira.com.br"].includes(location.hostname);
  const home = ["/", "/index.html"].includes(location.pathname);
  let loaded = false;
  let choice = null;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && ["granted", "denied"].includes(saved.value) &&
        Date.now() >= saved.at && Date.now() - saved.at < MAX_AGE) choice = saved.value;
  } catch (_) { /* Armazenamento indisponível: perguntar sem rastrear. */ }

  function loadClarity() {
    // URLs com parâmetros não são gravadas: podem conter dados pessoais.
    if (loaded || choice !== "granted" || !hostOK || !home ||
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
    const footer = document.querySelector(".rodape");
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
    panel.innerHTML = '<p>Com sua autorização, usamos Microsoft Clarity para analisar cliques, rolagem e reproduções de navegação e melhorar o site. Recusar não impede o agendamento. <a href="./privacidade.html">Política de privacidade</a>.</p><div class="lj-consent__actions"><button type="button" data-choice="granted">Aceitar análise</button><button type="button" data-choice="denied">Recusar análise</button><button type="button" data-close>Fechar</button></div>';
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
    if (choice === null) show(false);
    loadClarity();
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
