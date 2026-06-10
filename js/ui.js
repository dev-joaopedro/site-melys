/* =====================================================
   ui.js — Interações compartilhadas por todas as páginas
   Header sticky, mobile menu, scroll reveal, toast, newsletter
===================================================== */

/* ── Toast ── */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('out');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, 3000);
}

/* ── Header sticky ── */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  const bar    = document.querySelector('.announcement-bar');
  if (!header) return;

  function onScroll() {
    const barH = bar ? bar.offsetHeight : 0;
    header.classList.toggle('scrolled', window.scrollY > barH + 10);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Mobile menu ── */
function openMobileMenu() {
  document.getElementById('mobile-menu')?.classList.add('open');
  document.getElementById('hamburger-btn')?.classList.add('active');
  document.getElementById('hamburger-btn')?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  document.getElementById('mobile-menu')?.classList.remove('open');
  document.getElementById('hamburger-btn')?.classList.remove('active');
  document.getElementById('hamburger-btn')?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function initMobileMenu() {
  document.getElementById('hamburger-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-menu')?.classList.contains('open')
      ? closeMobileMenu() : openMobileMenu();
  });
  document.getElementById('mobile-menu-close')?.addEventListener('click', closeMobileMenu);
}

/* ── Escape key ── */
function initEscapeKey() {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeMobileMenu(); }
  });
}

/* ── Scroll reveal ── */
function observeReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ── Newsletter ── */
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email')?.value;
    if (!email || !email.includes('@')) {
      showToast('Por favor, insira um e-mail válido.');
      return;
    }
    const wrap = document.getElementById('newsletter-form-wrap');
    const confirm = document.getElementById('newsletter-confirm');
    if (wrap) wrap.style.display = 'none';
    if (confirm) confirm.classList.add('show');
    showToast('Inscrição realizada com sucesso! 🕯️');
  });
}

/* ── Product card SVG ── */
function candleSVG() {
  return `
    <svg class="product-svg-icon" width="60" height="80" viewBox="0 0 60 80"
      fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="16" y="30" width="28" height="40" rx="4" fill="#2C2117" opacity="0.15"/>
      <ellipse cx="30" cy="30" rx="14" ry="5" fill="#2C2117" opacity="0.1"/>
      <path d="M30 28C30 28 26 22 28 16C29 13 32 12 32 12C32 12 28 17 32 21
        C34 23 35 20 35 20C35 20 38 24 34 28C32.5 29.5 30 28 30 28Z"
        fill="#C8956C" opacity="0.6"/>
      <line x1="30" y1="28" x2="30" y2="30" stroke="#2C2117" stroke-width="1" opacity="0.2"/>
    </svg>
  `;
}

/* ── Build product card HTML ── */
function buildProductCard(p, delayClass) {
  const discountPct = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : null;

  return `
    <article class="product-card reveal ${delayClass}"
      data-product-id="${p.id}" aria-label="${p.name}">
      <div class="product-img-wrap">
        <div class="product-img-placeholder"
          style="background:${p.gradient};" aria-label="Vela ${p.name}">
          ${candleSVG()}
        </div>
        <div class="product-badges">
          ${discountPct ? `<span class="badge-discount">${discountPct}% OFF</span>` : ''}
          ${p.freeShip  ? `<span class="badge-freeship">Frete Grátis</span>` : ''}
          ${p.isNew     ? `<span class="badge-new">Novo</span>` : ''}
        </div>
      </div>
      <div class="product-info">
        <p class="product-collection-tag">${COLLECTIONS_META[p.collection]?.name || ''}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price-wrap">
          <span class="price-current">R$${p.price.toFixed(2).replace('.', ',')}</span>
          ${p.originalPrice
            ? `<span class="price-original">R$${p.originalPrice.toFixed(2).replace('.', ',')}</span>`
            : ''}
        </div>
        <button class="btn-add-cart" onclick="addToCart(${p.id})"
          aria-label="Adicionar ${p.name} ao carrinho">COMPRAR</button>
      </div>
    </article>
  `;
}

/* ── Master init (called on every page after DOM ready) ── */
function initUI() {
  initStickyHeader();
  initMobileMenu();
  initEscapeKey();
  initCart();
  initNewsletter();
  observeReveal();
}
