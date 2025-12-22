// ==============================
// Site Dra. Laís — script.js
// ==============================

/** Helpers **/
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------
  // Menu mobile
  // ------------------------------
  const btn = $("[data-nav-toggle]");
  const nav = $("[data-nav]");

  btn?.addEventListener("click", () => {
    nav?.classList.toggle("is-open");
    btn.setAttribute(
      "aria-label",
      nav?.classList.contains("is-open") ? "Fechar menu" : "Abrir menu"
    );
  });

  // Fecha menu ao clicar em link
  $$("a", nav || document.createElement("div")).forEach((a) => {
    a.addEventListener("click", () => nav?.classList.remove("is-open"));
  });

  // ------------------------------
  // Ano no rodapé
  // ------------------------------
  const yearEl = $("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ------------------------------
  // Lightbox (galeria)
  // ------------------------------
  const lightbox = $("[data-lightbox]");
  const lightboxImg = $("[data-lightbox-img]") || $("img", lightbox || undefined);
  const closeBtn = $("[data-lightbox-close]");

  function openLightbox(src) {
    if (!lightbox || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  $$("[data-gallery] [data-img]").forEach((item) => {
    item.addEventListener("click", () => openLightbox(item.getAttribute("data-img")));
  });

  closeBtn?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // ------------------------------
  // Modal Agendar (Online / Presencial)
  // ------------------------------
  const agendar = $("[data-agendar]");
  const agendarClose = $("[data-agendar-close]");

  function showStep(step) {
    if (!agendar) return;
    $$(".modal__step", agendar).forEach((el) => {
      el.hidden = el.getAttribute("data-step") !== step;
    });
  }

  function openAgendar(mode) {
    if (!agendar) return;
    agendar.hidden = false;
    document.body.style.overflow = "hidden";

    if (mode === "presencial") showStep("presencial");
    else if (mode === "online") showStep("online");
    else showStep("root");
  }

  function closeAgendar() {
    if (!agendar) return;
    agendar.hidden = true;
    document.body.style.overflow = "";
  }

  // Abre modal ao clicar em qualquer elemento com data-open-agendar
  $$("[data-open-agendar]").forEach((el) => {
    el.addEventListener("click", (e) => {
      // Evita pular para #contato quando for <a href="#contato">
      e.preventDefault();
      const mode = el.getAttribute("data-mode");
      openAgendar(mode);
    });
  });

  // Navegação interna do modal
  $$("[data-step-to]").forEach((el) => {
    el.addEventListener("click", () => showStep(el.getAttribute("data-step-to")));
  });

  $$("[data-step-back]").forEach((el) => {
    el.addEventListener("click", () => showStep("root"));
  });

  agendarClose?.addEventListener("click", closeAgendar);

  agendar?.addEventListener("click", (e) => {
    if (e.target === agendar) closeAgendar();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAgendar();
  });
});
