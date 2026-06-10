/* =====================================================
   collection.js — Lógica das páginas de coleção
   Requer: window.CURRENT_COLLECTION = 'haven' | 'classicas' | ...
===================================================== */

function renderCollectionProducts() {
  const grid = document.getElementById('collection-products-grid');
  if (!grid) return;

  const colId    = window.CURRENT_COLLECTION;
  const products = getProductsByCollection(colId);

  grid.innerHTML = products.map((p, i) =>
    buildProductCard(p, `reveal-delay-${(i % 3) + 1}`)
  ).join('');

  // Update count label
  const countEl = document.getElementById('collection-count-label');
  if (countEl) {
    countEl.innerHTML = `<strong>${products.length}</strong> produto${products.length !== 1 ? 's' : ''}`;
  }

  observeReveal();
}

function renderOtherCollections() {
  const grid = document.getElementById('other-collections-grid');
  if (!grid) return;

  const root    = window.ROOT_PATH || './';
  const current = window.CURRENT_COLLECTION;

  const others = Object.values(COLLECTIONS_META).filter(c => c.id !== current);

  grid.innerHTML = others.map((c, i) => `
    <a href="${root}pages/${c.slug}.html"
      class="other-collection-card reveal reveal-delay-${i + 1}"
      style="background:${c.bg};"
      aria-label="Ver coleção ${c.name}">
      <div class="other-collection-inner">
        <span class="other-collection-name">${c.name}</span>
        <span class="other-collection-link">Ver coleção →</span>
      </div>
    </a>
  `).join('');

  observeReveal();
}

/* ── Sort ── */
function initSort() {
  const select = document.getElementById('sort-select');
  if (!select) return;

  select.addEventListener('change', () => {
    const grid     = document.getElementById('collection-products-grid');
    const colId    = window.CURRENT_COLLECTION;
    let   products = [...getProductsByCollection(colId)];

    switch (select.value) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'new':
        products.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        break;
    }

    // Re-render without delay classes to avoid re-animation
    grid.innerHTML = products.map(p => buildProductCard(p, '')).join('');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inject shared components
  renderHeader('collection');
  renderFooter();

  // 2. Bind UI interactions
  initUI();

  // 3. Render page content
  renderCollectionProducts();
  renderOtherCollections();
  initSort();

  // 4. Initial reveal pass
  observeReveal();
});
