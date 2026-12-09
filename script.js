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
