/* =====================================================
   home.js — Lógica específica da homepage
===================================================== */

function renderHomeFeatured() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const products = getHomeFeatured();
  grid.innerHTML = products.map((p, i) =>
    buildProductCard(p, `reveal-delay-${(i % 4) + 1}`)
  ).join('');

  observeReveal();
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inject shared components
  renderHeader('home');
  renderFooter();

  // 2. Bind UI interactions
  initUI();

  // 3. Render page-specific content
  renderHomeFeatured();

  // 4. Initial reveal pass (above-fold elements)
  observeReveal();
});
