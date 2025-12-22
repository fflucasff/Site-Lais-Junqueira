/*
  Site Dra. Laís Junqueira (static)
  - CTAs com WhatsApp + seleção Online/Presencial + cidade
  - Lightbox da galeria
  - Navegação mobile
*/

// ------------------------------
// Config
// ------------------------------
const WHATS_NUMBER = '5535997090192'; // +55 35 99709-0192
const WHATS_BASE = `https://wa.me/${WHATS_NUMBER}`;

// ------------------------------
// Helpers
// ------------------------------
function openWhats(message) {
  const url = `${WHATS_BASE}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function buildMessage(intent, mode, city) {
  const isPele = intent === 'pele';
  let msg = isPele
    ? 'Olá! Tenho interesse no Protocolo Pele Lapidada.'
    : 'Olá! Gostaria de agendar uma consulta com a Dra. Laís Junqueira.';

  if (mode === 'online') {
    msg += ' Atendimento ONLINE.';
  } else {
    msg += ` Atendimento PRESENCIAL em ${city}.`;
  }

  msg += ' Pode me orientar sobre os próximos passos?';
  return msg;
}

// ------------------------------
// Menu mobile
// ------------------------------
const btn = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');

btn?.addEventListener('click', () => {
  nav?.classList.toggle('is-open');
  btn.classList.toggle('is-open');
});

// ------------------------------
// Ano no footer
// ------------------------------
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// ------------------------------
// Modal (Whats selection)
// ------------------------------
const modal = document.querySelector('#agendarModal');
const modalTitle = document.querySelector('#modalTitle');
const stepRoot = document.querySelector('[data-modal-step="root"]');
const stepCities = document.querySelector('[data-modal-step="cities"]');
const backBtn = document.querySelector('[data-modal-back]');
const modalCloseBtns = document.querySelectorAll('[data-modal-close]');

let currentIntent = 'agendar';

function showStep(step) {
  if (!stepRoot || !stepCities) return;
  stepRoot.hidden = step !== 'root';
  stepCities.hidden = step !== 'cities';
}

function openModal(intent, startStep = 'root') {
  currentIntent = intent;
  if (!modal) return;

  const title = intent === 'pele'
    ? 'Protocolo Pele Lapidada'
    : 'Agendar consulta';

  if (modalTitle) modalTitle.textContent = title;

  showStep(startStep);

  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeModal() {
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('[data-open-intent]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const intent = btn.getAttribute('data-open-intent') || 'agendar';
    const def = btn.getAttribute('data-default-mode');

    // Botões que já definem o modo: vai direto ao ponto
    if (def === 'online') {
      openWhats(buildMessage(intent, 'online'));
      return;
    }
    if (def === 'presencial') {
      openModal(intent, 'cities');
      return;
    }

    // padrão: escolher online/presencial
    openModal(intent, 'root');
  });
});

modalCloseBtns?.forEach((btn) => btn.addEventListener('click', closeModal));

modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

modal?.querySelectorAll('[data-modal-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.getAttribute('data-modal-mode');
    if (mode === 'online') {
      closeModal();
      openWhats(buildMessage(currentIntent, 'online'));
      return;
    }
    if (mode === 'presencial') {
      showStep('cities');
    }
  });
});

backBtn?.addEventListener('click', () => showStep('root'));

modal?.querySelectorAll('[data-city]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const city = btn.getAttribute('data-city');
    if (!city) return;
    closeModal();
    openWhats(buildMessage(currentIntent, 'presencial', city));
  });
});

// ------------------------------
// Lightbox (galeria)
// ------------------------------
const lightbox = document.querySelector('#lightbox');
const lightboxImg = document.querySelector('#lightboxImg');
const lightboxClose = document.querySelector('[data-lightbox-close]');

function openLightbox(src, alt = '') {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.hidden = false;
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeLightbox() {
  if (!lightbox || !lightboxImg) return;
  lightbox.hidden = true;
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
  lightboxImg.alt = '';
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('[data-lightbox]').forEach((el) => {
  el.addEventListener('click', () => {
    const img = el.querySelector('img');
    if (!img) return;
    openLightbox(img.src, img.alt || 'Imagem ampliada');
  });
});

lightboxClose?.addEventListener('click', closeLightbox);

lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
