/* =====================================================
   cart.js — Estado do carrinho e UI do drawer
===================================================== */

let cart = [];

/* ── Cálculos ── */
function getCartTotal()  { return cart.reduce((acc, i) => acc + i.price * i.qty, 0); }
function getCartCount()  { return cart.reduce((acc, i) => acc + i.qty, 0); }

/* ── Ações ── */
function addToCart(productId) {
  const product = ALL_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  openCart();
  showToast(`${product.name} adicionado ao carrinho! 🛒`);
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(0, item.qty + delta);
  if (item.qty === 0) removeFromCart(productId);
  else updateCartUI();
}

/* ── Render ── */
function updateCartUI() {
  const badge       = document.getElementById('cart-badge');
  const cartItemsEl = document.getElementById('cart-items');
  const cartFooter  = document.getElementById('cart-footer');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const freeShipNote = document.getElementById('cart-freeship-note');

  if (!badge || !cartItemsEl) return;

  const count = getCartCount();
  const total = getCartTotal();

  /* Badge */
  if (count > 0) {
    badge.textContent = count;
    badge.classList.add('show');
  } else {
    badge.classList.remove('show');
  }

  /* Items */
  if (cart.length === 0) {
    if (cartFooter) cartFooter.style.display = 'none';
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
            <path d="M14 18L10 10H6" stroke="#7A6655" stroke-width="2" stroke-linecap="round"/>
            <path d="M14 18H46L42 38H18L14 18Z" stroke="#7A6655" stroke-width="2" stroke-linejoin="round"/>
            <circle cx="22" cy="44" r="3" stroke="#7A6655" stroke-width="1.5"/>
            <circle cx="38" cy="44" r="3" stroke="#7A6655" stroke-width="1.5"/>
          </svg>
        </div>
        <p class="cart-empty-text">Seu carrinho está vazio</p>
        <p class="cart-empty-sub">Explore nossas coleções e encontre a vela perfeita para você.</p>
      </div>
    `;
    return;
  }

  if (cartFooter) cartFooter.style.display = 'block';

  if (cartSubtotal)
    cartSubtotal.textContent = `R$${total.toFixed(2).replace('.', ',')}`;

  if (freeShipNote) {
    if (total >= 300) {
      freeShipNote.textContent = '✓ Frete grátis aplicado!';
      freeShipNote.className = 'cart-freeship-note met';
    } else {
      const remaining = (300 - total).toFixed(2).replace('.', ',');
      freeShipNote.textContent = `Faltam R$${remaining} para frete grátis`;
      freeShipNote.className = 'cart-freeship-note';
    }
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item" data-item-id="${item.id}">
      <div class="cart-item-img" style="background:${item.gradient};" aria-hidden="true">
        <svg width="24" height="32" viewBox="0 0 60 80" fill="none" aria-hidden="true">
          <rect x="16" y="30" width="28" height="40" rx="4" fill="#2C2117" opacity="0.2"/>
          <path d="M30 28C30 28 26 22 28 16C29 13 32 12 32 12C32 12 28 17 32 21C34 23 35 20 35 20
            C35 20 38 24 34 28C32.5 29.5 30 28 30 28Z" fill="#C8956C" opacity="0.8"/>
        </svg>
      </div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">R$${item.price.toFixed(2).replace('.', ',')}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)"
            aria-label="Diminuir quantidade de ${item.name}">−</button>
          <span class="qty-value" aria-label="Quantidade: ${item.qty}">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)"
            aria-label="Aumentar quantidade de ${item.name}">+</button>
        </div>
      </div>
      <button class="cart-remove" onclick="removeFromCart(${item.id})"
        aria-label="Remover ${item.name} do carrinho">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
        </svg>
      </button>
    </div>
  `).join('');
}

/* ── Open / Close ── */
function openCart() {
  document.getElementById('cart-drawer')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('open');
  document.getElementById('cart-overlay')?.setAttribute('aria-hidden', 'false');
  document.getElementById('cart-btn')?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('open');
  document.getElementById('cart-overlay')?.setAttribute('aria-hidden', 'true');
  document.getElementById('cart-btn')?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* ── Bind cart events (called after header is injected) ── */
function initCart() {
  document.getElementById('cart-btn')?.addEventListener('click', () => {
    document.getElementById('cart-drawer')?.classList.contains('open')
      ? closeCart() : openCart();
  });
  document.getElementById('cart-close-btn')?.addEventListener('click', closeCart);
  document.getElementById('cart-overlay')?.addEventListener('click', closeCart);

  updateCartUI();
}
