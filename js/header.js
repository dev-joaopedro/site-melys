/* =====================================================
   header.js — Injeta o header HTML em todas as páginas
   Uso: chamado após definir window.ROOT_PATH
===================================================== */

function renderHeader(activePage) {
  const root = window.ROOT_PATH || './';

  const collectionsLinks = Object.values(COLLECTIONS_META).map(c => `
    <a class="mega-link" href="${root}pages/${c.slug}.html" role="menuitem">
      ${c.name}<small>${c.tagline}</small>
    </a>
  `).join('');

  const html = `
    <!-- ANNOUNCEMENT BAR -->
    <div class="announcement-bar" role="banner" aria-label="Promoções e informações da loja">
      <div class="announcement-track" aria-hidden="true">
        <span>
          FRETE GRÁTIS acima de R$300 <span class="announcement-sep">·</span>
          Cupom WELCOME na primeira compra <span class="announcement-sep">·</span>
          Velas 100% artesanais feitas à mão <span class="announcement-sep">·</span>
          FRETE GRÁTIS acima de R$300 <span class="announcement-sep">·</span>
          Cupom WELCOME na primeira compra <span class="announcement-sep">·</span>
          Velas 100% artesanais feitas à mão <span class="announcement-sep">·</span>
        </span>
        <span aria-hidden="true">
          FRETE GRÁTIS acima de R$300 <span class="announcement-sep">·</span>
          Cupom WELCOME na primeira compra <span class="announcement-sep">·</span>
          Velas 100% artesanais feitas à mão <span class="announcement-sep">·</span>
          FRETE GRÁTIS acima de R$300 <span class="announcement-sep">·</span>
          Cupom WELCOME na primeira compra <span class="announcement-sep">·</span>
          Velas 100% artesanais feitas à mão <span class="announcement-sep">·</span>
        </span>
      </div>
    </div>

    <!-- HEADER -->
    <header class="site-header" id="site-header" role="banner">
      <div class="container">
        <div class="header-top">

          <!-- Hamburger (mobile) -->
          <button class="hamburger-btn icon-btn" id="hamburger-btn"
            aria-label="Abrir menu" aria-expanded="false" aria-controls="mobile-menu">
            <span></span><span></span><span></span>
          </button>

          <!-- Logo -->
          <div class="header-logo">
            <a href="${root}index.html" aria-label="Melys Candle — página inicial">
              <span class="brand-name">Melys Candle</span>
              <span class="brand-tagline">velas aromáticas artesanais</span>
            </a>
          </div>

          <!-- Icons -->
          <div class="header-icons">
            <button class="icon-btn" aria-label="Buscar produtos">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            <button class="icon-btn" aria-label="Minha conta">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </button>
            <button class="icon-btn cart-icon-btn" id="cart-btn"
              aria-label="Abrir carrinho de compras" aria-expanded="false" aria-controls="cart-drawer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <span class="cart-badge" id="cart-badge" aria-live="polite">0</span>
            </button>
          </div>
        </div>

        <!-- Nav -->
        <nav class="header-nav" aria-label="Navegação principal">
          <ul class="nav-list" role="list">
            <li class="nav-item">
              <a href="${root}index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Início</a>
            </li>
            <li class="nav-item" id="colecoes-nav">
              <a href="#" class="nav-link ${activePage === 'collection' ? 'active' : ''}"
                aria-haspopup="true" aria-expanded="false">Coleções</a>
              <div class="mega-menu" role="menu" aria-label="Coleções da Melys Candle">
                ${collectionsLinks}
              </div>
            </li>
            <li class="nav-item">
              <a href="${root}pages/haven.html" class="nav-link">Lançamentos</a>
            </li>
            <li class="nav-item">
              <a href="${root}pages/personalizados.html" class="nav-link">Personalizados</a>
            </li>
            <li class="nav-item">
              <a href="${root}pages/acessorios.html" class="nav-link">Acessórios</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <!-- MOBILE MENU -->
    <div class="mobile-menu" id="mobile-menu"
      role="dialog" aria-label="Menu mobile" aria-modal="true">
      <button class="mobile-menu-close" id="mobile-menu-close" aria-label="Fechar menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
      <a href="${root}index.html" class="mobile-nav-link" onclick="closeMobileMenu()">Início</a>
      <a href="${root}pages/haven.html" class="mobile-nav-link" onclick="closeMobileMenu()">Haven</a>
      <a href="${root}pages/classicas.html" class="mobile-nav-link" onclick="closeMobileMenu()">Clássicas</a>
      <a href="${root}pages/personalizados.html" class="mobile-nav-link" onclick="closeMobileMenu()">Personalizados</a>
      <a href="${root}pages/decorativas.html" class="mobile-nav-link" onclick="closeMobileMenu()">Decorativas</a>
      <a href="${root}pages/acessorios.html" class="mobile-nav-link" onclick="closeMobileMenu()">Acessórios</a>
      <a href="${root}pages/momentos.html" class="mobile-nav-link" onclick="closeMobileMenu()">Momentos</a>
      <div class="mobile-socials">
        <a href="https://instagram.com/melys_candle" target="_blank" rel="noopener"
          aria-label="Instagram" style="color:var(--terracota)">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
          </svg>
        </a>
        <a href="https://wa.me/5535998962302" target="_blank" rel="noopener"
          aria-label="WhatsApp" style="color:var(--terracota)">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
        </a>
      </div>
    </div>

    <!-- CART OVERLAY + DRAWER -->
    <div class="cart-overlay" id="cart-overlay" aria-hidden="true"></div>
    <aside class="cart-drawer" id="cart-drawer"
      role="dialog" aria-label="Carrinho de compras" aria-modal="true">
      <div class="cart-header">
        <h2 class="cart-header-title">Carrinho</h2>
        <button class="cart-close" id="cart-close-btn" aria-label="Fechar carrinho">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      <div class="cart-items" id="cart-items" aria-live="polite"></div>
      <div class="cart-footer" id="cart-footer" style="display:none;">
        <div class="cart-subtotal">
          <span class="cart-subtotal-label">Subtotal</span>
          <span class="cart-subtotal-value" id="cart-subtotal">R$0,00</span>
        </div>
        <button class="cart-checkout-btn">Finalizar Compra</button>
        <p class="cart-freeship-note" id="cart-freeship-note"></p>
      </div>
    </aside>

    <!-- TOAST CONTAINER -->
    <div class="toast-container" id="toast-container" aria-live="assertive" aria-atomic="true"></div>
  `;

  const placeholder = document.getElementById('header-placeholder');
  if (placeholder) placeholder.innerHTML = html;
}
